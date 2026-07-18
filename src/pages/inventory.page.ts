import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class InventoryPage extends BasePage {
  readonly cartCount: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartCount = page.locator("#cart-count");
    this.cartLink = page.locator("#cart-link");
  }

  private product(name: string): Locator {
    return this.page.locator(".product", { hasText: name });
  }

  async addToCart(name: string): Promise<void> {
    await this.product(name)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async cartItemCount(): Promise<number> {
    return Number(await this.cartCount.textContent());
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
