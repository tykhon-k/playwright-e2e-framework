import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  readonly items: Locator;
  readonly checkoutButton: Locator;
  readonly checkoutDone: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.locator(".cart-item-name");
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
    this.checkoutDone = page.locator("#checkout-done");
    this.emptyMessage = page.locator("#empty-cart");
  }

  async itemNames(): Promise<string[]> {
    return this.items.allTextContents();
  }

  async removeItem(name: string): Promise<void> {
    await this.page.getByRole("button", { name: `Remove ${name}` }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
