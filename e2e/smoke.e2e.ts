import { expect, test } from "@playwright/test";

test("home page renders the ecosystem showcase", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "The raulmoracode ecosystem" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(3);
});
