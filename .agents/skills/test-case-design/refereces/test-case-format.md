
# Test Case Format Standard

## 1. Test Case Structure

Every test case should contain the following fields.

| Field | Description | Required |
|---|---|---|
| Test Case ID | Unique identifier | Yes |
| Requirement ID | Associated requirement | Yes |
| Test Scenario ID | Parent scenario | Recommended |
| Title | Short description | Yes |
| Module | Application module | Yes |
| Preconditions | Conditions before execution | Yes |
| Test Data | Required input data | When applicable |
| Priority | Critical, High, Medium, Low | Yes |
| Test Type | Functional, UI, Security, etc. | Yes |
| Design Technique | Applied testing technique | Recommended |
| Test Steps | Execution instructions | Yes |
| Expected Result | Expected system behavior | Yes |
| Actual Result | Observed behavior | During execution |
| Status | Not Run, Pass, Fail, Blocked | During execution |

## 2. Test Case ID Convention

Use:

TC-<MODULE>-<NUMBER>

Examples:

- TC-AUTH-001
- TC-AUTH-002
- TC-CART-001
- TC-CHECKOUT-001

IDs must be unique within the project.

Do not change existing IDs without a valid reason.

## 3. Requirement ID Convention

Examples:

- REQ-AUTH-001
- REQ-CART-001
- REQ-CHECKOUT-001

Each test case should reference at least one requirement.

If a requirement is unavailable, use an explicitly documented exploratory or assumption-based reference rather than inventing a requirement ID.

## 4. Priority Classification

| Priority | Meaning |
|---|---|
| Critical | Failure prevents a core business workflow or causes severe impact |
| High | Failure significantly impacts important functionality |
| Medium | Failure impacts functionality with a reasonable workaround |
| Low | Minor cosmetic or low-impact issue |

Priority is not the same as execution order.

## 5. Test Type Classification

Possible test types:

- Functional
- UI
- Usability
- Accessibility
- Security
- Compatibility
- Performance
- Integration
- Regression
- Smoke

Choose only relevant types.

## 6. Test Step Guidelines

Each step should:

1. Have a sequential number.
2. Describe one clear action.
3. Include required input.
4. Be reproducible.
5. Avoid ambiguous instructions.

Bad:

"Enter login information and check the page."

Good:

1. Navigate to the login page.
2. Enter `standard_user` in the username field.
3. Enter the valid password.
4. Click the Login button.
5. Verify that the inventory page is displayed.

## 7. Expected Result Guidelines

Expected results must be observable.

Bad:
"The application should work."

Good:
"The user is redirected to the inventory page and the inventory heading is visible."

## 8. Execution Status

| Status | Meaning |
|---|---|
| Not Run | Test has not been executed |
| Pass | Actual result matches expected result |
| Fail | Actual result differs from expected result |
| Blocked | Execution cannot continue |

## 9. Independence

Avoid creating unnecessary dependencies between test cases.

If a test requires a specific state, document the state in its preconditions.

## 10. Traceability

Every test case should map to one or more requirements or clearly identified exploratory objectives.
