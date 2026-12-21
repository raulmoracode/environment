import { expect, test } from "@playwright/test";

test("home page renders the ecosystem showcase", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "raulmoracode-plugins" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("hovering a card minimizes the other two into thin cards", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.getByRole("article");

  const firstBox = await cards.nth(0).boundingBox();
  const initialWidth = firstBox?.width ?? 0;
  const initialHeight = firstBox?.height ?? 0;
  expect(initialWidth).toBeGreaterThan(0);

  for (const hoveredIndex of [0, 1, 2]) {
    await cards.nth(hoveredIndex).hover();

    for (const index of [0, 1, 2]) {
      if (index === hoveredIndex) {
        await expect
          .poll(async () => (await cards.nth(index).boundingBox())?.width ?? 0)
          .toBeGreaterThan(initialWidth * 2);
      } else {
        await expect
          .poll(async () => (await cards.nth(index).boundingBox())?.width ?? 0)
          .toBeLessThan(80);
      }

      await expect
        .poll(async () => {
          const height = (await cards.nth(index).boundingBox())?.height ?? 0;
          return Math.abs(height - initialHeight);
        })
        .toBeLessThan(1);
    }
  }
});
