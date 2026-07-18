import { test, expect } from "../src/fixtures/test-fixtures";

test.describe("Cart & checkout", () => {
  test("adding items updates the cart badge", async ({ loggedIn }) => {
    await expect(loggedIn.cartCount).toHaveText("0");
    await loggedIn.addToCart("Sauce Labs Backpack");
    await loggedIn.addToCart("Sauce Labs Bike Light");
    await expect(loggedIn.cartCount).toHaveText("2");
  });

  test("cart lists the items that were added", async ({
    loggedIn,
    cartPage,
  }) => {
    await loggedIn.addToCart("Sauce Labs Backpack");
    await loggedIn.addToCart("Sauce Labs Bolt T-Shirt");
    await loggedIn.openCart();

    expect(await cartPage.itemNames()).toEqual([
      "Sauce Labs Backpack",
      "Sauce Labs Bolt T-Shirt",
    ]);
  });

  test("removing an item and checking out clears the cart", async ({
    loggedIn,
    cartPage,
  }) => {
    await loggedIn.addToCart("Sauce Labs Backpack");
    await loggedIn.addToCart("Sauce Labs Bike Light");
    await loggedIn.openCart();

    await cartPage.removeItem("Sauce Labs Backpack");
    expect(await cartPage.itemNames()).toEqual(["Sauce Labs Bike Light"]);

    await cartPage.checkout();
    await expect(cartPage.checkoutDone).toBeVisible();
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});
