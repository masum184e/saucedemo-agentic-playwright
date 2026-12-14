import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;

  // Page locators
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    this.inventoryContainer = page.locator(".inventory_container");

    this.inventoryItems = page.locator(".inventory_item");

    this.pageTitle = page.locator(".title");
  }

  // Navigation
  async navigate() {
    await this.page.goto("/inventory.html");
  }

  // State
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }
}
