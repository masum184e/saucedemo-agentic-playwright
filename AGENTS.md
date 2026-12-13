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

## Test Case Design Guidelines

Every test case should have a clear objective and expected result.

Use the following test case structure:

| Field           | Description                      |
| --------------- | -------------------------------- |
| Test Case ID    | Unique identifier                |
| Test Scenario   | Feature or behavior being tested |
| Preconditions   | Required initial conditions      |
| Test Steps      | Actions performed                |
| Test Data       | Input values                     |
| Expected Result | Expected application behavior    |
| Actual Result   | Observed behavior                |
| Status          | Pass / Fail / Blocked            |

### Naming Convention

Use descriptive test case IDs:

- TC-AUTH-001: Valid login
- TC-AUTH-002: Invalid password
- TC-AUTH-003: Empty login fields
- TC-INV-001: Inventory page validation
- TC-CART-001: Add product to cart
- TC-CHK-001: Successful checkout

### Test Design Principles

- Cover positive and negative scenarios.
- Include boundary and edge cases.
- Avoid duplicate test cases.
- Verify both expected and unexpected behavior.
- Keep test cases independent where practical.
- Use meaningful and reproducible test data.
- Map test cases to their corresponding requirements.

## Playwright Automation Guidelines

### Test Implementation

- Use Playwright Test for browser automation.
- Use TypeScript when the existing project supports it.
- Follow the Arrange, Act, Assert pattern.
- Keep test cases focused on one primary behavior.
- Use reusable fixtures and helper functions.
- Avoid unnecessary code duplication.
- Use meaningful test descriptions.

### Locators

Prefer locators in the following order:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`
6. CSS selectors when necessary

Avoid fragile XPath and selectors based on dynamic DOM structure.

### Assertions

- Use Playwright's built-in `expect()` assertions.
- Verify visible elements and their expected states.
- Validate navigation and URL changes.
- Verify relevant application data.
- Avoid assertions that only confirm an element exists when its actual behavior matters.

Example:

```typescript
await expect(
  page.getByText('Products')
).toBeVisible();

await expect(page).toHaveURL(
  /inventory.html/
);
```

### Waiting Strategies

- Prefer Playwright's automatic waiting.
- Use web-first assertions.
- Avoid unnecessary `waitForTimeout()`.
- Do not use fixed delays to solve synchronization problems.
- Wait for specific application states when necessary.

### Test Independence

- Each test should establish its own required state.
- Do not depend on another test's execution order.
- Avoid sharing mutable test data between parallel tests.
- Use appropriate setup and teardown hooks.
- Clean up test state where applicable.

## SauceDemo Test Data Guidelines

Use the publicly provided SauceDemo test accounts.

Examples:

| Username                | Purpose                           |
| ----------------------- | --------------------------------- |
| standard_user           | Normal user workflow              |
| locked_out_user         | Locked account validation         |
| problem_user            | UI and functional anomaly testing |
| performance_glitch_user | Performance-related behavior      |
| error_user              | Error-related behavior            |
| visual_user             | Visual behavior testing           |

- Keep credentials in centralized test data.
- Do not duplicate credentials throughout test files.
- Do not expose real credentials or secrets.
- Keep test data separate from test implementation.

## Defect Reporting Guidelines

Every identified defect should include:

| Field              | Description                         |
| ------------------ | ----------------------------------- |
| Bug ID             | Unique defect identifier            |
| Title              | Short defect description            |
| Module             | Affected application module         |
| Severity           | Critical / High / Medium / Low      |
| Priority           | High / Medium / Low                 |
| Environment        | Browser and execution environment   |
| Preconditions      | Required initial conditions         |
| Steps to Reproduce | Reproducible steps                  |
| Expected Result    | Correct behavior                    |
| Actual Result      | Observed behavior                   |
| Evidence           | Screenshot, video, or logs          |
| Status             | Open / In Progress / Fixed / Closed |

## Performance Testing Guidelines

Use k6 for performance testing where applicable.

Focus on:

- Login response behavior.
- Inventory page loading.
- Product listing performance.
- Cart operations.
- Checkout workflow performance.
- Concurrent virtual users.
- Response time and error rate.

Performance tests should define:

- Virtual users (VUs).
- Ramp-up duration.
- Test duration.
- Thresholds.
- Expected performance criteria.

Do not run excessive load tests against public environments without authorization. Use controlled test loads.

### Defect Reporting Rules

- Report actual observed behavior.
- Include clear reproduction steps.
- Avoid reporting expected application limitations as defects without supporting requirements.
- Separate defect severity from business priority.
- Verify fixes through retesting.
- Perform regression testing for related functionality.

## Git and Version Control

- Use meaningful commit messages.
- Keep changes focused and reviewable.
- Do not commit generated reports unless required.
- Do not commit `node_modules`.
- Do not commit environment secrets.
- Do not overwrite unrelated changes.
- Review modified files before committing.

Suggested commit messages:

```text
test(auth): add valid login scenarios
test(cart): cover add and remove operations
test(checkout): add checkout validation
test(e2e): implement purchase workflow
test(performance): add login load test
```

## Code Quality Guidelines

- Write readable and maintainable automation code.
- Use consistent naming conventions.
- Avoid duplicated test logic.
- Keep test data separate from implementation.
- Prefer reusable utilities when they provide genuine value.
- Remove unused imports and variables.
- Avoid hardcoded waits.
- Avoid overly complicated test cases.
- Add comments only when they explain non-obvious behavior.
- Do not suppress test failures without justification.

## Rules for AI Coding Agents

When working on this project, AI coding agents MUST:

1. Read this `AGENTS.md` before making changes.
2. Inspect the existing project structure before creating files.
3. Follow existing conventions and dependencies.
4. Understand the relevant application workflow before implementing tests.
5. Avoid modifying application code when the task only requires test implementation.
6. Write tests that validate actual application behavior.
7. Never assume that a test passes without executing it.
8. Investigate the root cause of failed tests instead of blindly changing assertions.
9. Avoid weakening assertions just to make tests pass.
10. Preserve existing working tests and configurations.
11. Avoid unnecessary dependencies and architectural changes.
12. Report which tests were executed and their actual results.
13. Clearly identify tests that could not be executed and explain why.
14. Do not invent test results, defects, or execution evidence.
## Testing Requirements

- Follow the existing testing framework and project structure.
- Write unit tests for individual functions and components.
- Write integration tests for interactions between modules, APIs, and databases.
- Write end-to-end tests for critical application workflows.
- Include positive, negative, and edge-case test scenarios.
- Use appropriate mocks, fixtures, and test data.
- Run the relevant test suite after making changes.
- Run the full test suite before completing a task.
- Verify that existing tests continue to pass.
- Fix test failures caused by your changes.
- Do not remove or skip existing tests just to make a test suite pass.
- Maintain meaningful test coverage.

## Security Requirements

- Never use real user credentials or production secrets in tests.
- Never hardcode API keys, passwords, or access tokens.
- Use mock credentials and isolated test accounts.
- Never expose secrets in test reports or logs.
- Validate authentication and authorization scenarios.
- Include tests for common security vulnerabilities.
- Do not use production databases for testing.
- Ensure test data does not contain sensitive user information.
- Never disable security checks just to make tests pass.

## Restrictions

- Do not modify application source code unless required to fix a verified issue.
- Do not modify existing test cases without justification.
- Do not remove or skip failing tests to achieve a passing result.
- Do not install new testing dependencies without justification.
- Do not modify existing testing framework configurations unnecessarily.
- Do not use production data or credentials in tests.
- Do not modify production database schemas or migrations.
- Do not overwrite environment configuration files.
- Do not generate duplicate test cases for existing functionality.
- Do not claim tests have passed without actually executing them.

## Definition of Done

A testing task is considered complete when:

- [ ] Test scenarios are clearly defined.
- [ ] Relevant positive and negative cases are covered.
- [ ] Automation follows project conventions.
- [ ] Assertions validate the expected behavior.
- [ ] Tests have been executed.
- [ ] Failures have been investigated.
- [ ] Existing functionality has been checked for regression.
- [ ] Execution evidence is available where applicable.
- [ ] Documentation is updated when necessary.
