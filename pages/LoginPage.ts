import { Locator, Page } from '@playwright/test';

/**
 * SauceDemo login page.
 *
 * Owns the login form locators and the feedback the form renders after a
 * failed authentication attempt. Test-specific assertions stay in specs.
 */
export class LoginPage {
  constructor(private readonly page: Page) {}

  // ==================== Form Locators ====================

  /** Username field, named by its accessible `aria-label`. */
  get usernameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  /** Password field, named by its accessible `aria-label`. */
  get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  /** Primary login submit button. */
  get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  // ==================== Feedback Locators ====================

  /** Error banner shown when authentication or validation fails. */
  get errorMessage(): Locator {
    return this.page.getByRole('alert');
  }

  // ==================== Navigation ====================

  /** Opens the login page. */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  // ==================== Actions ====================

  /** Fills the username field. */
  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /** Fills the password field. */
  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /** Submits the login form without changing the current field values. */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Fills both credentials and submits the form.
   * @param {string} username - Account username.
   * @param {string} password - Account password.
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }
}
