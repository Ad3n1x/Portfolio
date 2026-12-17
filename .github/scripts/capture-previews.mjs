import { chromium } from 'playwright';
import { mkdir, copyFile } from 'node:fs/promises';

const targets = [
  { name: 'ADVERSE', url: 'https://adverse-web.onrender.com/', slug: 'adverse' },
  { name: 'QuickCart', url: 'https://quick-cart-ad3n1x.vercel.app/', slug: 'quickcart' },
  { name: 'UNI-TRACK', url: 'https://unitrack-app.vercel.app/', slug: 'uni-track' },
  { name: 'Quiz App', url: 'https://quiz-app-henna-omega.vercel.app/', slug: 'quiz-app' },
  { name: 'Cuewise', url: 'https://ai-conv-help.vercel.app/', slug: 'cuewise' },
  { name: 'Blog', url: 'https://blog-38w7.vercel.app/', slug: 'blog' },
  { name: 'Mixlr Clone', url: 'https://mixlr-zeta.vercel.app/', slug: 'mixlr-clone' },
  { name: 'PiggyVest Clone', url: 'https://piggyvest-nu.vercel.app/', slug: 'piggyvest-clone' }
];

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
console.log('Captured ' + captured + ' deployed projects at desktop and mobile sizes.');
