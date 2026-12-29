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
- نقشه راه ۹۰ روزه با شناسه `hotel-ai-pilot-blueprint` در داده مقاله وجود داشت، اما شرح اصلی آن کوتاه بود؛ در این تغییر متن ۹۰ روزه به ۷ بازه اجرایی، نمونه صنعتی، تمرین، کنترل داده و معیار توقف گسترش یافت و CTA مستقیم آن در کارت مدیریت عمومی قرار گرفت.
- ممیزی ایستا برای هر ۱۴ حوزه دانش انجام شد: همه شناسه‌های مقاله در `departmentArticleMap` با مقاله واقعی تطبیق داشتند و تمام ۶ شناسه راهنمای تخصصی در `departmentGuideMap` موجود بودند؛ شناسه نامعتبر در این دو نقشه پیدا نشد.
- لینک‌های «درباره ما» و «ارتباط با ما» به خود ناوبری هدر ثابت اضافه شدند؛ در دسکتاپ کنار گروه‌های اصلی دیده می‌شوند و در موبایل داخل منوی بازشونده قرار دارند. نوار بالایی دیگر تنها محل نمایش این لینک‌ها نیست.

## ثبت تغییرات
### ۲۰۲۶-۱۲-۲۹ — ناوبری، قالب مادر و نقشه راه
- در حال اجرا روی شاخه `mail`.
- مسیرهای هدف: `src/components/Header.tsx`, `src/app/globals.css`, `src/app/hotel-management/page.tsx`, `src/lib/article-learning.ts`, `src/lib/industry-data.ts`, `AGENTS.md`, `DESIGN_SYSTEM.md`.
- هدف: نمایش دائمی درباره/ارتباط، برجسته‌کردن نقشه راه ۹۰ روزه در مدیریت عمومی، تکمیل آموزش ۹۰ روزه، ثبت سیاست قالب مادر و اصلاح تناقض branch policy در دستورالعمل‌ها.
- Commit کد و مستندات: `729f4a08a2c149b2b62774c26f8e6312b0f7fa84`.
- Vercel Production deployment: `dpl_43XTM81ycrTZXH2LJboZ4yLtn6Pk`؛ وضعیت نهایی `READY`؛ alias شامل `siteshahab.vercel.app`؛ خطای alias ندارد.
- Build: کامپایل موفق، lint/type-check عبور کرد، خروجی صفحات ایستا و serverless ساخته شد. هشدارهای قبلی ESLint/Accessibility و دو آسیب‌پذیری npm (یک moderate و یک high) همچنان در لاگ دیده می‌شوند و در این تغییر رفع نشده‌اند.
- QA مرورگری: انجام نشده؛ ابزار مرورگر قبلی اعتبار/موجودی کافی نداشت و Web reader نیز دامنه را باز نکرد. بنابراین منو و صفحه‌ها در مرورگر واقعی هنوز تأیید بصری نشده‌اند.


### تکمیل ممیزی ساختاری ۲۰۲۶-۱۲-۲۹
- درخت شاخه `mail` شامل ۲۰۹ مسیر است. فایل یا دایرکتوری تم جایگزین پیدا نشد؛ تنها Hero component فعلی `IndustryHeroSlider.tsx` است. به همین دلیل هیچ فایل فعال و مورد استفاده‌ای صرفاً برای پاک‌سازی ظاهری حذف نشد.
- ۱۴ واحد نقشه مدیریت هتلداری و تمام نگاشت‌های مقاله/راهنمای آن‌ها از نظر وجود slug بررسی شدند؛ تمام slugهای نگاشت‌شده معتبرند.
- محدودیت QA: تست تعاملی واقعی مرورگر برای دسکتاپ و موبایل پس از انتشار انجام نشده است؛ فقط سورس، نگاشت مسیرها، خروجی Build و وضعیت Production/alias بررسی شده‌اند.


### اصلاح تکمیلی جایگاه لینک‌های عمومی
- مسیر تغییر: `src/app/globals.css`؛ لینک‌های عمومی در نوار sticky header در دسکتاپ و داخل drawer در عرض‌های حداکثر ۱۲۸۰px نمایش داده می‌شوند.
- Commit کد و دفتر ثبت برای این اصلاح: `d1dab84a9d1497b8ae51215f1d9204e7a2df1de5`.
- Vercel Production deployment: `dpl_9DPtAsBmgyUeHVikkxpX5uqBUemC`؛ وضعیت نهایی `READY`؛ alias شامل `siteshahab.vercel.app`؛ `aliasError=null`.
- Build نهایی: کامپایل موفق، ۳۲۱/۳۲۱ صفحه استاتیک ساخته شد، خروجی‌ها Deploy شدند. هشدارهای قبلی lint و آسیب‌پذیری‌های npm هنوز backlog هستند.


### ۲۰۲۶-۱۲-۲۹ — نوار برندها، دیدگاه‌های حساب‌محور و پابرگ حرفه‌ای
- شاخه کاری: `mail`؛ مبنای کد پیش از این تغییر: `0aeaf1d9b8398e8c8507ef7c122ea350f270ff8e` به‌علاوه commitهای قبلی ثبت‌شده در تاریخچه.
- بررسی اولیه نشان داد کامپوننت نوار لوگو در صفحه اصلی وجود داشت، اما انیمیشن آن در تنظیمات کاهش حرکت سیستم خاموش می‌شد؛ CSS نوار تقویت شد و رفتار قابل‌دسترسی برای کاهش حرکت حفظ شد.
- دیدگاه قبلی فقط فرم نام/متن داشت و سیاست درج دیتابیس به کاربران ناشناس هم اجازه INSERT می‌داد. این نقص امنیتی اصلاح شد: مهاجرت `require_authenticated_nested_article_comments` ستون‌های `user_id` و `parent_id` را اضافه کرد؛ درج ناشناس بسته شد؛ درج فقط برای نقش authenticated و با مالکیت auth.uid مجاز است؛ پاسخ فقط به دیدگاه تأییدشده همان مطلب متصل می‌شود.
- رابط دیدگاه: نمایش نام حساب، ورود اجباری، پاسخ به دیدگاه‌ها، وضعیت بررسی و لینک بازگشت به همان مطلب پس از ورود.
- پابرگ: ساختار چندستونه واکنش‌گرا، مسیرهای مهم، فرم تماس، نشانی اینترنتی، شفاف‌سازی نبود نشانی دفتر حضوری، و پیوندهای اشتراک‌گذاری WhatsApp/Telegram/LinkedIn (این‌ها لینک اشتراک‌اند، نه ادعای وجود حساب رسمی فرداچی).
- فایل‌های کد: `src/app/api/comments/route.ts`, `src/components/ArticleComments.tsx`, `src/app/login/page.tsx`, `src/app/auth/actions.ts`, `src/app/auth/callback/route.ts`, `src/components/Footer.tsx`, `src/app/globals.css`.
- مهاجرت Supabase: `20261229190025` (`require_authenticated_nested_article_comments`)؛ کنترل SQL تأیید کرد `anon_can_insert=false`، `authenticated_can_insert=true` و `user_id_required=true`؛ تعداد دیدگاه‌های تأییدشده هنگام بررسی صفر بود.
- Build/Deploy نهایی: commit شاخه `mail` برابر `f3b25bbcb32c7b04cd901b70d4bf0932f7a7a03c` در deployment `dpl_FPt7aCP4sjz73nUmDgSBc6dsYpgx` با وضعیت `READY` منتشر شد؛ alias شامل `siteshahab.vercel.app` و `aliasError=null`؛ Build موفق و ۳۲۱/۳۲۱ صفحه استاتیک تولید شد. Commit کد Footer `ce30d4c7e9634857b972868a8215d73667fb2be6` نیز در همین Build قرار دارد. Commit دفتر ثبت فعلی `f3b25bb...` فقط مستندات را به‌روز می‌کند و نیازی به انتشار مجدد ندارد.
- اصلاحات پس از Build: اثر hook دیدگاه به داخل `useEffect` منتقل شد، رفتار اسکرول کاهش حرکت رعایت شد، مسیر بازگشت ورود امن‌تر شد. هشدار import بلااستفاده Footer نیز در commit بعدی حذف شد و نیازمند Build نهایی همان commit است.
- QA: Build و تنظیمات RLS تأیید شده‌اند؛ تست دیداری/تعاملی مرورگر انجام نشده است، چون مرورگر وب در این نشست نتوانست سایت را بارگذاری کند. بنابراین چرخش ظاهری لوگوها و تعامل واقعی فرم‌ها را تأیید بصری‌شده اعلام نکن.


### ۲۰۲۶-۱۲-۲۹ — تثبیت امنیت، کیفیت و پنل مدیریت دیدگاه‌ها
- شاخه: `mail`؛ مبنای تغییرات: `f3b25bbcb32c7b04cd901b70d4bf0932f7a7a03c` و commitهای بعدی همین شاخه؛ هیچ تغییری روی `main` یا merge انجام نشد.
- امنیت وابستگی‌ها: Next.js روی نسخه پشتیبانی‌شده و patch شده `15.5.31`، React و React DOM روی `19.2.4` و `eslint-config-next` روی `15.5.31` تثبیت شدند. وابستگی داخلی PostCSS مربوط به Next.js با override محدود `next.postcss=8.5.23` اصلاح شد. فایل `package-lock.json` نسخه ۳ تولید و به شاخه اضافه شد.
- گزارش واقعی `npm audit` پس از اصلاح: `0 info, 0 low, 0 moderate, 0 high, 0 critical` در ۴۲۲ وابستگی؛ artifact گزارش از GitHub Actions دریافت و محتویات JSON بررسی شد.
- دیدگاه‌ها: محدودیت ۵ ارسال در ساعت برای هر حساب، honeypot ضدربات و پنل بررسی/تأیید/رد در مسیر `/admin/comments` اضافه شد. کاربران واردشده فقط دیدگاه‌های خودشان را (از جمله pending) می‌توانند از API دیتابیس بخوانند؛ کاربران ناشناس فقط approved را می‌بینند. سیاست‌های SELECT در یک policy واحد ادغام شد تا هشدار multiple permissive policies ایجاد نشود. RLS و Supabase linter پس از تغییر بررسی شد و issues خالی بود.
- مهاجرت‌های Supabase: `20261229191452_allow_users_to_read_own_moderated_comments` و `20261229191501_consolidate_article_comment_read_policy`.
- کیفیت کد: SearchAutocomplete دیگر `aria-expanded` نامعتبر روی textbox ندارد؛ BrandLogo از `next/image` استفاده می‌کند؛ importهای بلااستفاده در News، Knowledge Detail و Hotel Management حذف شدند.
- CI/CD: workflowهای Build و Quality فقط روی branch `mail` اجرا می‌شوند. workflow مستقل lockfile، npm ci، npm audit، lint، build و Playwright را اجرا می‌کند. اجرای هم‌زمان قدیمی CI لغو می‌شود تا رقابت روی lockfile کاهش یابد.
- تست‌های Playwright افزوده‌شده: بارگذاری مسیر مقاله، صفحه مدیریت دیدگاه‌ها، پیام ورود اجباری در بخش گفت‌وگو و فیلد کلید محرمانه پنل مدیر.
- Commit کد فعلی: `3f9aa1e43290e4e53199e77b7671537b52f4dad0`؛ در انتظار پایان Build و Playwright برای همین commit و انتشار Production.
- محدودیت: تست واقعی فرم ارسال دیدگاه با حساب Supabase واقعی انجام نشده است؛ E2E مسیر عمومی و الزام ورود را می‌آزماید، اما برای ارسال واقعی باید نشست کاربر و حساب آزمایشی معتبر وجود داشته باشد. تست مرورگر Production پس از انتشار نیز جداگانه بررسی می‌شود.


### انتشار نهایی و تأیید نوبت دوم — ۲۰۲۶-۱۲-۲۹
- آخرین commit کد منتشرشده روی شاخه `mail`: `b7645d64df8b47f82d1c029fc17afc1b6b309ca5`.
- Vercel Production: deployment `dpl_4zibTFDhrfZ9YgY4cUBRLTED2rKa`، وضعیت `READY`، alias شامل `siteshahab.vercel.app`، `aliasError=null`.
- Vercel از `vercel.json` دستور نصب `npm ci` را اجرا کرد؛ دستور build نیز متغیر محیطی نامعتبر cache-dir را پیش از اجرای npm پاک می‌کند. در Build نهایی هشدار cache-dir دیده نشد.
- Build نهایی Next.js 15.5.31 موفق شد، ۳۲۱/۳۲۱ صفحه استاتیک ساخته شد، هشدارهای قبلی کد (unused variables/imports، aria-expanded و img element) در Build نهایی مشاهده نشدند.
- npm در Vercel و GitHub هر دو `found 0 vulnerabilities` گزارش کردند.
- GitHub Actions روی شاخه `mail`: workflow کامل lockfile/audit/lint/build/Playwright با run `52595687766` موفق؛ Build مستقل با run `52595687820` موفق؛ E2E شامل صفحه مقاله، ورود اجباری دیدگاه و پنل مدیریت با run `52595675166` موفق. اکشن‌های CI به نسخه‌های Node 24 ارتقا یافتند.
- Supabase: سیاست SELECT دیدگاه‌ها یکپارچه شد؛ anon فقط approved را می‌بیند و کاربر authenticated علاوه بر approved فقط دیدگاه‌های خودش را می‌بیند. محدودیت ۵ دیدگاه در ساعت برای هر حساب قابل اعمال است. Supabase linter پس از اصلاح policy هشدار نداشت.
- QA محدودیت: web fetch مستقیم دامنه Production در این نشست قابل دسترسی نبود؛ تست مرورگر Playwright در CI روی همان کد موفق شد. تست ارسال واقعی با حساب کاربری حقیقی و تست دیداری Production انجام نشده است.
- هشدار غیرمسدودکننده باقی‌مانده: `eslint@9.39.5` به پایان پشتیبانی رسیده است. ارتقای آن به ESLint 10 به مهاجرت Next.js 16 و بررسی تغییرات async APIs/Turbopack نیاز دارد؛ عمداً بدون آزمون سازگاری آن را به‌صورت اجباری وارد Production نکردم. Next.js 15.5.31 و وابستگی‌های فعلی بدون آسیب‌پذیری npm audit هستند.
- Commitهای بعدی که صرفاً این دفتر ثبت را به‌روز می‌کنند نیاز به انتشار مجدد ندارند.


### مهاجرت زیرساختی Next.js 16 و ESLint 10 — ۲۰۲۶-۱۲-۲۹
- تمام تغییرات فقط روی شاخه `mail` انجام شد؛ `main` دست‌نخورده ماند و PR موجود merge نشد.
- Next.js و `eslint-config-next` به `16.5.3` ارتقا یافتند؛ ESLint به `10.17.0` ارتقا یافت. React و React DOM روی `19.2.4` باقی ماندند.
- `eslint.config.mjs` به Flat Config رسمی ESLint 10 منتقل شد؛ وابستگی قدیمی `@eslint/eslintrc` از مجموعه مستقیم حذف شد.
- middleware به الگوی جدید `src/proxy.ts` منتقل شد. Codemod رسمی `next-async-request-api` اجرا شد؛ همه APIهای درخواست پویا از قبل Promise/await سازگار بودند و transform نیاز به تغییر اضافی گزارش نکرد.
- قانون جدید React Hooks در ESLint 10 یک reset هم‌زمان state در effect مربوط به پخش صوتی فارسی را شناسایی کرد. اصلاح شد: state پلیر با key مسیر صفحه بازسازی می‌شود و effect reset حذف شد.
- Node.js حداقل `22.13.0` لازم است؛ نسخه CI در تست‌ها `22.24.0` بود. در Vercel دامنه Production روی deployment `dpl_6bdJfvm5RQ7YABewNEkGNjZ7gmX8` با commit `9866f72b3804a1e5145bcc58ec699d1c34d2291f` به وضعیت READY رسید و alias اصلی `siteshahab.vercel.app` به آن متصل شد.
- CI نهایی: run `52599065741` شامل تولید lockfile، `npm ci`، audit، lint، build و Playwright با موفقیت تمام شد؛ Playwright: ۱۷ passed و ۱ skipped از ۱۸ تست. Build Next.js 16 در Vercel نیز ۳۲۰/۳۲۰ صفحه را تولید کرد.
- npm audit در Vercel: `found 0 vulnerabilities`.
- هشدار سازگاری باقی‌مانده: نسخه‌های فعلی `eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2` و `eslint-plugin-react@7.37.5` که از طریق `eslint-config-next` نصب می‌شوند، هنوز در peerDependencies خود ESLint 10 را اعلام نکرده‌اند. npm در نصب هشدار peer می‌دهد؛ اما `npm ci`، ESLint 10، Build و تست‌های مرورگری در CI همگی موفق بوده‌اند. این مورد باید تا انتشار نسخه‌های upstream با peer range رسمی ESLint 10 رصد شود؛ از fork یا override اجباری و تأییدنشده استفاده نشد.
- Node engine در این commit به `^22.13.0` محدود شد تا Vercel هشدار ارتقای خودکار به majorهای آتی را ندهد. lockfile و CI باید برای همین اصلاح دوباره اجرا شوند؛ سپس Production deployment از آخرین commit شاخه `mail` انجام و alias بررسی شود.


### تأیید نهایی Production پس از تثبیت Node 22 — ۲۰۲۶-۱۲-۲۹
- شاخه `mail`؛ آخرین commit کد و lockfile منتشرشده: `dfb481ff9f086a1acd74bd6f29429ac59705813c`. هیچ تغییری روی `main` یا merge انجام نشد.
- Node engine به `^22.13.0` محدود شد؛ Vercel Node 22.x را انتخاب کرد و هشدار auto-upgrade به majorهای آتی حذف شد.
- GitHub Actions run `52599629430` برای همین تغییرات: lockfile، `npm ci`، audit، lint، build و Playwright همگی موفق؛ E2E برابر ۱۷ passed و ۱ skipped.
- Vercel Production deployment نهایی: `dpl_9LuwrnBT2YSpdniE9B1BDbBW8qZ8`، وضعیت `READY`، `aliasError=null` و alias شامل `siteshahab.vercel.app`. نسخه Next.js در Build برابر `16.5.3`؛ ۳۲۰ مسیر صفحه تولید شد؛ Proxy در گزارش Build شناسایی شد.
- Vercel نصب را با `npm ci` انجام داد؛ `npm audit` برابر صفر آسیب‌پذیری بود. هشدار Node engine دیگر دیده نشد.
- هشدار peer dependency مربوط به سه افزونه قدیمی ESLint که از `eslint-config-next` می‌آیند همچنان در npm وجود دارد؛ نسخه‌های فعلی آن‌ها هنوز ESLint 10 را در محدوده peer اعلام نکرده‌اند. به‌جای fork یا override غیررسمی، این مورد به‌عنوان سازگاری upstream در backlog باقی می‌ماند. تست واقعی ESLint 10، Build و E2E موفق‌اند.
- Commit بعدی این دفتر ثبت صرفاً مستندات است و نیاز به Deploy ندارد.


### ۲۰۲۶-۱۲-۲۹ — تکمیل فرم تماس/همکاری و اصلاح نوار برندها
- تمام تغییرات فقط روی شاخه `mail` انجام شد؛ `main` و PR #34 دست‌نخورده ماندند.
- فرم تماس در `src/app/contact/page.tsx` از سه فیلد ساده به فرم کامل درخواست/همکاری تبدیل شد: نوع درخواست، نام و ایمیل، نام مجموعه، عنوان و شرح درخواست؛ موارد پیشنهادی شامل همکاری با هتل‌ها، دانشگاه‌ها، پژوهشگران، شرکت‌های فناوری و مدرسان است. اطلاعات ساختاریافته با برچسب‌های روشن در ستون موجود `question` ذخیره می‌شود تا بدون تغییر مخرب schema فعلی در صندوق مدیریت قابل مشاهده باشد.
- نشانی ایمیل تأییدنشده از UI حذف شد. honeypot اکنون واقعاً به API ارسال می‌شود. سقف متن فرم با سقف API هماهنگ شد.
- API `src/app/api/support/route.ts` ورودی را اعتبارسنجی می‌کند، درخواست را در `support_inquiries` ذخیره می‌کند و وضعیت اطلاع‌رسانی ایمیلی را شفاف بازمی‌گرداند؛ نبود تنظیمات ایمیل مانع ذخیره درخواست نمی‌شود.
- بررسی Supabase نشان داد سیاست INSERT قبلی برای کاربران ناشناس و یک سیاست جداگانه برای کاربران واردشده وجود داشت. سیاست‌ها یکپارچه شدند تا دقیقاً یک سیاست INSERT برای `anon, authenticated` باقی بماند. Migrationهای اعمال‌شده و ثبت‌شده در مخزن:
  - `20261229233000_allow_authenticated_support_inquiries.sql`
  - `20261229233400_consolidate_support_inquiry_insert_policy.sql`
  - تأیید SQL پس از اجرا: یک policy با نام `Visitors and members can submit support questions` برای `{anon,authenticated}` و فرمان `INSERT`.
- نوار برندها در `src/components/IndustryLogoMarquee.tsx` بازنویسی شد: اسکرول خودکار پیوسته، کنترل توقف/ادامه، دکمه‌های چپ و راست، پیمایش لمسی/ماوس، توقف هنگام hover/focus و رعایت prefers-reduced-motion. نسخه‌های قبلی CSS چند بار animation را با `animation:none!important` و `overflow:hidden` غیرفعال می‌کردند؛ قواعد متناقض در انتهای `src/app/globals.css` با یک پیاده‌سازی واحد override شدند.
- آیکون عمومی favicon گوگل جایگزین نشان‌های برند از مجموعه Simple Icons شد؛ برندهایی که نشان متناظر در آن مجموعه ندارند، نشان نوشتاری امن (fallback) می‌گیرند و تصویر اشتباه نمایش داده نمی‌شود. لینک‌ها به دامنه‌های رسمی برند هدایت می‌شوند. نام/نشانی آسا سیستم با منبع رسمی آن تطبیق داده شد؛ سیکاس از فهرست حذف شد چون دامنه و نشان رسمی آن در این بررسی قابل تأیید نبود. درج نام برندها به‌عنوان همکاری رسمی فرداچی معرفی نمی‌شود.
- منابع رسمی بررسی‌شده برای تطبیق نام/دامنه و هویت بصری: صفحات Press Kit هایت و کتابخانه رسانه‌ای هیلتون، پورتفولیوی رسمی Accor، وب‌سایت‌های رسمی Oracle Hospitality، Cloudbeds و SiteMinder، و کانال رسمی آسا سیستم که دامنه `aacir.com` را اعلام می‌کند.
- آخرین commitهای کد و migration روی شاخه `mail` پیش از به‌روزرسانی دفتر ثبت: `196efabd550c764a4e04b990fd9ce15acfa86d30`. وضعیت انتشار و QA در ادامه ثبت می‌شود.
- محدودیت QA: تست واقعی ارسال فرم با یک پیام آزمایشی در Production انجام نشده تا داده آزمایشی وارد صندوق مدیر نشود؛ تست build/CI و Deploy باید جداگانه تأیید شوند. رفتار اسکرول و بارگذاری نشان‌های خارجی نیز تا زمان مشاهده مرورگری، تأیید بصری‌شده محسوب نمی‌شود.


### تأیید انتشار فرم و نوار برندها — ۲۰۲۶-۱۲-۲۹
- آخرین commit شاخه `mail`: `60df7f2abb0b7535c4db799cfb0f51bd583080bd`.
- Vercel Production deployment: `dpl_29TvTo4F4hUXh6RHi6JzMk33PgHo`؛ وضعیت نهایی `READY`؛ alias اصلی `siteshahab.vercel.app` به همین deployment متصل شد؛ `aliasError=null`.
- Build در Vercel: کامپایل موفق در ۲.۴ ثانیه؛ TypeScript موفق در ۶.۲ ثانیه؛ ۳۲۰ صفحه تولید شد؛ خروجی `Build Completed` در ۴۰ ثانیه. هشدارهای شناخته‌شده peer range سه افزونه ESLint 10 همچنان وجود دارد و مانع Build نشد.
- Supabase Production: دو migration جدید اعمال شدند؛ بررسی `pg_policies` تأیید کرد دقیقاً یک سیاست INSERT برای `anon, authenticated` روی `support_inquiries` فعال است.
- QA انجام‌شده: بازبینی سورس فرم/API/CSS و سیاست RLS؛ بررسی لاگ Build و TypeScript؛ تأیید deployment READY و alias Production.
- QA انجام‌نشده: مرورگر تعاملی روی viewport دسکتاپ/موبایل و ارسال آزمایشی واقعی فرم. Web reader نتوانست URL را بارگذاری کند و اعتبار TinyFish فقط ۰٫۲۰ دلار است؛ از مصرف آن برای تست چندمرحله‌ای استفاده نشد. بنابراین نمایش نهایی و کلیک چپ/راست در مرورگر واقعی هنوز تأیید بصری/تعاملی نشده است.


### QA مرورگری Production — ۲۰۲۶-۱۲-۲۹
- اجرای TinyFish browser run: `7334e40f-aae1-4ae8-941f-6509a6578b0c`؛ وضعیت `completed`؛ ۳۷ مرحله.
- در صفحه اصلی، بخش اکوسیستم و ۲۴ کارت برند دیده شدند؛ عامل مرورگر حرکت خودکار نوار و وجود دکمه توقف/ادامه و دو دکمه جهت‌دار را تأیید کرد.
- محدودیت نتیجه مرورگر: به‌دلیل محدودیت viewport، عامل نتوانست کلیک واقعی روی دکمه‌های توقف/ادامه و چپ/راست را انجام دهد؛ بنابراین جابه‌جایی پس از کلیک تأیید نشده است. در کد، هر دو دکمه به `scrollBy` روی viewport واقعی متصل‌اند، اما تأیید تعاملی نهایی نیازمند اجرای دوباره تست پس از افزایش اعتبار مرورگر است.
- صفحه `/contact`: عنوان و همه فیلدهای نام، ایمیل، موضوع (۷ گزینه)، نام مجموعه، عنوان درخواست، شرح درخواست و دکمه ارسال قابل مشاهده و تعامل بودند. هیچ فرم واقعی ارسال نشد و هیچ داده آزمایشی ثبت نشد.
- هزینه/اعتبار مرورگر پس از اجرا منفی شد؛ اجرای QA بیشتر تا شارژ کیف پول ممکن نیست. این محدودیت به انتشار Production یا عملکرد فرم لطمه‌ای وارد نمی‌کند.


### ۲۰۲۶-۱۲-۲۹ — اصلاح هویت سیکاس مسافر و نوار لوگوها
- تمام تغییرات فقط روی شاخه `mail`؛ مبنای این نوبت: `b97845f9aecb4951f5310d1f2b7cca76b6ff5de1`.
- `src/components/IndustryLogoMarquee.tsx`: برند «سیکاس مسافر» بازگردانده شد و به‌عنوان نرم‌افزار بومی هتلداری ثبت شد؛ کارت‌های فاقد فایل لوگوی قابل بارگذاری دیگر با حروف جایگزین نمایش داده نمی‌شوند؛ منبع تصویر لوگوی برندهای بین‌المللی مجموعه نشان‌های Simple Icons و برای سیکاس/آسا favicon رسمی دامنه خود برند است.
- نوار کنترل توقف و دکمه‌های چپ/راست حذف شدند. حرکت خودکار با پیمایش افقی پیاده‌سازی شد؛ drag با ماوس و لمس طبیعی موبایل پشتیبانی می‌شود. در زمان hover/focus/drag حرکت خودکار مکث می‌کند و سپس ادامه می‌یابد.
- `src/app/software/page.tsx`: کارت سیکاس در «نرم‌افزارهای بومی هتلداری» از دسته سامانه رزرو سفر به PMS بومی اصلاح شد. توضیحات بر اساس صفحه رسمی cycass.com درباره فرانت‌آفیس، رزرو، محصولات مکمل، API و به‌روزرسانی خودکار تنظیم شد.
- `src/app/globals.css`: overrideهای متناقض قدیمی نوار لوگو خنثی و استایل نوار خودکار/قابل کشیدن تثبیت شد.
- منبع رسمی سیکاس بررسی شد: `https://cycass.com/`؛ ادعای شرکت درباره نرم‌افزار مسافر، محصولات مکمل و API در صفحه رسمی درج شده است.
- Vercel Production deployment: `dpl_B8qr8bVT3pobJh7UUQbxk5DyHtaX`؛ وضعیت `READY`؛ alias اصلی `siteshahab.vercel.app` متصل و `aliasError=null`؛ commit منتشرشده `4ee25dd2569e90fda5e117545df628dafee76d37`.
- Build Vercel موفق: TypeScript تأیید شد و ۳۲۰ صفحه استاتیک در مرحله تولید آغاز شد؛ Build Completed و Deploy outputs انجام شد. GitHub Actions run `52605230517`: install، audit و lint موفق؛ مرحله build و browser smoke tests هنگام آخرین بررسی هنوز در جریان/صف بودند.
- QA دیداری/تعاملی مرورگر برای بارگذاری لوگوهای خارجی و drag با ماوس/لمس هنوز انجام نشده است؛ بنابراین ظاهر نهایی و صحت تک‌تک لوگوهای خارجی را تأییدشده اعلام نکن.
