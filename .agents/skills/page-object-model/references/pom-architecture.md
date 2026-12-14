
# Page Object Model Architecture

## 1. Introduction

Page Object Model (POM) is a design pattern used in UI test automation.

Each page object represents an application page and encapsulates:
- Locators.
- User interactions.
- Page-specific operations.
- Reusable page behavior.

Tests interact with page objects instead of directly interacting with page elements.

## 2. Architecture

```text
Test Specification
       |
       v
   Page Object
       |
       v
    Locators
       |
       v
 Playwright Page
       |
       v
 Application UI
```

Example:

```typescript
await loginPage.login("standard_user", "secret_sauce");
```

The test does not need to know how the username field, password field, or login button are located.

## 3. Page Object Responsibilities

A page object should:

1. Define locators for elements on its page.
2. Provide methods for user interactions.
3. Encapsulate repeated UI operations.
4. Expose meaningful operations to test files.
5. Avoid containing test-specific business scenarios.

## 4. Recommended Class Structure

```typescript
import { Page, Locator } from "@playwright/test";

export class ExamplePage {
  readonly page: Page;

  // Locators
  readonly exampleInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.exampleInput = page.getByRole("textbox", {
      name: "Example"
    });

    this.submitButton = page.getByRole("button", {
      name: "Submit"
    });
  }

  // Navigation
  async navigate() {
    await this.page.goto("/example");
  }

  // Actions
  async submit(value: string) {
    await this.exampleInput.fill(value);
    await this.submitButton.click();
  }
}
```

## 5. Locator Organization

Prefer locators in this order when appropriate:

1. Accessible roles and names.
2. Labels.
3. Placeholders.
4. Test IDs.
5. Text locators.
6. CSS selectors when semantic alternatives are unavailable.

Examples:

```typescript
page.getByRole("button", { name: "Login" });

page.getByLabel("Username");

page.getByPlaceholder("Enter username");

page.getByTestId("login-button");
```

Avoid brittle selectors that depend on deeply nested DOM structures.

## 6. Method Naming

Use descriptive method names that represent user actions.

| Avoid | Prefer |
|---|---|
| clickButton() | clickLoginButton() |
| enterData() | fillCheckoutInformation() |
| add() | addProductToCart() |
| remove() | removeProductFromCart() |
| check() | verifyInventoryLoaded() |

## 7. Assertions

Keep test-specific assertions in test specification files.

Example:

```typescript
await loginPage.login("standard_user", "secret_sauce");

await expect(page).toHaveURL(/inventory/);
```

A page object may expose reusable state or validation methods, but should not become a container for every test assertion.

## 8. Component Reusability

When a UI component is shared across multiple pages, consider extracting it into a separate component object.

Examples:
- Header.
- Sidebar.
- Shopping cart badge.
- Product card.

Avoid creating component classes for elements used only once unless they have meaningful independent behavior.

## 9. Navigation

Page objects may expose navigation methods when navigation belongs to that page.

For example:

```typescript
async openCart() {
  await this.cartLink.click();
}
```

For larger applications, a separate navigation component can centralize shared navigation behavior.

## 10. Anti-Patterns

Avoid:

- One enormous page object for the entire application.
- Duplicating the same locator in multiple classes.
- Putting all test assertions inside page objects.
- Hardcoding test data in page objects.
- Creating a separate page object for every small element.
- Making page objects dependent on specific test execution order.
- Using generic methods that hide their actual behavior.
