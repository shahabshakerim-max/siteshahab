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

const validPath=(path:string)=>/^\/(knowledge|projects)\/[a-z0-9-]+$/.test(path);

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  if (requestUrl.searchParams.get("pending") === "1") {
    if (!isAdmin(request)) return NextResponse.json({ error: "دسترسی غیرمجاز است." }, { status: 401 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "تنظیمات مدیریتی ناقص است." }, { status: 503 });
    const admin = createAdminClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await admin.from("article_comments").select("id,content_path,author_name,body,parent_id,user_id,created_at").eq("status", "pending").order("created_at", { ascending: true }).limit(100);
    if (error) return NextResponse.json({ error: "خواندن صف بررسی دیدگاه‌ها ممکن نشد." }, { status: 503 });
    return NextResponse.json({ comments: data || [] }, { headers: { "Cache-Control": "no-store" } });
  }
  const path = requestUrl.searchParams.get("path") || "";
  if (!validPath(path)) return NextResponse.json({ error: "مسیر مطلب معتبر نیست." }, { status: 400 });
  try {
    const supabase = await createClient();
    const [{data:{user}}, {data,error}] = await Promise.all([
      supabase.auth.getUser(),
      supabase.from("article_comments").select("id,parent_id,author_name,body,created_at").eq("content_path", path).eq("status", "approved").order("created_at", { ascending: true }).limit(100)
    ]);
    if (error) return NextResponse.json({ error: "خواندن دیدگاه‌ها ممکن نشد." }, { status: 503 });
    const meta=user?.user_metadata||{};
    const metadataName=typeof meta.display_name==="string"?meta.display_name.trim():"";
    const displayName=[meta.first_name,meta.last_name].filter((x)=>typeof x==="string"&&x.trim()).join(" ").trim() || metadataName || "کاربر فرداچی";
    return NextResponse.json({ comments: data || [], authenticated:Boolean(user), displayName:user?displayName:"" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "سامانه دیدگاه در دسترس نیست." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let body: { path?: unknown; comment?: unknown; parentId?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true });
  const path = typeof body.path === "string" ? body.path.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";
  const parentId = typeof body.parentId === "string" && body.parentId.trim() ? body.parentId.trim() : null;
  if (!validPath(path) || comment.length < 10 || comment.length > 2000 || (parentId&&!/^[0-9a-f-]{36}$/i.test(parentId))) {
    return NextResponse.json({ error: "مسیر مطلب یا متن دیدگاه معتبر نیست." }, { status: 400 });
  }
  try {
    const supabase = await createClient();
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)return NextResponse.json({error:"برای ثبت دیدگاه ابتدا وارد حساب کاربری خود شوید."},{status:401});
    const oneHourAgo=new Date(Date.now()-60*60*1000).toISOString();
    const {count:recentCount,error:rateError}=await supabase.from("article_comments").select("id",{count:"exact",head:true}).eq("user_id",user.id).gte("created_at",oneHourAgo);
    if(rateError)return NextResponse.json({error:"کنترل محدودیت ارسال دیدگاه در دسترس نیست."},{status:503});
    if((recentCount??0)>=5)return NextResponse.json({error:"برای جلوگیری از ارسال ناخواسته، در هر ساعت حداکثر ۵ دیدگاه می‌توانید ثبت کنید."},{status:429});
    if(parentId){
      const {data:parent,error:parentError}=await supabase.from("article_comments").select("id").eq("id",parentId).eq("content_path",path).eq("status","approved").maybeSingle();
      if(parentError||!parent)return NextResponse.json({error:"دیدگاه موردنظر برای پاسخ معتبر یا منتشرشده نیست."},{status:400});
    }
    const meta=user.user_metadata||{};
    const metadataName=typeof meta.display_name==="string"?meta.display_name.trim():"";
    const authorName=([meta.first_name,meta.last_name].filter((x)=>typeof x==="string"&&x.trim()).join(" ").trim() || metadataName || user.email?.split("@")[0] || "کاربر فرداچی").slice(0,80);
    const {error}=await supabase.from("article_comments").insert({
      content_path:path,user_id:user.id,parent_id:parentId,author_name:authorName,body:comment,status:"pending"
    });
    if(error)return NextResponse.json({error:"ثبت دیدگاه انجام نشد."},{status:503});
    return NextResponse.json({success:true,message:"دیدگاه شما ثبت شد و پس از بررسی مدیر سایت نمایش داده می‌شود."});
  } catch {
    return NextResponse.json({error:"سامانه دیدگاه در دسترس نیست."},{status:503});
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
