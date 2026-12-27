
//  Test Tags - Smoke, Regression and Sanity Testing
const { test, expect } = require('@playwright/test');

test.describe('QA Brains Login Module', () => {
  let emailField;
  let passwordField;
  let loginButton;

  // Runs before every test: open the login page
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.qabrains.com/ecommerce/login');
    emailField = page.locator('#email');
    passwordField = page.locator('#password');
    loginButton = page.getByRole('button', { name: 'Login' });
    await expect(emailField, 'Login page should load').toBeVisible();
  });

  // a) Smoke test: valid login
  test('Valid login redirects the user away from the login page',
    { tag: ['@smoke', '@login'] }, async ({ page }) => {
      await emailField.fill('test@qabrains.com');
      await passwordField.fill('Password123');
      await loginButton.click();

      await expect(page, 'User should leave the login page after a valid login').not.toHaveURL(/login/);
      await expect(emailField, 'Login form should no longer be shown').toBeHidden();
    });

  // b) Regression test: invalid credentials
  test('Invalid login shows an error message',
    { tag: ['@regression', '@login'] }, async ({ page }) => {
      await emailField.fill('wrong@qabrains.com');
      await passwordField.fill('WrongPassword1');
      await loginButton.click();

      await expect(page.getByText(/invalid|incorrect|not match|wrong/i).first(),
        'An error message should be displayed for invalid credentials').toBeVisible();
      await expect(page).toHaveURL(/login/);
    });

  // c) Sanity test: empty email
  test('Empty email shows a validation message',
    { tag: ['@sanity', '@login'] }, async ({ page }) => {
      await passwordField.fill('Password123');
      await loginButton.click();

      await expect(page.getByText(/email.*required|required.*email/i).first(),
        'A validation message should be displayed when the email is empty').toBeVisible();
      await expect(page).toHaveURL(/login/);
    });
});
