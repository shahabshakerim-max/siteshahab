import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
export const runtime = "nodejs";
function authorized(request: Request) {
  const expected = process.env.ADMIN_REPLY_TOKEN || "";
  const actual = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!expected || !actual) return false;
  const a = Buffer.from(actual); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
type Context = { params: Promise<{ id: string }> };
export async function POST(request: Request, context: Context) {
  if (!authorized(request)) return NextResponse.json({ error: "دسترسی غیرمجاز است." }, { status: 401 });
  const { id } = await context.params;
  let body: { answer?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  const answer = typeof body.answer === "string" ? body.answer.trim().slice(0, 10000) : "";
  if (answer.length < 10) return NextResponse.json({ error: "پاسخ باید دست‌کم ۱۰ نویسه داشته باشد." }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const apiKey = process.env.RESEND_API_KEY; const from = process.env.RESEND_FROM_EMAIL;
  if (!url || !key || !apiKey || !from) return NextResponse.json({ error: "برای ارسال پاسخ، تنظیمات دیتابیس مدیریتی و ایمیل باید کامل باشد." }, { status: 503 });
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data: inquiry, error } = await supabase.from("support_inquiries").select("id,visitor_name,visitor_email,question").eq("id", id).single();
  if (error || !inquiry) return NextResponse.json({ error: "درخواست موردنظر پیدا نشد." }, { status: 404 });
  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
    body: JSON.stringify({ from, to: [inquiry.visitor_email], subject: "پاسخ پرسش شما از فرداچی",
      text: "سلام " + inquiry.visitor_name + "،\n\nپرسش شما:\n" + inquiry.question + "\n\nپاسخ مدیر علمی فرداچی:\n" + answer + "\n\nبا احترام\nتیم فرداچی\nhttps://siteshahab.vercel.app" })
  });
  if (!emailResponse.ok) {
    await supabase.from("support_inquiries").update({ answer, status: "email_failed" }).eq("id", id);
    return NextResponse.json({ error: "پاسخ ذخیره شد، اما ارسال ایمیل ناموفق بود. تنظیمات فرستنده را بررسی و دوباره تلاش کنید." }, { status: 502 });
  }
  const { error: updateError } = await supabase.from("support_inquiries").update({ answer, status: "answered", answered_at: new Date().toISOString() }).eq("id", id);
  if (updateError) return NextResponse.json({ error: "ایمیل ارسال شد، اما ثبت وضعیت درخواست در پایگاه داده ناموفق بود." }, { status: 503 });
  return NextResponse.json({ success: true, message: "پاسخ به ایمیل بازدیدکننده ارسال شد." });
}
