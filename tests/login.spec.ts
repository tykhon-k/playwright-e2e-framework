import { test, expect } from "../src/fixtures/test-fixtures";
import { validUser, invalidLogins } from "../src/data/users";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test("valid credentials land on the inventory page", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(validUser.username, validUser.password);
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
  });

  for (const data of invalidLogins) {
    test(`invalid login is rejected: ${data.case}`, async ({
      loginPage,
      page,
    }) => {
      await loginPage.login(data.username, data.password);
      await expect(page).toHaveURL(/index\.html$/);
      await expect(loginPage.error).toHaveText(data.error);
    });
  }
});
