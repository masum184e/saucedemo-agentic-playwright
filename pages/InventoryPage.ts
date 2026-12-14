import { Locator, Page } from '@playwright/test';

/**
 * SauceDemo inventory page.
 *
 * Login-related specs only assert that authentication landed here; the full
 * inventory behaviour gets its own page object and specs later.
 */
export class InventoryPage {
  constructor(private readonly page: Page) {}

  /** Page title that confirms the inventory page is rendered. */
  get heading(): Locator {
    return this.page.getByText('Products', { exact: true });
  }
}
