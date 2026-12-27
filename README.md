# QA Automation Assignment

## Project Overview

This project contains automated UI testing and CSV data comparison using **Playwright with TypeScript**.

The objective is to validate application functionality, verify product sorting and checkout calculations, test application behaviour with different users, and identify differences between expected and actual CSV records.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- npm
- CSV file handling

## Project Structure

```text
Dwij-AI-Assignment/
├── .github/
│   └── workflows/
├── data/
│   ├── actual.csv
│   └── expected.csv
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts
│   ├── sorting.spec.ts
│   ├── checkout.spec.ts
│   ├── slow-user.spec.ts
│   └── compareRecords.spec.ts
├── utils/
│   └── compareRecords.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm install
```

Install Playwright Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

Run all test cases:

```bash
npx playwright test
```

Run tests with list reporter:

```bash
npx playwright test --reporter=list
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Open the HTML report:

```bash
npx playwright show-report
```

## Playwright Configuration

- Browser: Chromium
- Execution: Sequential
- Workers: 1
- Retries: 1
- Screenshot: Captured on failure
- Trace: Retained on failure
- Base URL: https://www.saucedemo.com/

## Part 1: UI Automation

The UI automation covers the following scenarios:

### 1. Login Testing

- Valid user login.
- Locked user login.
- Invalid login credentials.
- Data-driven test execution using multiple user credentials.

### 2. Product Sorting

- Sort products by price from low to high.
- Verify that displayed prices are in ascending order.

### 3. Checkout Validation

- Add products to the shopping cart.
- Verify cart item count.
- Complete checkout information.
- Validate subtotal, tax and total amount.

### 4. Performance Glitch User

- Validate login using performance_glitch_user.
- Verify successful navigation to the products page.
- Verify product visibility.

## Part 2: CSV Data Comparison

The project compares two CSV files:

- `expected.csv`: Expected reference records.
- `actual.csv`: Actual records received.

The comparison utility identifies:

1. **Missing Records:** Records present in expected data but missing from actual data.
2. **Unexpected Records:** Records present in actual data but absent from expected data.
3. **Mismatched Records:** Records with differences in field values.
4. **Duplicate Keys:** Duplicate or missing unique identifiers.

### Comparison Rules

- Text comparison is case-insensitive.
- Numeric values are compared numerically, so `1500` and `1500.00` are treated as equivalent.
- Records are matched using `policy_id`.
- Duplicate or missing keys are detected during comparison.

### Sample Comparison Results

| Category | Result |
|---|---|
| Missing Record | P1004 |
| Unexpected Record | P1006 |
| Mismatched Record | P1003 |
| Mismatched Record | P1005 |

## Test Results

The complete test suite was executed successfully.

**Latest Execution Result: 7 Passed in 27 seconds.**

All 7 tests passed without failures or retries in the latest execution.

The CSV comparison test successfully identified the expected missing, unexpected and mismatched records.

## Assumptions and Limitations

- `policy_id` is treated as the unique identifier for CSV comparison.
- CSV files use comma-separated values and a header row.
- The current CSV parser is designed for the supplied sample data and does not handle complex quoted fields containing commas.
- UI automation uses Chromium.
- Sequential execution is configured to reduce resource contention and improve execution consistency.

## AI Tool Disclosure

ChatGPT was used for guidance during implementation, debugging, code explanations and documentation preparation.

All test code was reviewed and executed locally as part of the assignment.

## Conclusion

This project demonstrates practical knowledge of UI automation, Page Object Model, data-driven testing, assertions, CSV comparison and automated test execution using Playwright and TypeScript.