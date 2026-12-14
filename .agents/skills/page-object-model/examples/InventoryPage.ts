
import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;

  // Page locators
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly inventoryTitle: Locator;
  readonly sortDropdown: Locator;
  readonly shoppingCartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.inventoryContainer = page.locator(
      ".inventory_container"
    );

    this.inventoryItems = page.locator(
      ".inventory_item"
    );

    this.inventoryTitle = page.locator(
      ".title"
    );

    this.sortDropdown = page.locator(
      '[data-test="product-sort-container"]'
    );

    this.shoppingCartLink = page.locator(
      ".shopping_cart_link"
    );

    this.cartBadge = page.locator(
      ".shopping_cart_badge"
    );

    this.menuButton = page.locator(
      "#react-burger-menu-btn"
    );

    this.logoutLink = page.locator(
      '[data-test="logout-sidebar-link"]'
    );
  }

  // Navigation
  async navigate() {
    await this.page.goto("/inventory.html");
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }

  // Product operations
  getProduct(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.locator(".inventory_item_name", {
        hasText: productName,
      }),
    });
  }

  async addProductToCart(productName: string) {
    const product = this.getProduct(productName);

    await product
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeProductFromCart(productName: string) {
    const product = this.getProduct(productName);

    await product
      .getByRole("button", { name: "Remove" })
      .click();
  }

  // Sorting
  async sortProducts(sortOption: string) {
    await this.sortDropdown.selectOption(sortOption);
  }

  // Cart information
  async getCartItemCount(): Promise<number> {
    if (await this.cartBadge.count() === 0) {
      return 0;
    }

    return Number(
      await this.cartBadge.textContent()
    );
  }

  // Product information
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async getProductNames(): Promise<string[]> {
    return await this.inventoryItems
      .locator(".inventory_item_name")
      .allTextContents();
  }

  // Menu operations
  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }
}
