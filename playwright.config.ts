import { defineConfig, devices } from "@playwright/test";

const PORT = 4399;
const isGithubPages = Boolean(process.env.GITHUB_ACTIONS && !process.env.ASTRO_CUSTOM_DOMAIN);
const basePath = process.env.ASTRO_BASE_PATH ?? (isGithubPages ? "/sriyantra-meditation" : "");
const baseURL = `http://127.0.0.1:${PORT}${basePath}/`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [["list"], ["github"], ["html", { open: "never" }]]
    : [["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${PORT} --ignore-lock`,
    url: baseURL,
    reuseExistingServer: !process.env.CI && !process.env.GITHUB_ACTIONS,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
