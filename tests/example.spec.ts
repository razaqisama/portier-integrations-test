import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Integrations/);
});

test("get started link", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Integrations", exact: true })
  ).toBeVisible();
});

test("filters integrations", async ({ page }) => {
  await page.goto("/");

  await page.waitForTimeout(1500);

  const searchInput = page.getByPlaceholder("Search integrations...");
  await searchInput.fill("Slack");

  await expect(page.getByText("Slack")).toBeVisible();

  await searchInput.fill("NonExistentIntegration");
  await expect(page.getByText("No integrations found")).toBeVisible();
});
