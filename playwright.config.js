// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: { timeout: 10 * 1000 },
  fullyParallel: true,
  retries: 1,                       // Task 2: a failed test is retried once; passing on retry = "flaky"
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    headless: true,
    screenshot: 'on',               // screenshot after every test = execution evidence
    trace: 'on-first-retry',        // trace is recorded when a test is retried (useful for flaky tests)
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
