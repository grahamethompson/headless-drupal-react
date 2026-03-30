import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://drupal11-headless.ddev.site:5173';

export default defineConfig({
  testDir: '.',
  testMatch: /.*\.vrt\.spec\.ts/,
  fullyParallel: false,
  workers: process.env.CI ? 2 : 1,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL,
    ignoreHTTPSErrors: true,
    viewport: { width: 1440, height: 1100 },
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      maxDiffPixels: 150,
    },
  },

  projects: [
    {
      name: 'local-chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
