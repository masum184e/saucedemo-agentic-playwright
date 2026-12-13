## Project Overview

This project focuses on testing the SauceDemo e-commerce application using automated and manual software testing techniques.

**Application:** [https://www.saucedemo.com/](https://www.saucedemo.com/)

**Primary Objectives:**

- Validate application functionality against defined requirements.
- Identify defects and unexpected application behavior.
- Implement automated tests using Playwright.
- Apply different levels and types of software testing.
- Maintain reusable, readable, and maintainable test cases.
- Generate meaningful test reports and execution evidence.

## Project Structure

Follow the existing project structure. A suggested organization is:

```text
saucedemo/
├── AGENTS.md
├── package.json
├── playwright.config.ts
│
├── tests/
│   ├── auth/
│   │   └── login.spec.ts
│   ├── inventory/
│   │   └── inventory.spec.ts
│   ├── cart/
│   │   └── cart.spec.ts
│   ├── checkout/
│   │   └── checkout.spec.ts
│   └── e2e/
│       └── purchase-flow.spec.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── fixtures/
│   └── test-fixtures.ts
│
├── test-data/
│   └── users.ts
│
├── utils/
│   └── test-helpers.ts
│
├── performance/
│   └── login-test.js
│
└── reports/
```

Do not reorganize existing files unless necessary.

## Test Execution Guidelines

Use appropriate commands for test execution.

```bash
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/auth/login.spec.ts

# Run tests with browser visible
npx playwright test --headed

# Run tests in debug mode
npx playwright test --debug

# Run tests with a specific browser
npx playwright test --project=chromium

# Open HTML report
npx playwright show-report
```

Before submitting changes:

- Run the relevant test suite.
- Check for unexpected failures.
- Review execution logs.
- Verify that new tests are stable.
- Confirm that existing tests have not regressed.

## Technology Stack

Use the following tools and technologies:

| Technology              | Purpose                      |
| ----------------------- | ---------------------------- |
| Playwright              | Browser automation           |
| TypeScript | Test implementation          |
| Node.js                 | Test execution environment   |
| Playwright Test         | Test runner and assertions   |
| k6                      | Performance and load testing |
| Git                     | Version control              |
| HTML Reporter           | Test execution reports       |

Do not introduce additional testing frameworks without a clear requirement.