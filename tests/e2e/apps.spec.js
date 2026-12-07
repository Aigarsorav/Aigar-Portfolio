// Free apps: the strip under the hero, the /apps list and one page per app.
const { test, expect } = require("@playwright/test");

const APPS = [
  { slug: "music-video", name: "Music Video", playful: "Music video machine" },
  { slug: "job-search", name: "Job Search", playful: "Find-a-job bot" },
  { slug: "lead-finder", name: "Lead Finder", playful: "Lead finder bot" },
];

test("home shows the three apps right under the hero", async ({ page }) => {
  await page.goto("/");
  const strip = page.locator("#apps");
  await expect(strip.getByRole("heading", { name: "Use what I've built" })).toBeVisible();
  for (const app of APPS) {
    const card = strip.locator(`a[href="/apps/${app.slug}"]`);
    await expect(card).toContainText(app.playful);
    await expect(card).toContainText(app.name);
  }
  // the strip comes before the projects
  const order = await page.evaluate(() =>
    document.querySelector("#apps").compareDocumentPosition(document.querySelector("#projects")),
  );
  expect(order & 4).toBeTruthy(); // 4 = Node.DOCUMENT_POSITION_FOLLOWING
});

test("a card opens its app page", async ({ page }) => {
  await page.goto("/");
  // force: the card floats, so it never counts as "stable" for Playwright
  await page.locator('#apps a[href="/apps/job-search"]').click({ force: true });
  await expect(page).toHaveURL(/\/apps\/job-search$/);
  await expect(page.locator("h1")).toHaveText("Job Search");
});

test("cards float, but not with reduced motion", async ({ browser }) => {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const ctx = await browser.newContext({ reducedMotion });
    const page = await ctx.newPage();
    await page.goto("/");
    const anim = await page.locator("#apps li").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(anim === "none").toBe(reducedMotion === "reduce");
    await ctx.close();
  }
});

test("/apps lists every app with its page and download state", async ({ page }) => {
  await page.goto("/apps");
  await expect(page.locator("h1")).toContainText("Free apps");
  for (const app of APPS) {
    await expect(page.getByRole("heading", { name: app.name, level: 2 })).toBeVisible();
    await expect(page.locator(`[data-download="${app.slug}"], [data-download-soon="${app.slug}"]`)).toHaveCount(1);
  }
});

for (const app of APPS) {
  test(`app page ${app.slug}: header, install steps, no broken images`, async ({ page }) => {
    await page.goto(`/apps/${app.slug}`);
    await expect(page.locator("h1")).toHaveText(app.name);
    await expect(page.getByText(app.playful).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Install on your Mac" })).toBeVisible();
    await expect(page.getByText("Open Anyway")).toBeVisible();
    const broken = await page.evaluate(async () => {
      const imgs = [...document.images];
      await Promise.all(imgs.map((i) => (i.loading === "lazy" ? (i.loading = "eager") : 0)));
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
    });
    expect(broken).toEqual([]);
  });
}

test("download links point at the public releases repo", async ({ page }) => {
  await page.goto("/apps");
  const hrefs = await page.locator("[data-download]").evaluateAll((as) => as.map((a) => a.href));
  for (const h of hrefs) expect(h).toMatch(/^https:\/\/github\.com\/Aigarsorav\/mp-releases\/releases\/download\//);
});

test("nav has an Apps link", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: /menu/i }).click();
  await expect(page.getByRole("link", { name: "Apps", exact: true }).filter({ visible: true }).first()).toHaveAttribute("href", "/apps");
});

test("apps pages stay dark in the light theme", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.goto("/apps");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".night")).toHaveAttribute("data-theme", "dark");
});
