import { test, expect } from '../../fixtures/test-fixtures';
import { invalidCredentials, users } from '../../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('valid user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(loginPage.page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryContainer).toBeVisible();
    expect(await inventoryPage.getProductCount()).toBeGreaterThan(0);
  });

  test('invalid credentials display an error', async ({ loginPage }) => {
    await loginPage.login(
      invalidCredentials.username,
      invalidCredentials.password,
    );

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
    await expect(loginPage.page).not.toHaveURL(/inventory\.html$/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('locked-out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(loginPage.page).not.toHaveURL(/inventory\.html$/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('empty credentials display a validation error', async ({ loginPage }) => {
    await loginPage.clickLogin();

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username is required',
    );
    await expect(loginPage.page).not.toHaveURL(/inventory\.html$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
