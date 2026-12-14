
# Test Data Design

## 1. Purpose

Test data design defines the input values and application states required to execute test cases.

Good test data helps validate normal behavior, invalid behavior, edge cases, and business rules.

## 2. Test Data Categories

### 2.1 Valid Data

Values that satisfy the specified requirements.

Examples:
- Valid email address.
- Correct username and password.
- Existing product ID.
- Valid shipping information.

### 2.2 Invalid Data

Values that violate specified validation rules.

Examples:
- Incorrect email format.
- Invalid credentials.
- Unsupported input values.
- Invalid product identifier.

### 2.3 Empty Data

Examples:
- Empty username.
- Empty password.
- Empty required form fields.

### 2.4 Boundary Data

Examples:
- Minimum allowed value.
- Maximum allowed value.
- One value below minimum.
- One value above maximum.

### 2.5 Special Character Data

Examples:
- Apostrophes.
- Hyphens.
- Underscores.
- Unicode characters.
- Whitespace.
- HTML-like strings.

Use only safe test strings. Do not execute malicious payloads against systems without authorization.

### 2.6 Duplicate Data

Examples:
- Existing email address.
- Duplicate product.
- Repeated form submission.
- Duplicate registration request.

### 2.7 State-Based Data

Examples:
- Active user.
- Locked user.
- Disabled user.
- Existing cart.
- Empty cart.
- Completed order.

## 3. Test Data Design Process

Step 1: Identify input fields and application states.

Step 2: Identify validation rules.

Step 3: Identify valid and invalid partitions.

Step 4: Identify boundary conditions.

Step 5: Prepare representative data.

Step 6: Map data to test cases.

Step 7: Define setup and cleanup requirements.

## 4. Test Data Management

Follow these principles:

- Use synthetic data where possible.
- Avoid real user credentials.
- Avoid production personal information.
- Keep sensitive values outside source code.
- Use environment variables for configuration.
- Make test data reproducible.
- Avoid unintended dependencies between tests.
- Clean up created data when necessary.

## 5. SauceDemo Example

### User Accounts

Use accounts provided by the SauceDemo test application.

| Account Type | Purpose |
|---|---|
| standard_user | Normal workflow testing |
| locked_out_user | Locked account behavior |
| problem_user | Problematic UI behavior |
| performance_glitch_user | Performance-related behavior |
| error_user | Error-related behavior |
| visual_user | Visual behavior |

Do not assume every account behaves identically.

### Product Data

Examples:

- Sauce Labs Backpack
- Sauce Labs Bike Light
- Sauce Labs Bolt T-Shirt
- Sauce Labs Fleece Jacket

### Cart Data

| Scenario | Test Data |
|---|---|
| Empty cart | No selected products |
| Single item | One selected product |
| Multiple items | Two or more products |
| Remove item | Existing selected product |
| Checkout | Cart containing selected products |

## 6. Test Data Documentation

For every test case, specify:

- Data name.
- Input value or fixture reference.
- Data category.
- Expected behavior.
- Setup requirement.
- Cleanup requirement, if applicable.

Never assume unspecified application behavior.
