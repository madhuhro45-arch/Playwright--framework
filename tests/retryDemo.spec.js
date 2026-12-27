
// demo: a test that fails on the first attempt and passes on the retry.
// Playwright reports such a test as "flaky". It needs no internet (uses page.setContent).
const { test, expect } = require('@playwright/test');

test('Demo flaky test: fails on attempt 1, passes on the retry', { tag: '@demo' }, async ({ page }, testInfo) => {
  await page.setContent('<h1 id="msg">Retry demo page</h1>');
  console.log(`Running attempt number ${testInfo.retry + 1}`);

  await expect(page.locator('#msg')).toBeVisible();

  // testInfo.retry is 0 on the first run and 1 on the first retry.
  // This simulates an unstable failure that goes away when the test is run again.
  expect(testInfo.retry, 'Simulated random failure on the first attempt').toBeGreaterThan(0);
});
