import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAdmin(request: Request) {
  const expected = process.env.ADMIN_REPLY_TOKEN || "";
  const actual = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!expected || !actual) return false;
  const a = Buffer.from(actual), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  if (requestUrl.searchParams.get("pending") === "1") {
    if (!isAdmin(request)) return NextResponse.json({ error: "دسترسی غیرمجاز است." }, { status: 401 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "تنظیمات مدیریتی ناقص است." }, { status: 503 });
    const admin = createAdminClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await admin.from("article_comments").select("id,content_path,author_name,body,created_at").eq("status", "pending").order("created_at", { ascending: true }).limit(100);
    if (error) return NextResponse.json({ error: "خواندن صف بررسی دیدگاه‌ها ممکن نشد." }, { status: 503 });
    return NextResponse.json({ comments: data || [] }, { headers: { "Cache-Control": "no-store" } });
  }
  const path = requestUrl.searchParams.get("path") || "";
  if (!/^\/(knowledge|projects)\/[a-z0-9-]+$/.test(path)) {
    return NextResponse.json({ error: "مسیر مطلب معتبر نیست." }, { status: 400 });
  }
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("article_comments")
      .select("id,author_name,body,created_at").eq("content_path", path)
      .eq("status", "approved").order("created_at", { ascending: false }).limit(50);
    if (error) return NextResponse.json({ error: "خواندن دیدگاه‌ها ممکن نشد." }, { status: 503 });
    return NextResponse.json({ comments: data || [] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "سامانه دیدگاه در دسترس نیست." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let body: { path?: unknown; name?: unknown; comment?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true });
  const path = typeof body.path === "string" ? body.path.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";
  if (!/^\/(knowledge|projects)\/[a-z0-9-]+$/.test(path) || name.length < 2 || name.length > 80 || comment.length < 10 || comment.length > 2000) {
    return NextResponse.json({ error: "نام، متن دیدگاه و مسیر مطلب را بررسی کنید." }, { status: 400 });
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("article_comments").insert({
      content_path: path, author_name: name, body: comment, status: "pending"
    });
    if (error) return NextResponse.json({ error: "ثبت دیدگاه انجام نشد." }, { status: 503 });
    return NextResponse.json({ success: true, message: "دیدگاهت ثبت شد و بعد از بررسی نمایش داده می‌شود." });
  } catch {
    return NextResponse.json({ error: "سامانه دیدگاه در دسترس نیست." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!isAdmin(request)) return NextResponse.json({ error: "دسترسی غیرمجاز است." }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "تنظیمات مدیریتی ناقص است." }, { status: 503 });
  let body: { id?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  if (typeof body.id !== "string" || !["approved", "rejected"].includes(String(body.status))) {
    return NextResponse.json({ error: "شناسه یا وضعیت معتبر نیست." }, { status: 400 });
  }
  const admin = createAdminClient(url, key, { auth: { persistSession: false } });
  const { error } = await admin.from("article_comments").update({ status: body.status }).eq("id", body.id);
  if (error) return NextResponse.json({ error: "به‌روزرسانی دیدگاه انجام نشد." }, { status: 503 });
  return NextResponse.json({ success: true });
}
