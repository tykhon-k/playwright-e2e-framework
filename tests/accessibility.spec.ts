import { test, expect } from "../src/fixtures/test-fixtures";
import AxeBuilder from "@axe-core/playwright";
import { validUser } from "../src/data/users";

/**
 * Accessibility gate. We fail on serious/critical WCAG violations - the ones
 * that actually block users - rather than every advisory rule.
 */
async function seriousViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  return results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
}

test("login page has no serious accessibility violations", async ({
  loginPage,
  page,
}) => {
  await loginPage.open();
  expect(await seriousViolations(page)).toEqual([]);
});

test("inventory page has no serious accessibility violations", async ({
  page,
  loginPage,
}) => {
  await loginPage.open();
  await loginPage.login(validUser.username, validUser.password);
  await page.waitForURL("**/inventory.html");
  expect(await seriousViolations(page)).toEqual([]);
});
