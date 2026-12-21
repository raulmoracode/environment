import { expect, test } from "@playwright/test";

test("home page renders the ecosystem showcase", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "raulmoracode-plugins" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(3);
});
