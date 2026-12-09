import { defineConfig } from '@playwright/test';

/**
 * End-to-end checks against the production build (`npm run build` first).
 * Uses the installed Google Chrome (`channel: 'chrome'`), so no browser download is needed.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3300',
    channel: 'chrome',
    // The CSS scroll-reveal only runs under prefers-reduced-motion: no-preference; with
    // `reduce` every section is fully visible, so axe and layout checks never see a mid-fade state.
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run start -- -p 3300',
    port: 3300,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
