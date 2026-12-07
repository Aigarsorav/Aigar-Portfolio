// End-to-end tests against the built site (run ./check.sh, which builds first).
// Headless bundled Chromium; the two flags keep it away from the macOS keychain.
const { defineConfig, devices } = require("@playwright/test");

const PORT = 4329;

module.exports = defineConfig({
  testDir: ".",
  testMatch: /.*\.spec\.js/,
  timeout: 30000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    headless: true,
    launchOptions: { args: ["--use-mock-keychain", "--password-store=basic"] },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm exec astro preview --port ${PORT}`,
    cwd: "../..",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60000,
  },
});
