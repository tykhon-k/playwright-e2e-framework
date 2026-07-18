import { type Page } from "@playwright/test";

/** Shared behaviour for every page object. */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = "/"): Promise<void> {
    await this.page.goto(path);
  }
}
