# راهنمای راه‌اندازی و انتشار
## نصب محلی
```bash
git clone https://github.com/shahabshakerim-max/siteshahab.git
cd siteshahab
npm install
cp .env.example .env.local
npm run dev
```
## پیکربندی
مقادیر `.env.local` را از پروژه Supabase و داشبورد OpenAI تکمیل کن. کلید OpenAI فقط سمت سرور استفاده می‌شود. دستورهای `supabase/schema.sql` را در SQL Editor پروژه Supabase اجرا کن.
## انتشار
مخزن را در Vercel با گزینه Add New Project وارد کن. Next.js را انتخاب کن، متغیرهای محیطی را برای Production و Preview وارد کن و Deploy را اجرا کن.
پس از تعیین دامنه، آن را در `NEXT_PUBLIC_SITE_URL` و Redirect URLs در Supabase ثبت کن.
تا قبل از تنظیم کلیدها و اجرای موفق Deploy، سایت عمومی عملیاتی نیست. فایل‌های secret را در GitHub commit نکن.
