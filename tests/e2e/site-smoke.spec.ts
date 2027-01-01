import { expect, test } from "@playwright/test";

const criticalRoutes = [
  "/",
  "/about",
  "/hotel-management",
  "/digital-marketing",
  "/crm",
  "/knowledge/hotel-ai-pilot-blueprint",
  "/admin/comments",
  "/en",
  "/en/hotel-management",
  "/en/industry",
  "/en/knowledge",
  "/en/knowledge/iran-ai-adoption-study",
  "/en/projects",
  "/en/projects/guest-answer-assistant",
  "/en/glossary",
  "/en/glossary/revpar",
  "/en/courses",
  "/en/courses/ai-basics",
  "/en/news",
  "/en/software",
  "/en/calculations",
  "/en/assistant",
  "/en/about",
  "/en/contact",
  "/en/newsletter",
  "/en/login",
];

for (const route of criticalRoutes) {
  test(`critical route loads: ${route}`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response, `No document response for ${route}`).not.toBeNull();
    expect(response!.status(), `Unexpected HTTP status for ${route}`).toBeLessThan(400);
    await expect(page.locator("body")).not.toBeEmpty();
  });
}

test("eight new AI implementation guides render in Persian and English", async ({ page }) => {
  const slugs = [
    "hotel-ai-governance",
    "front-office-ai",
    "hotel-finance-ai",
    "hotel-hr-ai",
    "hotel-security-ai",
    "hospitality-data-ai",
    "hotel-events-ai",
    "hotel-wellness-ai",
  ];

  for (const slug of slugs) {
    const persianResponse = await page.goto(`/industry/${slug}`);
    expect(persianResponse?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".method-detail")).toHaveCount(3);

    const englishResponse = await page.goto(`/en/industry/${slug}`);
    expect(englishResponse?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("AI for");
    await expect(page.getByRole("heading", { name: "Operational workflows" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Suggested pilot" })).toBeVisible();
  }
});

test("Persian and English hotel management maps share the same 14 departments", async ({ page }) => {
  const expectedIds = Array.from({ length: 14 }, (_, index) => `dept-${String(index + 1).padStart(2, "0")}`);

  await page.goto("/hotel-management");
  await expect(page.locator(".hotel-department-card")).toHaveCount(14);
  const persianIds = await page.locator(".hotel-department-card").evaluateAll((cards) =>
    cards.map((card) => card.id),
  );
  expect(persianIds).toEqual(expectedIds);

  await page.goto("/en/hotel-management");
  await expect(page.getByRole("heading", { name: "Hotel management knowledge map" })).toBeVisible();
  await expect(page.locator(".hotel-department-card")).toHaveCount(14);
  const englishIds = await page.locator(".hotel-department-card").evaluateAll((cards) =>
    cards.map((card) => card.id),
  );
  expect(englishIds).toEqual(persianIds);
  await expect(page.locator(".hotel-department-card h3")).toHaveCount(14);
});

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


test("English software directory includes app integrations without training modules", async ({ page }) => {
  await page.goto("/en/software");
  await expect(page.getByRole("heading", { name: "Hotel software & plugins" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ALL Accor" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Musafir | Cycass" })).toBeVisible();
  await expect(page.locator("#integrations")).toHaveCount(1);
  await expect(page.locator(".software-directory-grid > .software-directory-card")).toHaveCount(36);
  await expect(page.getByText("Training paths")).toHaveCount(0);
  await expect(page.getByText("Learning steps and practice")).toHaveCount(0);
});

test("legacy English plugins route redirects to the unified directory", async ({ page }) => {
  await page.goto("/en/plugins");
  await expect(page).toHaveURL(/\/en\/software#integrations$/);
  await expect(page.locator("#integrations")).toBeVisible();
});

test("Persian plugin directory anchor resolves inside the unified software page", async ({ page }) => {
  await page.goto("/software#plugins");
  await expect(page.locator("#plugins")).toBeVisible();
});

test("contact page exposes the complete request form", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: "فرم تماس و پیشنهاد همکاری" })).toBeVisible();
  await expect(page.getByLabel(/نام و نام خانوادگی/)).toBeVisible();
  await expect(page.getByLabel(/ایمیل معتبر/)).toBeVisible();
  await expect(page.getByLabel(/شرح درخواست و پیشنهاد/)).toBeVisible();
});

test("mobile navigation opens and exposes contact link", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "Mobile viewport only");
  await page.goto("/");
  await page.getByRole("button", { name: "باز کردن منوی اصلی" }).click();
  await expect(page.locator("#primary-navigation")).toHaveClass(/is-open/);
  await expect(page.locator('#primary-navigation a[href="/contact"]')).toBeVisible();
});

test("article share menu opens with the expected channels", async ({ page }) => {
  await page.goto("/knowledge/hotel-ai-pilot-blueprint");
  await page.getByRole("button", { name: "اشتراک‌گذاری" }).click();
  await expect(page.getByRole("group", { name: "روش‌های اشتراک‌گذاری" })).toBeVisible();
  await expect(page.getByRole("link", { name: "واتساپ" })).toBeVisible();
  await expect(page.getByRole("link", { name: "تلگرام" })).toBeVisible();
  await expect(page.getByRole("link", { name: "لینکدین" })).toBeVisible();
});

test("English knowledge and project detail pages render full guides", async ({ page }) => {
  await page.goto("/en/knowledge/iran-ai-adoption-study");
  await expect(page.getByRole("heading", { name: /What makes AI adoption succeed/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Practical implementation steps" })).toBeVisible();
  await page.goto("/en/projects/guest-answer-assistant");
  await expect(page.getByRole("heading", { name: "Hotel guest answer assistant" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Prerequisites" })).toBeVisible();
});

test("English glossary and industry details render in English", async ({ page }) => {
  await page.goto("/en/glossary/revpar");
  await expect(page.getByRole("heading", { name: "Revenue per Available Room (RevPAR)" })).toBeVisible();
  await page.goto("/en/industry/guest-experience");
  await expect(page.getByRole("heading", { name: "AI for Guest Experience" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Suggested pilot" })).toBeVisible();
});

test("English contact and newsletter pages have independent forms", async ({ page }) => {
  await page.goto("/en/contact");
  await expect(page.getByRole("heading", { name: "Contact and partnership form" })).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await page.goto("/en/newsletter");
  await expect(page.getByRole("heading", { name: "Subscribe" })).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByText(/No emails will be sent before then/)).toBeVisible();
});

test("English assistant and sign-in pages use English interfaces", async ({ page }) => {
  await page.goto("/en/assistant");
  await expect(page.getByRole("heading", { name: "Ask better questions about AI in hospitality." })).toBeVisible();
  await expect(page.getByPlaceholder(/How could a 40-room hotel/)).toBeVisible();
  await page.goto("/en/login");
  await expect(page.getByRole("heading", { name: "Your professional learning space" })).toBeVisible();
  await expect(page.getByText("Sign in with email")).toBeVisible();
  await expect(page.getByText("Create an account")).toBeVisible();
});


test("public form APIs validate input and silently discard honeypot submissions", async ({ request }) => {
  const supportBot = await request.post("/api/support", { data: { website: "https://spam.example" } });
  expect(supportBot.status()).toBe(200);
  expect((await supportBot.json()).success).toBe(true);

  const newsletterBot = await request.post("/api/newsletter", { data: { website: "https://spam.example" } });
  expect(newsletterBot.status()).toBe(200);

  const invalidSupport = await request.post("/api/support", { data: { name: "A", email: "invalid", question: "short" } });
  expect(invalidSupport.status()).toBe(400);

  const invalidNewsletter = await request.post("/api/newsletter", { data: { email: "invalid", consent: false } });
  expect(invalidNewsletter.status()).toBe(400);
});

test("Persian software directory keeps brand marks within the fixed logo tile", async ({ page }) => {
  await page.goto("/software");
  const marks = page.locator(".software-directory-logo img, .software-directory-logo [role=img]");
  await expect(marks).toHaveCount(36);
  for (const mark of await marks.all()) {
    const box = await mark.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(40.5);
    expect(box!.height).toBeLessThanOrEqual(40.5);
  }
});

test("Persian and English software cards use locally stored logos or stable local monograms", async ({ page }) => {
  for (const route of ["/software", "/en/software"]) {
    await page.goto(route);
    const cards = page.locator(".software-directory-card");
    await expect(cards).toHaveCount(36);
    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      const mark = card.locator(".software-directory-logo");
      await expect.poll(async () => {
        if (await mark.locator(".brand-logo-fallback").count() === 1) return true;
        return await mark.locator("img").evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0 && image.getAttribute("src")?.startsWith("/brands/")).catch(() => false);
      }, { timeout: 8000 }).toBe(true);
      const box = await mark.locator("img, [role=img]").boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeLessThanOrEqual(40.5);
      expect(box!.height).toBeLessThanOrEqual(40.5);
    }
  }
});


test("front-office AI project includes a bilingual technical blueprint and safety tests", async ({ page }) => {
  await page.goto("/projects/guest-answer-assistant");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("مهمان پیام می‌دهد؛ سامانه فقط متن پیام", { exact: false })).toBeVisible();
  await expect(page.getByText("معیار پیشنهادی شروع انتشار", { exact: false })).toBeVisible();
  await page.goto("/en/projects/guest-answer-assistant");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("Proposed launch gate", { exact: false })).toBeVisible();
  await expect(page.getByText("Never decide live rates", { exact: false })).toBeVisible();
});


test("housekeeping AI project includes a bilingual operational blueprint", async ({ page }) => {
  await page.goto("/projects/housekeeping-workload");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("اتاق خارج از سرویس یا دارای maintenance hold", { exact: false })).toBeVisible();
  await page.goto("/en/projects/housekeeping-workload");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("Do not create employee scores", { exact: false })).toBeVisible();
});


test("restaurant AI demand forecasting includes a bilingual operational blueprint", async ({ page }) => {
  await page.goto("/projects/restaurant-waste-forecast");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("خط مبنا را با میانگین روزهای مشابه", { exact: false })).toBeVisible();
  await expect(page.getByText("ایمنی غذا، زنجیره سرد", { exact: false })).toBeVisible();
  await page.goto("/en/projects/restaurant-waste-forecast");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("Build a baseline from comparable weekdays", { exact: false })).toBeVisible();
  await expect(page.getByText("Never trade off food safety", { exact: false })).toBeVisible();
});


test("hotel revenue management project includes a bilingual forecasting and pricing blueprint", async ({ page }) => {
  await page.goto("/projects/hotel-demand-pricing");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("snapshot رزرو و موجودی", { exact: false })).toBeVisible();
  await expect(page.getByText("هیچ نوشتن خودکار در PMS/CRS/OTA", { exact: false })).toBeVisible();
  await expect(page.getByText("هماهنگی قیمت با رقبا", { exact: false })).toBeVisible();
  await page.goto("/en/projects/hotel-demand-pricing");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("rolling-origin temporal back-tests", { exact: false })).toBeVisible();
  await expect(page.getByText("Never change a rate in PMS, CRS or OTA systems", { exact: false })).toBeVisible();
});


test("hotel AI marketing and direct-sales project includes bilingual campaign governance and measurement", async ({ page }) => {
  await page.goto("/projects/hotel-ai-marketing-sales");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("فهرست suppression", { exact: false })).toBeVisible();
  await expect(page.locator("b").filter({ hasText: "فقط آمار last-click" })).toBeVisible();
  await expect(page.getByText("هیچ فراخوان ارسال انجام ندهد", { exact: false })).toBeVisible();
  await page.goto("/en/projects/hotel-ai-marketing-sales");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("Do not claim causality from last-click attribution", { exact: false })).toBeVisible();
  await expect(page.getByText("Never send a campaign", { exact: false })).toBeVisible();
});


test("hotel AI workforce planning includes bilingual workload, labour and fairness safeguards", async ({ page }) => {
  await page.goto("/projects/hotel-ai-workforce-planning");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("قانون کار، قرارداد، ساعات استراحت", { exact: false })).toBeVisible();
  await expect(page.getByText("انتشار نیازمند تأیید انسانی است", { exact: false })).toBeVisible();
  await page.goto("/en/projects/hotel-ai-workforce-planning");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("hard constraints", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("Do not profile individual attrition", { exact: false })).toBeVisible();
});

test("AI guest experience guide includes privacy, escalation and human approval safeguards", async ({ page }) => {
  await page.goto("/projects/hotel-ai-guest-experience");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("نام، شماره اتاق، شماره رزرو", { exact: false })).toBeVisible();
  await expect(page.getByText("پاسخ مهمان، جبران خدمت", { exact: false })).toBeVisible();
  await page.goto("/en/projects/hotel-ai-guest-experience");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("Safety, security, health", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("Do not perform financial or guest-contact actions", { exact: false })).toBeVisible();
});


test("hotel AI operations centre has bilingual data quality, alert and human-approval safeguards", async ({ page }) => {
  await page.goto("/projects/hotel-ai-operations-center");
  await expect(page.getByRole("heading", { name: "۹. نقشه فنی و نمونه اجرایی دستیار" })).toBeVisible();
  await expect(page.getByText("داده نامعتبر", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("هیچ write-back در پایلوت فعال نشود", { exact: false }).first()).toBeVisible();
  await page.goto("/en/projects/hotel-ai-operations-center");
  await expect(page.getByRole("heading", { name: "Technical blueprint and working test plan" })).toBeVisible();
  await expect(page.getByText("read-only", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("No pilot write-back", { exact: false }).first()).toBeVisible();
});


test("Persian and English news archives are ordered newest first", async ({ page }) => {
  await page.goto("/news");
  const persianHeadlines = page.locator(".news-row h2");
  await expect(persianHeadlines.nth(0)).toHaveText("پژوهش جدید: آمادگی سازمانی به‌تنهایی برای موفقیت هوش مصنوعی در هتلداری کافی نیست");
  await expect(persianHeadlines.nth(1)).toHaveText("گزارش رسانه‌ای از گسترش کاربرد هوش مصنوعی در عملیات سفر Alibaba.ir");

  await page.goto("/en/news");
  const englishHeadlines = page.locator(".news-row h2");
  await expect(englishHeadlines.nth(0)).toHaveText("New hospitality research argues AI readiness alone is not enough");
  await expect(englishHeadlines.nth(1)).toHaveText("Media report describes wider AI use in Alibaba.ir travel operations");
});


test("Persian and English knowledge archives put the newest dated guides first", async ({ page }) => {
  await page.goto("/knowledge");
  await expect(page.locator(".article-card h3").first()).toHaveText("راهنمای جامع دیجیتال مارکتینگ و هوش مصنوعی برای هتل‌ها");
  await page.goto("/en/knowledge");
  await expect(page.locator(".article-card h3").first()).toHaveText("AI and digital marketing for hotels: a practical playbook");
});

test("responsive navigation works across phone, tablet and compact desktop widths in both languages", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "Responsive navigation matrix runs in the mobile Chromium project");
  for (const width of [390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/en"]) {
      // Start from a clean navigation state for each submenu so one expanded
      // panel cannot affect the next panel's hit target or focus state.
      for (let index = 0; index < 5; index += 1) {
        await page.goto(route);
        const nav = page.locator("#primary-navigation");
        const openButton = page.getByRole("button", { name: "باز کردن منوی اصلی" });
        await expect(openButton).toBeVisible();
        await openButton.click();
        await expect(nav).toHaveClass(/is-open/);
        await expect(nav.getByRole("link", { name: route === "/" ? "تماس و همکاری" : "Contact & partnerships" })).toBeVisible();

        const groups = nav.locator(".nav-group");
        await expect(groups).toHaveCount(5);
        const group = groups.nth(index);
        const toggle = group.locator(".nav-group-toggle");
        await toggle.click();
        await expect(toggle).toHaveAttribute("aria-expanded", "true");
        await expect(group.locator(".nav-dropdown")).toHaveClass(/show/);
        await expect(group.locator(".nav-dropdown a").first()).toBeVisible();

        const languageSwitch = page.locator(".language-switch");
        await expect(languageSwitch).toHaveAttribute("href", route === "/" ? "/en" : "/");
        await nav.press("Escape");
        await expect(nav).not.toHaveClass(/is-open/);
        await expect(openButton).toBeVisible();
      }
    }
  }
});

test("desktop navigation remains visible and submenu interactions work in both languages", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "Responsive navigation matrix runs in the mobile Chromium project");
  await page.setViewportSize({ width: 1366, height: 900 });
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    const nav = page.locator("#primary-navigation");
    await expect(nav).toBeVisible();
    await expect(page.getByRole("button", { name: "باز کردن منوی اصلی" })).toBeHidden();
    await expect(nav.locator(".nav-group")).toHaveCount(5);

    const firstGroup = nav.locator(".nav-group").first();
    await firstGroup.hover();
    await expect(firstGroup.locator(".nav-dropdown")).toBeVisible();
    await expect(firstGroup.locator(".nav-dropdown a").first()).toBeVisible();

    const secondGroup = nav.locator(".nav-group").nth(1);
    await secondGroup.hover();
    await expect(secondGroup.locator(".nav-group-toggle")).toHaveAttribute("aria-expanded", "true");
    await expect(secondGroup.locator(".nav-dropdown")).toBeVisible();
    await secondGroup.locator(".nav-group-toggle").focus();
    await expect(secondGroup.locator(".nav-dropdown")).toBeVisible();

    await expect(page.locator(".language-switch")).toHaveAttribute("href", route === "/" ? "/en" : "/");
  }
});


test("sitemap includes public Persian about and contact pages", async ({ page }) => {
  const response = await page.request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  expect(xml).toContain("https://siteshahab.vercel.app/about");
  expect(xml).toContain("https://siteshahab.vercel.app/contact");
});


test("homepage rotating software logos resolve to matching directory cards in both languages", async ({ page }) => {
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    const homepageLinks = page.locator("a.brand-marquee-item");
    const hrefs = await homepageLinks.evaluateAll((links) => [...new Set(links
      .map((link) => (link as HTMLAnchorElement).getAttribute("href") ?? "")
      .filter((href) => href.includes("/software#") || href.includes("/en/software#")))]);
    expect(hrefs.length).toBeGreaterThan(25);
    await page.goto(route === "/" ? "/software" : "/en/software");
    const missingTargets = await page.evaluate((ids) => ids.filter((id) => document.querySelectorAll("#" + CSS.escape(id)).length !== 1), hrefs.map((href) => href.split("#")[1]));
    expect(missingTargets, "Missing directory targets for " + route).toEqual([]);
    await expect(page.locator(route === "/" ? "#plugins" : "#integrations")).toHaveCount(1);
  }
});

test("Persian homepage Power BI logo opens its matching software card", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("a.brand-marquee-item").filter({ hasText: "Power BI" }).first();
  await expect(link).toHaveAttribute("href", "/software#catalog-19");
  await page.locator(".brand-marquee-window").focus();
  await link.click();
  await expect(page).toHaveURL((url) => url.pathname === "/software" && url.hash === "#catalog-19");
  await expect(page.locator("#catalog-19")).toBeVisible();
});

test("English homepage Power BI logo opens its matching software card", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator("a.brand-marquee-item").filter({ hasText: "Power BI" }).first();
  await expect(link).toHaveAttribute("href", "/en/software#catalog-19");
  await page.locator(".brand-marquee-window").focus();
  await link.click();
  await expect(page).toHaveURL((url) => url.pathname === "/en/software" && url.hash === "#catalog-19");
  await expect(page.locator("#catalog-19")).toBeVisible();
});
