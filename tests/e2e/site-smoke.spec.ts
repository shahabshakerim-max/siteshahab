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


test("article discussion prompts visitors to sign in", async ({ page }) => {
  await page.goto("/knowledge/hotel-ai-pilot-blueprint");
  await expect(page.getByRole("heading", { name: "دیدگاه‌ها و پرسش‌های خوانندگان" })).toBeVisible();
  await expect(page.getByRole("link", { name: "ورود یا ساخت حساب کاربری" })).toBeVisible();
});

test("comment moderation page keeps its access key private", async ({ page }) => {
  await page.goto("/admin/comments");
  await expect(page.getByLabel("کلید محرمانه مدیریت دیدگاه‌ها")).toBeVisible();
  await expect(page.getByRole("heading", { name: "بررسی و انتشار دیدگاه‌ها" })).toBeVisible();
});
