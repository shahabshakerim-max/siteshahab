import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
function authorized(request: Request) {
  const expected = process.env.ADMIN_REPLY_TOKEN || "";
  const actual = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!expected || !actual) return false;
  const a = Buffer.from(actual); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "دسترسی غیرمجاز است." }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "کلید محرمانه سمت سرور هنوز تنظیم نشده است." }, { status: 503 });
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase.from("support_inquiries").select("id,visitor_name,visitor_email,question,status,created_at,answer").in("status", ["pending", "email_failed"]).order("created_at", { ascending: false }).limit(100);
  if (error) return NextResponse.json({ error: "خواندن درخواست‌ها ممکن نشد." }, { status: 503 });
  return NextResponse.json({ inquiries: data || [] }, { headers: { "Cache-Control": "no-store" } });
}
