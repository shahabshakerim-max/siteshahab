# دفتر ثبت پایدار پروژه فرداچی

آخرین به‌روزرسانی: ۲۰۲۶-۱۲-۲۹

## قواعد قطعی
- مخزن: `shahabshakerim-max/siteshahab`
- شاخه کاری و انتشار: `mail` فقط. شاخه `main` دست‌نخورده بماند؛ PR #34 نیز بدون اجازه صریح merge نشود.
- انتشار عادی: Production مستقیم از آخرین SHA شاخه `mail`.
- قالب بصری فعال: فقط قالب روشن و آموزشی فعلی فرداچی؛ مرجع آن `DESIGN_SYSTEM.md` است.
- صفحه مادر: `src/app/page.tsx`؛ قاب مشترک: `src/app/layout.tsx`؛ هدر: `src/components/Header.tsx`؛ فوتر: `src/components/Footer.tsx`؛ توکن‌ها و CSS مشترک: `src/app/globals.css`.
- صفحه‌های محتوایی تخصصی، تم‌های جداگانه نیستند. هیچ صفحه یا محتوای کاربردی حذف نشود. فقط نسخه‌های بصری موازی و اجزای واقعاً بلااستفاده پس از جست‌وجوی ارجاعات قابل حذف‌اند.
- هر تغییر باید با مسیر فایل، علت، SHA کامیت، شناسه Deploy، وضعیت Deploy و محدوده QA ثبت شود.
- ادعای اصلاح فقط پس از مشاهده کد و تأیید Build/Deploy مجاز است. QA مرورگری باید جداگانه و با ذکر viewport و مسیرهای واقعاً آزموده‌شده گزارش شود.

## نقشه فایل‌های مرجع
| موضوع | مسیر |
|---|---|
| صفحه مادر | `src/app/page.tsx` |
| قاب تمام صفحات | `src/app/layout.tsx` |
| ناوبری | `src/components/Header.tsx` |
| پابرگ | `src/components/Footer.tsx` |
| سیستم طراحی و CSS | `DESIGN_SYSTEM.md`, `src/app/globals.css` |
| نقشه آکادمیک هتلداری | `src/app/hotel-management/page.tsx` |
| محتوای علمی/اجرایی | `src/lib/industry-data.ts` |
| درس‌های تکمیلی مقاله | `src/lib/article-learning.ts` |
| توضیح ساده مقاله | `src/lib/article-guides.ts` |
| راهنماهای اجرایی حوزه‌ها | `src/lib/sector-learning.ts`, `src/lib/project-guides.ts` |

## وضعیت بررسی‌شده
- شاخه `mail` دارای ۲۰۹ مسیر در درخت مخزن هنگام بررسی ۲۰۲۶-۱۲-۲۹ بود.
- پوشه یا سامانه تم‌های جایگزین مجزا در درخت فعلی پیدا نشد؛ بنابراین حذف گسترده فایل‌ها امن نیست و انجام نمی‌شود. در جست‌وجوی نام فایل‌ها فقط یک کامپوننت Hero یعنی `src/components/IndustryHeroSlider.tsx` و یک تصویر Hero یعنی `public/fardachi-hotel-hero.webp` پیدا شد؛ هیچ Hero جایگزین یا پوشه Template/Theme موازی پیدا نشد. حذف مورد دیگری لازم نبود.
- مسیرهای صفحه اصلی، صفحه انگلیسی و صفحات محتوایی حفظ می‌شوند؛ تفاوت محتوا به معنی قالب بصری موازی نیست.
- مورد منو: لینک‌های «درباره ما» و «ارتباط با ما» در Header داخل نوار بالایی وجود داشتند، اما قانون CSS قدیمی `.topline-inner>div{display:none!important}` آن‌ها را پنهان می‌کرد. باید در نوار بالایی و منوی موبایل قابل‌مشاهده باشند.
- نقشه راه ۹۰ روزه با شناسه `hotel-ai-pilot-blueprint` در داده مقاله وجود داشت، اما شرح اصلی آن کوتاه بود؛ باید شرح مرحله‌ای، مثال، KPI، کنترل داده و معیار توقف کامل باشد.

## ثبت تغییرات
### ۲۰۲۶-۱۲-۲۹ — ناوبری، قالب مادر و نقشه راه
- در حال اجرا روی شاخه `mail`.
- مسیرهای هدف: `src/components/Header.tsx`, `src/app/globals.css`, `src/app/hotel-management/page.tsx`, `src/lib/article-learning.ts`, `src/lib/industry-data.ts`, `AGENTS.md`, `DESIGN_SYSTEM.md`.
- هدف: نمایش دائمی درباره/ارتباط، برجسته‌کردن نقشه راه ۹۰ روزه در مدیریت عمومی، تکمیل آموزش ۹۰ روزه، ثبت سیاست قالب مادر و اصلاح تناقض branch policy در دستورالعمل‌ها.
- Commit کد و مستندات: `729f4a08a2c149b2b62774c26f8e6312b0f7fa84`.
- Vercel Production deployment: `dpl_43XTM81ycrTZXH2LJboZ4yLtn6Pk`؛ وضعیت نهایی `READY`؛ alias شامل `siteshahab.vercel.app`؛ خطای alias ندارد.
- Build: کامپایل موفق، lint/type-check عبور کرد، خروجی صفحات ایستا و serverless ساخته شد. هشدارهای قبلی ESLint/Accessibility و دو آسیب‌پذیری npm (یک moderate و یک high) همچنان در لاگ دیده می‌شوند و در این تغییر رفع نشده‌اند.
- QA مرورگری: انجام نشده؛ ابزار مرورگر قبلی اعتبار/موجودی کافی نداشت و Web reader نیز دامنه را باز نکرد. بنابراین منو و صفحه‌ها در مرورگر واقعی هنوز تأیید بصری نشده‌اند.
