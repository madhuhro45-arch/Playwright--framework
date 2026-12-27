# Part Assignment 5 - Playwright Test Framework

Playwright Test + JavaScript project covering JSON data-driven testing, retries and flaky tests,
test tags, ExcelJS data reading, and hard/soft assertions (10 marks).

## Project structure

```
part5-playwright-framework/
  tests/
    registration.spec.js     Task 1 - JSON data-driven registration test
    qabrainsLogin.spec.js    Task 3 - Smoke / Regression / Sanity login tests
    retryDemo.spec.js        Task 2 - demo of a flaky test passing on retry
    assertionsDemo.spec.js   Task 5 - demo of hard and soft assertions
  testdata/
    testdata.json            Task 1 - registration data
    Obsqura Testing.xlsx     Task 4 - Excel file (replace with the course file)
  scripts/
    readExcel.js             Task 4 - ExcelJS reader
    createSampleExcel.js     creates a sample Excel file for practice
  playwright.config.js
  package.json
```

## Applications under test

| Task | URL |
|------|-----|
| Task 1 | https://automationteststore.com/index.php?rt=account/create |
| Task 3 | https://practice.qabrains.com/ecommerce/login |

## Prerequisites

- Node.js 18 or newer (`node -v`)
- Internet connection (Tasks 1 and 3 use live websites)

## Installation

```bash
npm install
npx playwright install chromium
```

## Execution commands

```bash
# Task 1 - JSON data-driven registration
npx playwright test registration.spec.js --project=chromium

# Task 3 - tagged login tests
npx playwright test --grep @smoke --project=chromium        # Smoke
npx playwright test --grep @regression --project=chromium   # Regression
npx playwright test --grep @sanity --project=chromium       # Sanity
npx playwright test --grep @login --project=chromium        # all login tests

# Task 2 - retry / flaky demo (shows 1 flaky)
npx playwright test retryDemo.spec.js --project=chromium

# Task 5 - hard and soft assertion demo
npx playwright test assertionsDemo.spec.js --project=chromium

# Task 4 - ExcelJS
node scripts/readExcel.js
node scripts/readExcel.js "C:\path\to\Obsqura Testing.xlsx"

# Run everything and open the report
npx playwright test
npx playwright show-report
```

## Notes and assumptions

- Retries are set to 1 in `playwright.config.js`, so a failed test is run once more.
- `testdata/Obsqura Testing.xlsx` is a sample; use the real course file (or pass its path) for submission.
- Test data is kept in `testdata/`, separate from the test scripts.
- The websites are third-party; locators or messages may need updating if the sites change.
