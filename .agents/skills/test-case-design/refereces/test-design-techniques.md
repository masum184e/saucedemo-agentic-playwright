
# Test Design Techniques

## 1. Equivalence Partitioning (EP)

### Definition

Equivalence Partitioning divides input data into groups (partitions) expected to behave similarly.

One representative value from each partition can be selected for testing.

### Example: Login Email

| Partition | Example | Expected Result |
|---|---|---|
| Valid email | user@example.com | Accepted |
| Invalid email format | userexample.com | Rejected |
| Empty email | "" | Required validation |
| Missing domain | user@ | Rejected |

### Guidelines

- Identify valid partitions.
- Identify invalid partitions.
- Select representative values.
- Avoid redundant test cases.

---

## 2. Boundary Value Analysis (BVA)

### Definition

Boundary Value Analysis focuses on values at the edges of an accepted input range.

### Example: Password Length

Assume the password must contain 8–20 characters.

| Value | Category | Expected Result |
|---|---|---|
| 7 | Below minimum | Rejected |
| 8 | Minimum | Accepted |
| 9 | Just above minimum | Accepted |
| 19 | Just below maximum | Accepted |
| 20 | Maximum | Accepted |
| 21 | Above maximum | Rejected |

### Guidelines

Consider:
- Minimum - 1
- Minimum
- Minimum + 1
- Maximum - 1
- Maximum
- Maximum + 1

Only apply boundaries when the requirement defines a range or limit.

---

## 3. Decision Table Testing

### Definition

Decision Table Testing evaluates combinations of conditions and their corresponding outcomes.

### Example: Login

| Condition | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
|---|---|---|---|---|
| Valid username | Yes | Yes | No | No |
| Valid password | Yes | No | Yes | No |
| Login successful | Yes | No | No | No |

### Guidelines

- Identify relevant conditions.
- Enumerate meaningful combinations.
- Determine expected outcomes.
- Remove impossible combinations.
- Reduce redundant combinations when justified.

---

## 4. State Transition Testing

### Definition

State Transition Testing validates system behavior when an application changes from one state to another.

### Example: Account Lockout

| Current State | Event | Next State | Expected Result |
|---|---|---|---|
| Active | Valid login | Active | Access granted |
| Active | Failed login | Active | Error displayed |
| Active | Maximum failures reached | Locked | Account locked |
| Locked | Valid login | Locked | Access denied |
| Locked | Unlock operation | Active | Account unlocked |

### Guidelines

Test:
- Valid transitions.
- Invalid transitions.
- State-dependent behavior.
- Transition sequences.
- State recovery.

Do not assume a lockout policy unless it is specified by the requirements.

---

## 5. Use Case Testing

### Definition

Use Case Testing validates complete user workflows from the user's perspective.

### Example: Shopping Workflow

1. User logs in.
2. User views inventory.
3. User selects a product.
4. User adds the product to cart.
5. User opens cart.
6. User checks out.
7. User completes the order.

### Guidelines

- Identify primary workflows.
- Identify alternative flows.
- Identify exception flows.
- Validate end-to-end outcomes.

---

## 6. Pairwise Testing

### Definition

Pairwise Testing reduces the number of test combinations while ensuring that every pair of parameter values appears in at least one test.

### Example

Parameters:

- Browser: Chromium, Firefox.
- User role: Standard, Locked, Problem.
- Product: Backpack, Bike Light.

Instead of testing every possible combination, construct a pairwise test set.

### Guidelines

- Identify independent parameters.
- Identify possible values.
- Identify invalid combinations.
- Generate pairwise combinations.
- Preserve important business constraints.

Pairwise testing does not replace exhaustive testing for high-risk combinations.

---

## 7. Error Guessing

### Definition

Error Guessing uses tester experience to predict likely defects.

### Examples

- Empty input fields.
- Leading or trailing whitespace.
- Duplicate submissions.
- Invalid special characters.
- Unexpected navigation.
- Incorrect cart count.
- Session expiration.
- Repeated button clicks.

### Guidelines

Use error guessing as a supplementary technique rather than a replacement for systematic test design.

---

## 8. Checklist-Based Testing

Use predefined checklists to verify common functionality.

Examples:

- Required field validation.
- Error message visibility.
- Button enabled/disabled states.
- Navigation behavior.
- Data persistence.
- UI consistency.
- Accessibility basics.

---

## Technique Selection Guidelines

| Situation | Recommended Technique |
|---|---|
| Input validation | Equivalence Partitioning |
| Numeric or length limits | Boundary Value Analysis |
| Multiple business conditions | Decision Table |
| Status-dependent behavior | State Transition |
| End-to-end workflows | Use Case Testing |
| Multiple configuration parameters | Pairwise Testing |
| Experience-based edge cases | Error Guessing |
| Repeated standard checks | Checklist Testing |

## Important

Select techniques according to the requirements.

Do not apply every technique to every feature.
