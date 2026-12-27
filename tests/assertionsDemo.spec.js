
// hard assertions vs soft assertions.
// Needs no internet (uses page.setContent).
const { test, expect } = require('@playwright/test');

const demoPage = `
  <h1 id="title">Demo Store</h1>
  <p id="price">Price: 100</p>
  <button id="buy">Buy Now</button>
`;

test('Hard assertions stop the test at the first failure', { tag: '@demo' }, async ({ page }) => {
  await page.setContent(demoPage);

  await expect(page.locator('#title')).toHaveText('Demo Store');   // if this failed, the test would stop here
  await expect(page.locator('#price')).toContainText('100');
  await expect(page.locator('#buy')).toBeEnabled();
});

test('Soft assertions let the test continue after a failure', { tag: '@demo' }, async ({ page }) => {
  await page.setContent(demoPage);

  // Every check below runs, even if an earlier one fails.
  // All failures are reported together at the end of the test.
  await expect.soft(page.locator('#title')).toHaveText('Demo Store');
  await expect.soft(page.locator('#price')).toContainText('100');
  await expect.soft(page.locator('#buy')).toBeEnabled();

  // Optional: stop only if a soft assertion has already failed
  expect(test.info().errors).toHaveLength(0);
});
