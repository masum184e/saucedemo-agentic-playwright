import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  // Locators
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    this.inventoryContainer = page.locator('.inventory_container');
    this.inventoryItems = page.locator('.inventory_item');
    this.pageTitle = page.locator('.title');
  }

  // Navigation
  async navigate() {
    await this.page.goto('/inventory.html');
  }

  // Product information
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async getProductNames(): Promise<string[]> {
    return await this.inventoryItems
      .locator('.inventory_item_name')
      .allTextContents();
  }
}
