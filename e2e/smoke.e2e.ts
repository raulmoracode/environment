import { expect, test } from "@playwright/test";

test("home page renders the ecosystem showcase", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "raulmoracode-plugins" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("hovering a card shrinks the other two", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByRole("article");

  await cards.nth(0).hover();

  await expect
    .poll(() => cards.nth(1).evaluate((el) => getComputedStyle(el).scale))
    .toBe("0.95");
  await expect
    .poll(() => cards.nth(2).evaluate((el) => getComputedStyle(el).scale))
    .toBe("0.95");
  await expect
    .poll(() => cards.nth(0).evaluate((el) => getComputedStyle(el).scale))
    .toBe("none");

  await cards.nth(2).hover();

  await expect
    .poll(() => cards.nth(0).evaluate((el) => getComputedStyle(el).scale))
    .toBe("0.95");
  await expect
    .poll(() => cards.nth(1).evaluate((el) => getComputedStyle(el).scale))
    .toBe("0.95");
  await expect
    .poll(() => cards.nth(2).evaluate((el) => getComputedStyle(el).scale))
    .toBe("none");
});
