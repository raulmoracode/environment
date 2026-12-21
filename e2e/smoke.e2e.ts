import { expect, test } from "@playwright/test";
import { ecosystemProjects } from "../src/data/ecosystem";

test("home page renders the ecosystem showcase", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "raulmoracode-plugins" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);
});

test("each code block copies its content with the copy button", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");

  const blocks = ecosystemProjects.flatMap((project) => {
    const entries: { label: string; code: string; project: string }[] = [];
    if (project.install) {
      entries.push({
        label: `${project.name} install`,
        code: project.install,
        project: project.name,
      });
    }
    if (project.snippet) {
      entries.push({
        label: project.install ? `${project.name} config` : project.name,
        code: project.snippet,
        project: project.name,
      });
    }
    return entries;
  });
  expect(blocks).toHaveLength(5);

  for (const block of blocks) {
    const card = page.getByRole("article", { name: block.project });
    await card.hover();

    await card.getByRole("button", { name: `Copy ${block.label}` }).click();
    await expect(
      card.getByRole("button", { name: `Copied ${block.label}` }),
    ).toBeVisible();

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(block.code);
  }
});

test("hovering a card minimizes the other two into thin cards", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.getByRole("article");

  const cardCount = await cards.count();
  const firstBox = await cards.nth(0).boundingBox();
  const initialWidth = firstBox?.width ?? 0;
  const initialHeight = firstBox?.height ?? 0;
  expect(initialWidth).toBeGreaterThan(0);

  for (const hoveredIndex of Array.from({ length: cardCount }, (_, i) => i)) {
    await cards.nth(hoveredIndex).hover();

    for (const index of Array.from({ length: cardCount }, (_, i) => i)) {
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
