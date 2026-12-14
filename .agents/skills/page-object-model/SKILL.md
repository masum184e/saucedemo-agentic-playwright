---
name: page-object-model
description: Design, implement, review, and maintain Playwright Page Object Model classes using TypeScript. Use when creating or modifying page objects, reusable UI components, page interactions, or integrating page objects with Playwright fixtures.
---

# Page Object Model

## Purpose

Apply the Page Object Model (POM) pattern to organize Playwright automation code.

The goal is to separate:
- Page locators and UI interactions.
- Test scenarios and assertions.
- Shared page setup and fixture management.

## When to Use This Skill

Use this skill when:
- Creating a new page object.
- Modifying an existing page object.
- Refactoring duplicated browser interactions.
- Creating reusable page components.
- Integrating page objects with Playwright fixtures.
- Reviewing POM architecture.

## Workflow

1. Identify the application page and its responsibilities.
2. Inspect existing page objects and reusable components.
3. Identify stable locators for the page elements.
4. Implement page-specific locators and interaction methods.
5. Reuse existing components and shared utilities where appropriate.
6. Integrate the page object with Playwright fixtures if needed.
7. Review the implementation for maintainability and duplication.
8. Verify the implementation using relevant Playwright tests.

## Design Guidelines

- Create one page object for each distinct application page.
- Keep page-specific locators inside the corresponding page object.
- Encapsulate browser interactions in meaningful methods.
- Use reusable components for UI elements shared across pages.
- Accept the Playwright `Page` instance through the constructor.
- Prefer role-based, label-based, and test-id locators.
- Avoid exposing unnecessary implementation details to test files.
- Keep page objects independent of individual test scenarios.
- Avoid putting test assertions inside page objects unless they represent reusable page-level validation.
- Do not create unnecessary page objects for simple pages or components.

## Project-Specific Pages

The SauceDemo application may require the following page objects:

| Page Object | Responsibility |
|---|---|
| LoginPage | Login form and authentication interactions |
| InventoryPage | Product listing, sorting, and cart actions |
| ProductDetailsPage | Product information and product actions |
| CartPage | Cart items and cart operations |
| CheckoutInformationPage | Customer information form |
| CheckoutOverviewPage | Order summary and checkout calculations |
| CheckoutCompletePage | Completed order confirmation |

## Resource Guide

Read the following resources when relevant:

### References
- `references/pom-architecture.md`: Page object responsibilities, class structure, locator organization, and design principles.
- `references/fixture-integration.md`: Integrating page objects with Playwright fixtures.

### Examples
- `examples/LoginPage.ts`: Login page implementation.
- `examples/InventoryPage.ts`: Inventory page implementation.

## Expected Output

When implementing a page object:
1. Provide the complete TypeScript class.
2. Include its imports and constructor.
3. Implement relevant locators and interaction methods.
4. Follow the existing project architecture.
5. Show how the page object is consumed by a test or fixture when useful.

## Validation Checklist

- [ ] Class represents a clearly defined page.
- [ ] Constructor receives a Playwright Page instance.
- [ ] Locators are appropriately scoped.
- [ ] Methods have meaningful names.
- [ ] No duplicated interaction logic.
- [ ] Test-specific assertions remain in test files.
- [ ] Existing page objects and fixtures are reused where possible.
- [ ] Relevant tests execute successfully.
