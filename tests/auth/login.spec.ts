/**
 * Login coverage for SauceDemo.
 *
 * Behaviour verified against the live application:
 * - Valid credentials redirect to /inventory.html.
 * - Invalid credentials show a generic "do not match" error.
 * - Locked-out accounts show a dedicated lockout error.
 * - Empty username/password fields are validated before authentication.
 *
 * No formal requirement document exists for this public demo app, so test IDs
 * and titles document the expected behaviour rather than a requirement ID.
 */
import { test, expect } from '../../fixtures/test-fixtures';
import { AuthMessages } from '../../enums/auth/messages';
import { PASSWORD, invalidCredentials, users } from '../../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC-AUTH-001 valid credentials log the user into the inventory', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(users.standard, PASSWORD);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(loginPage.errorMessage).toBeHidden();
  });

  test('TC-AUTH-002 valid username with an incorrect password is rejected', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(users.standard, invalidCredentials.wrongPassword);

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.INVALID_CREDENTIALS);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });

  test('TC-AUTH-003 unknown username with a valid password is rejected', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(invalidCredentials.unknownUsername, PASSWORD);

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.INVALID_CREDENTIALS);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });

  test('TC-AUTH-004 locked-out user cannot log in', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(users.lockedOut, PASSWORD);

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.LOCKED_OUT);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });

  test('TC-AUTH-005 submitting empty credentials requires a username', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.clickLogin();

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.USERNAME_REQUIRED);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });

  test('TC-AUTH-006 submitting an empty username requires a username', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.fillPassword(PASSWORD);
    await loginPage.clickLogin();

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.USERNAME_REQUIRED);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });

  test('TC-AUTH-007 submitting an empty password requires a password', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.fillUsername(users.standard);
    await loginPage.clickLogin();

    await expect(loginPage.errorMessage).toHaveText(AuthMessages.PASSWORD_REQUIRED);
    await expect(page).toHaveURL('/');
    await expect(inventoryPage.heading).toBeHidden();
  });
});
