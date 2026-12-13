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