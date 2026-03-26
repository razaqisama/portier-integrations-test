import { expect, test } from "@playwright/test";

test.describe("Integration Sync and Resolve Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("Happy Path: Conflict Resolution", async ({ page }) => {
    const applicationId = "salesforce";
    const syncUrlPattern = `https://portier-takehometest.onrender.com/api/v1/data/sync?application_id=${applicationId}`;

    await page.route(syncUrlPattern, async (route) => {
      const json = {
        code: "OK",
        message: "Conflicts detected",
        data: {
          sync_approval: {
            application_name: "Salesforce",
            changes: [
              {
                id: "conf-1",
                field_name: "device_id",
                change_type: "UPDATE",
                current_value: "local-dev-001",
                new_value: "remote-dev-999",
              },
              {
                id: "conf-2",
                field_name: "description",
                change_type: "DELETE",
                current_value: "Original asset description",
              },
            ],
          },
          metadata: {},
        },
      };
      await route.fulfill({ json });
    });

    const card = page
      .getByRole("listitem")
      .filter({ has: page.getByText("Salesforce", { exact: true }) });
    const syncBtn = card.getByRole("button", { name: "Sync Now" });
    await syncBtn.click();

    await expect(page).toHaveURL(
      /.*\/integrations\/salesforce\/sync\?context=fresh_sync/
    );
    const approveBtn = page.getByRole("button", { name: "Approve Changes" });
    await expect(approveBtn).toBeDisabled();

    await page.getByRole("checkbox", { name: "Device ID" }).check();
    await page.getByRole("checkbox", { name: "Description" }).check();

    await expect(approveBtn).toBeEnabled();

    await approveBtn.click();
    await expect(page.getByText(/successfully/i)).toBeVisible();

    await expect(page).toHaveURL("/");
  });

  test("No-Op Path: Already Up to Date", async ({ page }) => {
    const applicationId = "hubspot";
    const syncUrlPattern = `https://portier-takehometest.onrender.com/api/v1/data/sync?application_id=${applicationId}`;

    await page.route(syncUrlPattern, async (route) => {
      const json = {
        code: "OK",
        message: "No changes",
        data: {
          sync_approval: {
            application_name: "HubSpot",
            changes: [],
          },
          metadata: {},
        },
      };
      await route.fulfill({ json });
    });

    const card = page.getByRole("listitem").filter({
      has: page.getByText("HubSpot", { exact: true }),
    });
    await card.getByRole("button", { name: "Sync Now" }).click();

    await expect(page).toHaveURL("/");

    await expect(page.getByText(/is already up to date/i)).toBeVisible();
  });

  test("Error Path: Gateway Failure", async ({ page }) => {
    const applicationId = "stripe";
    const syncUrlPattern = `https://portier-takehometest.onrender.com/api/v1/data/sync?application_id=${applicationId}`;

    await page.route(syncUrlPattern, async (route) => {
      await route.fulfill({
        status: 502,
        contentType: "application/json",
        json: { message: "Bad Gateway" },
      });
    });

    const card = page.getByRole("listitem").filter({
      has: page.getByText("Stripe", { exact: true }),
    });
    await card.getByRole("button", { name: "Sync Now" }).click();

    await expect(page).toHaveURL("/");

    await expect(page.getByText("Bad Gateway", { exact: true })).toBeVisible();
  });
});
