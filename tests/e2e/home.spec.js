// Home page: hero, theme switch, reduced motion and the page without JavaScript.
const { test, expect } = require("@playwright/test");

test("hero shows the name, the poster and the terminal", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Aigar");
  const poster = page.locator("section picture img");
  await expect(poster).toHaveJSProperty("complete", true);
  expect(await poster.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("#projects")).toBeAttached();
});

test("the clip loads after the page and starts playing", async ({ page }) => {
  await page.goto("/");
  const video = page.locator("[data-hero-video]");
  await expect(video).toHaveClass(/is-playing/, { timeout: 15000 });
  const src = await video.getAttribute("src");
  const portrait = page.viewportSize().height > page.viewportSize().width;
  expect(src).toBe(portrait ? "/hero/waterfall-mobile.mp4" : "/hero/waterfall-desktop.mp4");
});

test("reduced motion keeps the still poster", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.waitForTimeout(2500);
  await expect(page.locator("[data-hero-video]")).not.toHaveAttribute("src", /.+/);
  await ctx.close();
});

test("theme button switches to light and is remembered", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.locator("#theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("page reads without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("section picture img")).toBeVisible();
  await ctx.close();
});

test("keyboard focus is visible on the first link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement);
    return s.outlineStyle !== "none" && s.outlineWidth !== "0px";
  });
  expect(outline).toBe(true);
});

for (const path of ["/about", "/tools", "/resume", "/does-not-exist"]) {
  test(`page ${path} renders`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
  });
}
