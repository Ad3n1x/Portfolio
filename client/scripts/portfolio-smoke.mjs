import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const baseURL = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:4173/";
const viewports = [
  { width: 320, height: 740 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 }
];

await mkdir("client/test-results", { recursive: true });
const browser = await chromium.launch({ headless: true });
const pageErrors = [];

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    page.on("pageerror", (error) => pageErrors.push(viewport.width + "px: " + error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });

    let response;
    for (let attempt = 0; attempt < 20; attempt++) {
      try {
        response = await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 10000 });
        if (response?.ok()) break;
      } catch {
        if (attempt === 19) throw new Error("Preview server did not become ready.");
      }
      await page.waitForTimeout(500);
    }
    if (!response?.ok()) throw new Error("Portfolio returned HTTP " + (response?.status() ?? "no response"));

    await page.locator("#live-project-search").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(350);

    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth
    }));
    if (dimensions.document > dimensions.viewport + 1 || dimensions.body > dimensions.viewport + 1) {
      throw new Error("Horizontal overflow at " + viewport.width + "px: " + JSON.stringify(dimensions));
    }

    if (viewport.width <= 650) {
      const menu = page.locator(".menu-toggle");
      await menu.click();
      if (await menu.getAttribute("aria-expanded") !== "true") {
        throw new Error("Mobile navigation did not open at " + viewport.width + "px");
      }
      await page.locator("#main-navigation a[href='#work']").click();
      if (await menu.getAttribute("aria-expanded") !== "false") {
        throw new Error("Mobile navigation did not close after selecting a section.");
      }
    }

    await page.locator("#live-project-search").fill("QuickCart");
    const quickCartNames = await page.locator(".live-preview-card h3").allTextContents();
    if (!quickCartNames.some((name) => /quickcart/i.test(name))) {
      throw new Error("Project search failed to find QuickCart at " + viewport.width + "px");
    }

    await page.locator("#live-project-search").fill("portfolio-no-match-987654");
    if (await page.locator(".live-project-empty").count() !== 1) {
      throw new Error("Search empty state did not appear at " + viewport.width + "px");
    }
    await page.locator(".live-project-empty button").click();

    await page.getByRole("button", { name: "LEARNING" }).click();
    const learningNames = await page.locator(".live-preview-card h3").allTextContents();
    if (!learningNames.some((name) => /quiz/i.test(name))) {
      throw new Error("Learning filter did not return the quiz project at " + viewport.width + "px");
    }
    await page.getByRole("button", { name: "ALL WORK" }).click();

    const caseStudy = page.locator(".case-study-toggle").first();
    await caseStudy.click();
    if (await caseStudy.getAttribute("aria-expanded") !== "true") {
      throw new Error("Case study disclosure did not open at " + viewport.width + "px");
    }

    const mobilePreviewButton = page.getByRole("button", { name: "Mobile preview" }).first();
    await mobilePreviewButton.click();
    const previewImage = page.locator(".live-preview-image").first();
    if (!(await previewImage.getAttribute("class")).includes("is-mobile")) {
      throw new Error("Mobile screenshot view did not activate at " + viewport.width + "px");
    }
    const mobileSource = await previewImage.locator("img").getAttribute("src");
    if (!mobileSource?.includes("-mobile.png")) {
      throw new Error("Mobile screenshot asset was not selected at " + viewport.width + "px");
    }

    await page.getByRole("button", { name: "Desktop preview" }).first().click();
    if ((await previewImage.getAttribute("class")).includes("is-mobile")) {
      throw new Error("Desktop screenshot view did not restore at " + viewport.width + "px");
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "client/test-results/portfolio-" + viewport.width + "x" + viewport.height + ".png",
      fullPage: true,
      animations: "disabled"
    });

    console.log("Responsive and exploration checks passed at " + viewport.width + "x" + viewport.height);
    await page.close();
  }
} finally {
  await browser.close();
}

if (pageErrors.length) {
  throw new Error("Browser runtime errors: " + pageErrors.join(" | "));
}
console.log("Portfolio responsive smoke tests passed at all six viewport sizes.");
