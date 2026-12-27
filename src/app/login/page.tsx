import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { signIn, signUp } from "@/app/auth/actions";
export const metadata: Metadata = { title: "ورود و ثبت‌نام" };
type Props={searchParams:Promise<{error?:string;message?:string}>};
export default async function LoginPage({searchParams}:Props){
 const {error,message}=await searchParams;
 const errors:Record<string,string>={missing:"ایمیل و رمز عبور را وارد کن.",setup:"اتصال Supabase هنوز تنظیم نشده است.",credentials:"ایمیل یا رمز عبور صحیح نیست.",invalid:"ایمیل معتبر و رمز عبور حداقل ۸ کاراکتری وارد کن.",signup:"ثبت‌نام انجام نشد؛ ممکن است این ایمیل قبلاً ثبت شده باشد.",callback:"تأیید ورود انجام نشد. دوباره تلاش کن."};
 return <section className="auth-section container"><div className="auth-card"><div className="auth-icon"><LockKeyhole size={25}/></div><span className="eyebrow">خوش آمدی</span><h1>ورود به آینده‌نگار</h1><p>برای ادامه مسیر یادگیری، وارد حساب کاربری شو یا حساب جدید بساز.</p>
 {error&&<p role="alert" className="form-message">{errors[error]??"خطایی رخ داد."}</p>}
 {message==="confirm"&&<p role="status" className="form-message">حساب ساخته شد. لینک تأیید را از ایمیل خود باز کن.</p>}
 <form action={signIn} className="auth-form"><label htmlFor="email">ایمیل</label><input id="email" name="email" type="email" placeholder="name@example.com" autoComplete="email" required/><label htmlFor="password">رمز عبور</label><input id="password" name="password" type="password" placeholder="حداقل ۸ کاراکتر" minLength={8} autoComplete="current-password" required/><button className="button button-dark" type="submit">ورود به حساب <ArrowLeft size={18}/></button></form>
 <div className="auth-divider">یا حساب جدید بساز</div><form action={signUp} className="auth-form"><label htmlFor="new-email">ایمیل برای ثبت‌نام</label><input id="new-email" name="email" type="email" placeholder="name@example.com" autoComplete="email" required/><label htmlFor="new-password">رمز عبور جدید</label><input id="new-password" name="password" type="password" placeholder="حداقل ۸ کاراکتر" minLength={8} autoComplete="new-password" required/><button className="button button-outline" type="submit">ساخت حساب کاربری</button></form>
 <small className="auth-note">با ثبت‌نام، ممکن است برای فعال‌سازی حساب به تأیید ایمیل نیاز داشته باشی.</small><Link href="/courses" className="text-link">مشاهده دوره‌ها</Link></div></section>;
}