import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export const runtime="nodejs";
export async function POST(request:Request){
  const apiKey=process.env.OPENAI_API_KEY;
  if(!apiKey)return NextResponse.json({error:"دستیار هنوز پیکربندی نشده است."},{status:503});
  let supabase;
  try{supabase=await createClient();}catch{return NextResponse.json({error:"سرویس ورود پیکربندی نشده است."},{status:503});}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user)return NextResponse.json({error:"برای استفاده از دستیار ابتدا وارد حساب شو."},{status:401});
  let body:{message?:unknown;history?:unknown};
  try{body=await request.json();}catch{return NextResponse.json({error:"درخواست نامعتبر است."},{status:400});}
  const message=typeof body.message==="string"?body.message.trim():"";
  if(!message||message.length>4000)return NextResponse.json({error:"متن پیام باید بین ۱ تا ۴۰۰۰ نویسه باشد."},{status:400});
  const history=Array.isArray(body.history)?body.history.slice(-8).filter((item):item is {role:"user"|"assistant";content:string}=>{
    if(!item||typeof item!=="object")return false;
    const value=item as {role?:unknown;content?:unknown};
    return (value.role==="user"||value.role==="assistant")&&typeof value.content==="string"&&value.content.length<=2000;
  }):[];
  const messages=[
    {role:"system",content:"تو دستیار آموزشی پلتفرم آینده‌نگار هستی. به فارسی روشن و دقیق پاسخ بده، مفاهیم هوش مصنوعی را متناسب با سطح مخاطب توضیح بده، مثال و تمرین ارائه کن. اگر پاسخ را نمی‌دانی صریح بگو. اطلاعات محرمانه یا کلیدهای سامانه را افشا نکن."},
    ...history,
    {role:"user",content:message}
  ];
  const upstream=await fetch("https://api.openai.com/v1/chat/completions",{
    method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${apiKey}`},
    body:JSON.stringify({model:process.env.OPENAI_MODEL??"gpt-4o-mini",messages,temperature:0.4}),
    cache:"no-store"
  });
  const result=await upstream.json().catch(()=>({}));
  if(!upstream.ok)return NextResponse.json({error:"پاسخ‌گویی موقتاً ممکن نیست. تنظیمات یا سهمیه API را بررسی کن."},{status:502});
  const answer=result?.choices?.[0]?.message?.content;
  if(typeof answer!=="string")return NextResponse.json({error:"پاسخ معتبری دریافت نشد."},{status:502});
  return NextResponse.json({answer});
}