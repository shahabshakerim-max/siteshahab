import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkPublicFormRateLimit } from "@/lib/public-form-rate-limit";
export const runtime = "nodejs";
export async function POST(request: Request) {
  let body: { email?: unknown; name?: unknown; consent?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ message: "درخواست عضویت دریافت شد." });
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.consent !== true) return NextResponse.json({ error: "ایمیل معتبر و رضایت عضویت الزامی است." }, { status: 400 });
  const rateLimit = await checkPublicFormRateLimit(request, "newsletter");
  if (rateLimit === "limited") return NextResponse.json({ error: "تعداد درخواست‌ها بیش از حد مجاز است. ۱۵ دقیقه دیگر دوباره تلاش کنید." }, { status: 429, headers: { "Retry-After": "900" } });
  if (rateLimit === "unavailable") return NextResponse.json({ error: "سامانه عضویت موقتاً در دسترس نیست. لطفاً بعداً تلاش کنید." }, { status: 503 });
  let supabase;
  try { supabase = await createClient(); } catch { return NextResponse.json({ error: "ذخیره‌سازی خبرنامه هنوز فعال نیست." }, { status: 503 }); }
  const { error } = await supabase.from("newsletter_subscribers").insert({ email, name: name || null, consent_at: new Date().toISOString(), status: "pending" });
  if (error) {
    if (error.code === "23505") return NextResponse.json({ message: "درخواست شما ثبت شد؛ اما تأیید ایمیل هنوز فعال نیست و تا فعال‌شدن آن خبرنامه‌ای ارسال نخواهد شد." });
    return NextResponse.json({ error: "ثبت عضویت انجام نشد. لطفاً بعداً تلاش کنید." }, { status: 503 });
  }
  return NextResponse.json({ message: "درخواست شما ثبت شد؛ اما تأیید ایمیل هنوز فعال نیست و تا فعال‌شدن آن خبرنامه‌ای ارسال نخواهد شد." });
}
