import type { Metadata } from "next";
import AdminInbox from "@/components/AdminInbox";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "مدیریت پرسش‌های ارجاع‌شده", robots: { index: false, follow: false } };
export default function AdminInquiriesPage() {
  return <section className="container section page-section"><div className="page-intro"><span className="eyebrow">مدیریت پشتیبانی</span><h1>پرسش‌های <span>ارجاع‌شده</span></h1><p>پس از ورود با کلید محرمانه مدیر، پرسش را بررسی کنید و پاسخ نهایی را برای بازدیدکننده ایمیل کنید.</p></div><AdminInbox /></section>;
}
