import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  // Locators
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;
  readonly loginLogo: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");

    this.loginButton = page.getByRole("button", {
      name: "Login",
    });

    this.errorMessage = page.locator('[data-test="error"]');

    this.errorButton = page.locator(".error-button");

    this.loginLogo = page.locator(".login_logo");
  }

  // Navigation
  async navigate() {
    await this.page.goto("/");
  }

  // Actions
  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async clearCredentials() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async dismissErrorMessage() {
    await this.errorButton.click();
  }

  // State
  async getErrorMessage(): Promise<string | null> {
    return await this.errorMessage.textContent();
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.loginButton.isEnabled();
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }
}
