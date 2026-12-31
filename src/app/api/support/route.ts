import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { checkPublicFormRateLimit } from "@/lib/public-form-rate-limit";
export const runtime = "nodejs";
export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; question?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true, emailSent: false, message: "درخواست شما ثبت شد." });
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 5000) : "";
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || question.length < 10) return NextResponse.json({ error: "نام، ایمیل معتبر و شرح درخواست (حداقل ۱۰ نویسه) الزامی است." }, { status: 400 });
  const rateLimit = await checkPublicFormRateLimit(request, "support");
  if (rateLimit === "limited") return NextResponse.json({ error: "تعداد درخواست‌ها بیش از حد مجاز است. ۱۵ دقیقه دیگر دوباره تلاش کنید." }, { status: 429, headers: { "Retry-After": "900" } });
  if (rateLimit === "unavailable") return NextResponse.json({ error: "سامانه ثبت درخواست موقتاً در دسترس نیست. لطفاً بعداً تلاش کنید." }, { status: 503 });
  let supabase;
  try { supabase = await createClient(); } catch { return NextResponse.json({ error: "ذخیره درخواست در حال حاضر در دسترس نیست." }, { status: 503 }); }
  const id = randomUUID();
  const { error } = await supabase.from("support_inquiries").insert({ id, visitor_name: name, visitor_email: email, question });
  if (error) return NextResponse.json({ error: "ثبت درخواست انجام نشد. لطفاً کمی بعد دوباره تلاش کنید." }, { status: 503 });
  const apiKey = process.env.RESEND_API_KEY; const from = process.env.RESEND_FROM_EMAIL; const adminEmail = process.env.ADMIN_EMAIL;
  let emailSent = false;
  if (apiKey && from && adminEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
        body: JSON.stringify({ from, to: [adminEmail], reply_to: email, subject: "درخواست تازه برای بررسی در فرداچی",
          text: "یک درخواست تازه ثبت شده است.\n\nنام: " + name + "\nایمیل بازدیدکننده: " + email + "\nشناسه درخواست: " + id + "\n\nشرح درخواست:\n" + question + "\n\nبرای بررسی و پاسخ وارد این نشانی شوید:\n" + (process.env.NEXT_PUBLIC_SITE_URL || "https://siteshahab.vercel.app") + "/admin/inquiries" })
      });
      emailSent = response.ok;
      if (emailSent && process.env.SUPABASE_SERVICE_ROLE_KEY) {
        const { createClient: createAdminClient } = await import("@supabase/supabase-js");
        const admin = createAdminClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
        await admin.from("support_inquiries").update({ admin_notified_at: new Date().toISOString() }).eq("id", id);
      }
    } catch { emailSent = false; }
  }
  return NextResponse.json({ success: true, ticketId: id, emailSent, message: emailSent ? "درخواست شما ثبت شد و برای بررسی مدیر اطلاع‌رسانی شد." : "درخواست شما در سامانه ثبت شد؛ اما اطلاع‌رسانی ایمیلی مدیر هنوز پیکربندی نشده است." });
}
