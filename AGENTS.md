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

## Testing Scope

The testing activities should cover the following application modules:

| Module           | Testing Scope                                 |
| ---------------- | --------------------------------------------- |
| Login            | Authentication, validation, error messages    |
| Inventory        | Product listing, sorting, product information |
| Product Details  | Product description, price, navigation        |
| Shopping Cart    | Adding, removing, and validating products     |
| Checkout         | Customer information and validation           |
| Order Overview   | Product summary, quantities, prices, totals   |
| Order Completion | Successful order placement and confirmation   |
| Navigation       | Menu, logout, and page navigation             |

## Testing Types

Implement and maintain the following testing approaches where applicable.

### Testing Levels

- **Unit Testing:** Validate individual functions or isolated application components when source code is available.
- **Integration Testing:** Verify interactions between related components and workflows.
- **System Testing:** Validate complete application functionality from the user's perspective.
- **Acceptance Testing:** Verify whether application behavior satisfies business requirements and user expectations.

### Testing Types

- **Functional Testing:** Verify application features against functional requirements.
- **UI Testing:** Validate interface elements, layouts, buttons, forms, and navigation.
- **Smoke Testing:** Verify critical application functionality after a new build or deployment.
- **Sanity Testing:** Verify specific functionality after a minor change or bug fix.
- **Regression Testing:** Ensure existing functionality remains unaffected by changes.
- **Retesting:** Verify that previously reported defects have been fixed.
- **Negative Testing:** Validate application behavior with invalid or unexpected inputs.
- **Boundary Value Testing:** Test input limits and boundary conditions.
- **Exploratory Testing:** Explore application behavior to identify unexpected defects.

### Non-Functional Testing

- Performance Testing
- Load Testing
- Stress Testing
- Usability Testing
- Accessibility Testing
- Cross-Browser Testing

Use appropriate tools and techniques depending on the testing objective.
