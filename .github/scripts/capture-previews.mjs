import { chromium } from 'playwright';
import { mkdir, copyFile } from 'node:fs/promises';

const slugify = (value) => value.toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const featuredTargets = [
  { name: 'ADVERSE', url: 'https://adverse-web.onrender.com/', slug: 'adverse' },
  { name: 'QuickCart', url: 'https://quick-cart-ad3n1x.vercel.app/', slug: 'quickcart' },
  { name: 'UNI-TRACK', url: 'https://unitrack-app.vercel.app/', slug: 'uni-track' },
  { name: 'Quiz App', url: 'https://quiz-app-henna-omega.vercel.app/', slug: 'quiz-app' },
  { name: 'Cuewise', url: 'https://ai-conv-help.vercel.app/', slug: 'cuewise' }
];

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'AD3N1X-Portfolio-Preview-Worker'
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
}

const repoResponse = await fetch(
  'https://api.github.com/users/Ad3n1x/repos?per_page=100&sort=updated',
  { headers }
);
if (!repoResponse.ok) {
  throw new Error('GitHub project discovery failed with HTTP ' + repoResponse.status);
}

const repositories = await repoResponse.json();
if (!Array.isArray(repositories)) {
  throw new Error('GitHub project discovery returned an unexpected response.');
}

const pinnedRepoNames = new Set([
  'adverse', 'quickcart', 'uni-track', 'quiz-app', 'ai-conv-help'
]);

const autoTargets = repositories
  .filter((repo) => repo.private !== true && !repo.fork && !repo.archived)
  .filter((repo) => !/west\\s*citi|portfolio/i.test(repo.name || ''))
  .filter((repo) => !pinnedRepoNames.has((repo.name || '').toLowerCase()))
  .filter((repo) => typeof repo.homepage === 'string' &&
    /^https?:\\/\\//i.test(repo.homepage.trim()))
  .filter((repo) => typeof repo.description === 'string' && repo.description.trim())
  .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
  .map((repo) => {
    const cloneBrand = /piggyvest/i.test(repo.name) ? 'PiggyVest'
      : /mixlr/i.test(repo.name) ? 'Mixlr'
      : null;
    const name = cloneBrand
      ? cloneBrand + ' Clone'
      : repo.name.replace(/[-_]+/g, ' ').replace(/\\b\\w/g, (letter) => letter.toUpperCase());
    return { name, url: repo.homepage.trim(), slug: slugify(name) };
  });

const seenUrls = new Set();
const seenSlugs = new Set();
const targets = [...featuredTargets, ...autoTargets].filter((target) => {
  const normalizedUrl = target.url.replace(/\\/+$/, '');
  if (seenUrls.has(normalizedUrl)) return false;
  if (seenSlugs.has(target.slug)) {
    throw new Error('Duplicate preview filename for ' + target.name + ': ' + target.slug);
  }
  seenUrls.add(normalizedUrl);
  seenSlugs.add(target.slug);
  return true;
}).slice(0, 20);

if (targets.length < featuredTargets.length) {
  throw new Error('Not all curated project targets were included in the capture list.');
}

console.log('Discovered ' + targets.length + ' public live project previews.');

const outputDirs = ['multimedia/previews', 'client/public/previews'];
for (const directory of outputDirs) {
  await mkdir(directory, { recursive: true });
}

const browser = await chromium.launch({ headless: true });
let captured = 0;
const failures = [];

try {
  for (const target of targets) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1
    });
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    try {
      const response = await page.goto(target.url, {
        waitUntil: 'domcontentloaded',
        timeout: 90000
      });
      if (!response || !response.ok()) {
        throw new Error('HTTP ' + (response?.status() ?? 'no response'));
      }

      // QuickCart gets the full 15-second settling window before capture.
      const settleTime = target.slug === 'quickcart' ? 15000
        : target.slug === 'adverse' ? 8000
        : 6000;
      await page.waitForTimeout(settleTime);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
        const visibleImages = [...document.images].filter((image) => {
          const bounds = image.getBoundingClientRect();
          return bounds.width > 0 && bounds.height > 0 &&
            bounds.top < window.innerHeight && bounds.bottom > 0;
        });
        await Promise.all(visibleImages.map((image) => image.decode().catch(() => {})));
        window.scrollTo(0, 0);
      });

      const desktopPath = 'multimedia/previews/' + target.slug + '.png';
      await page.screenshot({
        path: desktopPath,
        type: 'png',
        fullPage: false,
        animations: 'disabled'
      });
      await copyFile(desktopPath, 'client/public/previews/' + target.slug + '.png');

      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(900);
      await page.evaluate(() => window.scrollTo(0, 0));
      const mobilePath = 'multimedia/previews/' + target.slug + '-mobile.png';
      await page.screenshot({
        path: mobilePath,
        type: 'png',
        fullPage: false,
        animations: 'disabled'
      });
      await copyFile(mobilePath, 'client/public/previews/' + target.slug + '-mobile.png');

      captured++;
      console.log('Captured desktop and mobile ' + target.name + ' (' + response.status() + ')');
      if (pageErrors.length) {
        console.warn(target.name + ' page errors: ' + pageErrors.slice(0, 5).join(' | '));
      }
    } catch (error) {
      failures.push(target.name + ': ' + error.message);
      console.error('Could not capture ' + target.name + ': ' + error.message);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

if (captured !== targets.length) {
  throw new Error('Only captured ' + captured + ' of ' + targets.length +
    ' project previews. Existing committed previews were left untouched. ' + failures.join('; '));
}
console.log('Captured ' + captured + ' of ' + targets.length +
  ' public projects at desktop and mobile sizes.');
