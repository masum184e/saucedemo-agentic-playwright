import { test, expect } from "../../fixtures/test-fixtures";
import { INVALID_CREDENTIALS, LOGIN_ERRORS, USERS } from "../../test-data/users";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test.describe("Valid credentials", () => {
    test("standard user can log in and reaches the products page", async ({
      loginPage,
      inventoryPage,
      page,
    }) => {
      // Act
      await loginPage.login(USERS.standard.username, USERS.standard.password);

      // Assert
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.pageTitle).toHaveText("Products");
      await expect(inventoryPage.inventoryContainer).toBeVisible();
      await expect(loginPage.loginButton).toBeHidden();
      expect(await inventoryPage.getProductCount()).toBeGreaterThan(0);
    });
  });

  test.describe("Invalid credentials", () => {
    test("login with a wrong password is rejected", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.login(
        INVALID_CREDENTIALS.wrongPassword.username,
        INVALID_CREDENTIALS.wrongPassword.password,
      );

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        LOGIN_ERRORS.invalidCredentials,
      );
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });

    test("login with an unknown username is rejected", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.login(
        INVALID_CREDENTIALS.unknownUsername.username,
        INVALID_CREDENTIALS.unknownUsername.password,
      );

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        LOGIN_ERRORS.invalidCredentials,
      );
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });
  });

  test.describe("Locked out user", () => {
    test("locked out user cannot log in and sees a lock message", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.lockedOut);
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });
  });

  test.describe("Empty credentials", () => {
    test("submitting both fields empty asks for a username", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.clickLogin();

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        LOGIN_ERRORS.usernameRequired,
      );
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });

    test("submitting only a password asks for a username", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.enterPassword(USERS.standard.password);
      await loginPage.clickLogin();

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        LOGIN_ERRORS.usernameRequired,
      );
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });

    test("submitting only a username asks for a password", async ({
      loginPage,
      page,
    }) => {
      // Act
      await loginPage.enterUsername(USERS.standard.username);
      await loginPage.clickLogin();

      // Assert
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        LOGIN_ERRORS.passwordRequired,
      );
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });
  });
});
