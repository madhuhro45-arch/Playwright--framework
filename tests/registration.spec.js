
//  JSON Test Data & Parameterization
// The test data lives in testdata/testdata.json (separate from the test logic).
const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');

// Read the JSON file from disk
const testDataPath = path.join(__dirname, '..', 'testdata', 'testdata.json');
const testData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));

// Each form field: its name, its locator and the JSON key that supplies the value.
// No test value is hardcoded here - every value comes from testdata.json.
const formFields = [
  { name: 'First Name', locator: '#AccountFrm_firstname', key: 'firstName' },
  { name: 'Last Name', locator: '#AccountFrm_lastname', key: 'lastName' },
  { name: 'E-Mail', locator: '#AccountFrm_email', key: 'email' },
  { name: 'Telephone', locator: '#AccountFrm_telephone', key: 'telephone' },
  { name: 'Fax', locator: '#AccountFrm_fax', key: 'fax' },
  { name: 'Company', locator: '#AccountFrm_company', key: 'company' },
];

test('Registration form is filled using data from testdata.json', async ({ page }) => {
  await page.goto('https://automationteststore.com/index.php?rt=account/create');

  // Fill every field from the JSON data
  for (const field of formFields) {
    await page.locator(field.locator).fill(testData[field.key]);
  }

  // Verify every entered value is displayed in its field
  for (const field of formFields) {
    await expect(page.locator(field.locator),
      `${field.name} should contain the value from testdata.json`)
      .toHaveValue(testData[field.key]);
  }

  await page.screenshot({ path: 'screenshots/task1-registration-form.png', fullPage: true });
});
