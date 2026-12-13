---
name: test-case-design
description: Design, document, review, and validate software test cases and test scenarios using systematic test design techniques. Use when creating test cases from requirements, user stories, acceptance criteria, UI behavior, or existing application functionality.
---

# Test Case Design Skill

## Purpose

This skill provides a systematic approach to designing high-quality software test cases and test scenarios.

It ensures that test cases are:
- Clear and understandable.
- Traceable to requirements.
- Independent and repeatable.
- Focused on specific expected behavior.
- Reusable across manual and automated testing.
- Designed to cover positive, negative, and boundary conditions.

## When to Use

Use this skill when:

1. Creating test cases from functional requirements.
2. Converting user stories into test scenarios.
3. Designing test cases for application modules.
4. Identifying positive and negative test conditions.
5. Applying black-box test design techniques.
6. Preparing test data.
7. Reviewing existing test cases.
8. Identifying missing test coverage.
9. Preparing test cases for Playwright automation.

## Required References

Before designing test cases, consult the following references:

| Reference | Purpose |
|---|---|
| `references/test-design-techniques.md` | Select appropriate test design techniques. |
| `references/test-case-format.md` | Follow the standard test case structure. |
| `references/test-data-design.md` | Design valid, invalid, and boundary test data. |

Use the appropriate templates:

- `templates/test-case-template.md`
- `templates/test-scenario-template.md`

## Test Design Workflow

Follow these steps in order.

### Step 1: Understand Requirements

Identify:
- Application module.
- Functional requirements.
- Business rules.
- User roles.
- Input fields.
- Expected system behavior.
- Preconditions.
- Acceptance criteria.

Do not invent requirements.

If requirements are incomplete, document assumptions and identify questions that need clarification.

### Step 2: Identify Test Scenarios

Break requirements into testable scenarios.

Consider:
- Positive scenarios.
- Negative scenarios.
- Boundary scenarios.
- Validation scenarios.
- Business rule scenarios.
- Error-handling scenarios.
- State-transition scenarios.
- Integration-related scenarios.

Each scenario should represent a distinct behavior or condition.

### Step 3: Select Test Design Techniques

Choose suitable techniques based on the requirement.

Examples:

| Requirement | Technique |
|---|---|
| Email validation | Equivalence Partitioning |
| Password length | Boundary Value Analysis |
| Login combinations | Decision Table Testing |
| User account states | State Transition Testing |
| Input combinations | Pairwise Testing |
| Workflow validation | Use Case Testing |

Refer to `references/test-design-techniques.md`.

### Step 4: Design Test Cases

For each scenario:

1. Assign a unique test case ID.
2. Link it to the relevant requirement.
3. Define a meaningful title.
4. Specify preconditions.
5. Prepare test data.
6. Write reproducible execution steps.
7. Define expected results.
8. Assign priority.
9. Identify the test type.

Use `templates/test-case-template.md`.

### Step 5: Design Test Data

Prepare:
- Valid data.
- Invalid data.
- Empty data.
- Null or missing data where applicable.
- Minimum boundary values.
- Maximum boundary values.
- Out-of-range values.
- Special characters.
- Duplicate values.
- State-dependent data.

Refer to `references/test-data-design.md`.

### Step 6: Review Test Coverage

Verify that:
- Every functional requirement has test coverage.
- Positive and negative cases are included.
- Boundary conditions are covered where relevant.
- Business rules are tested.
- Important error messages are validated.
- Expected results are observable and measurable.
- No unnecessary duplicate test cases exist.

### Step 7: Validate Test Cases

Use:

```bash
python scripts/validate-test-cases.py <test-case-file.md>
```

The validation script checks structural consistency and missing information.

### Step 8: Prepare for Automation

When test cases are intended for Playwright automation:

- Use stable test case IDs.
- Keep test steps atomic.
- Identify UI actions and observable assertions.
- Avoid implementation-specific assumptions.
- Define required fixtures and test data.
- Keep expected results independent of implementation details.

Do not automatically convert every manual test case into an automated test. Evaluate automation suitability first.

## Quality Guidelines

### Good Test Cases

A good test case should be:

- Atomic: Focus on one primary behavior.
- Independent: Avoid unnecessary dependencies.
- Repeatable: Produce consistent results.
- Traceable: Link to requirements.
- Deterministic: Have clear expected results.
- Maintainable: Avoid unnecessary implementation details.

### Avoid

- Vague steps such as "Test the login functionality."
- Expected results such as "It should work."
- Multiple unrelated validations in one test case.
- Missing preconditions.
- Unspecified test data.
- Duplicate scenarios.
- Invented business requirements.

## Output Requirements

When asked to generate test cases, provide:

1. Requirement understanding.
2. Identified test scenarios.
3. Applied test design techniques.
4. Test cases using the standard template.
5. Test data where necessary.
6. Requirement-to-test-case traceability.
7. Coverage gaps or assumptions.

If the user requests only test cases, do not unnecessarily include all sections.

## Final Checklist

Before delivering test cases, verify:

- [ ] Requirements are understood.
- [ ] Scenarios are identified.
- [ ] Appropriate design techniques are selected.
- [ ] Positive cases are covered.
- [ ] Negative cases are covered.
- [ ] Boundary cases are covered where relevant.
- [ ] Test data is specified.
- [ ] Expected results are explicit.
- [ ] Requirement traceability is maintained.
- [ ] Test case IDs are unique.
- [ ] Test cases are suitable for execution.
