import { expect, test } from "@playwright/test";

const criticalRoutes = [
  "/",
  "/hotel-management",
  "/digital-marketing",
  "/crm",
  "/knowledge/hotel-ai-pilot-blueprint",
  "/admin/comments",
];

for (const route of criticalRoutes) {
  test(`critical route loads: ${route}`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response, `No document response for ${route}`).not.toBeNull();
    expect(response!.status(), `Unexpected HTTP status for ${route}`).toBeLessThan(400);
    await expect(page.locator("body")).not.toBeEmpty();
  });
}

test("homepage has no horizontal overflow on mobile", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "Mobile viewport only");
  await page.goto("/");
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(hasOverflow, "Homepage should fit the mobile viewport without horizontal scrolling").toBe(false);
});
