
# Playwright Fixture Integration with POM

## 1. Purpose

Playwright fixtures provide reusable test setup and dependencies.

Integrating page objects with fixtures allows tests to receive initialized page objects without manually constructing them in every test.

## 2. Basic Fixture Structure

```text
project/
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
│
├── fixtures/
│   └── test-fixtures.ts
│
└── tests/
    └── login.spec.ts
```

## 3. Creating a Fixture

Example `fixtures/test-fixtures.ts`:

```typescript
import { test as base } from "@playwright/test";

import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

type TestFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect } from "@playwright/test";
```

## 4. Using Fixtures in Tests

```typescript
import { test, expect } from "../../fixtures/test-fixtures";

test("user can log in successfully", async ({
  loginPage,
  inventoryPage
}) => {
  await loginPage.navigate();

  await loginPage.login(
    "standard_user",
    "secret_sauce"
  );

  await expect(inventoryPage.page).toHaveURL(/inventory/);
});
```

## 5. Fixture Lifecycle

A Playwright test fixture generally follows this lifecycle:

1. Playwright creates the test's browser context and page.
2. The fixture creates the page object using that page.
3. The fixture provides the page object to the test.
4. The test performs its operations.
5. The fixture completes and Playwright cleans up its managed resources.

## 6. Important Guidelines

- Use Playwright's built-in `page` fixture.
- Avoid creating additional browser instances unnecessarily.
- Keep page objects isolated between tests.
- Use `base.extend()` to define shared test fixtures.
- Export `expect` from the fixture module for consistent imports.
- Add fixtures only when they provide meaningful reuse.
- Avoid putting test-specific setup into global fixtures.

## 7. When Not to Use Fixtures

Manual construction is acceptable for small tests:

```typescript
const loginPage = new LoginPage(page);
```

Fixtures become more valuable when multiple test files use the same page objects and setup patterns.

## 8. Authentication Fixtures

For authenticated workflows, consider creating an authenticated fixture that performs login before yielding the required page objects.

Do not assume a user is authenticated simply because an inventory page object exists. Authentication must be established and verified.
