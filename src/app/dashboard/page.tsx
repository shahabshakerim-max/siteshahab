import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, BookOpen, Clock3, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
export const metadata: Metadata = { title: "پنل کاربری" };
export default async function DashboardPage(){
 let supabase;
 try{supabase=await createClient();}catch{redirect("/login?error=setup");}
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const {count}=await supabase.from("enrollments").select("*",{count:"exact",head:true}).eq("user_id",user.id);
 const {count:completed}=await supabase.from("lesson_progress").select("*",{count:"exact",head:true}).eq("user_id",user.id);
 return <section className="section container page-section"><div className="dashboard-welcome"><div><span className="eyebrow">فضای یادگیری تو</span><h1>به مسیرت ادامه بده.</h1><p>خوش آمدی، {user.email}</p></div><div className="welcome-icon"><Sparkles size={34}/></div></div>
 <div className="dashboard-stats"><div><BookOpen/><strong>{count??0}</strong><span>دوره ثبت‌نام‌شده</span></div><div><Clock3/><strong>{completed??0}</strong><span>درس تکمیل‌شده</span></div><div><Sparkles/><strong>{count? "در حال یادگیری":"۰٪"}</strong><span>وضعیت مسیر</span></div></div>
 <div className="empty-state"><div className="empty-icon"><BookOpen size={28}/></div><h2>{count?"یادگیری‌ات را ادامه بده":"هنوز دوره‌ای شروع نکرده‌ای"}</h2><p>یک موضوع جذاب انتخاب کن و اولین مسیر یادگیری‌ات را بساز.</p><Link href="/courses" className="button button-dark">کشف دوره‌ها <ArrowLeft size={18}/></Link></div>
 <form action={signOut} className="signout-form"><button type="submit" className="button button-outline">خروج از حساب</button></form></section>;
}