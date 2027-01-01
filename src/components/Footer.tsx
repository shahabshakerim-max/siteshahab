"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpLeft,Building2,Globe2,Mail,MessageCircle,Send,Share2,ShieldCheck} from "lucide-react";

export default function Footer(){
 const en=(usePathname()??"/").startsWith("/en");
 const siteUrl="https://siteshahab.vercel.app";
 const shareText=en?"Fardachi — Practical AI for hospitality and tourism":"فرداچی؛ آموزش و اجرای هوش مصنوعی در هتلداری و گردشگری";
 const encodedUrl=encodeURIComponent(siteUrl);
 const encodedText=encodeURIComponent(shareText+" "+siteUrl);
 const groups=en?[
  {title:"Explore",links:[["Hotel AI applications","/en/industry"],["Articles & research","/en/knowledge"],["News & insights","/en/news"],["Projects","/en/projects"],["Courses","/en/courses"]]},
  {title:"Tools & information",links:[["Hotel software","/en/software"],["Plugins & integrations","/en/software#integrations"],["About Fardachi","/en/about"],["Contact","/en/contact"],["Account sign in","/en/login"]]}
 ]:[
  {title:"دسترسی سریع",links:[["کاربردهای هوش مصنوعی در صنعت","/industry"],["مقاله‌ها و پژوهش‌ها","/knowledge"],["اخبار و تحلیل‌ها","/news"],["پروژه‌های اجرایی","/projects"],["دوره‌های آموزشی","/courses"]]},
  {title:"ابزارها و اطلاعات",links:[["نرم‌افزارهای هتلداری","/software"],["پلاگین‌ها و اتصال‌ها","/plugins"],["درباره فرداچی","/about"],["تماس و همکاری","/contact"],["ورود به حساب کاربری","/login"]]}
 ];
 return <footer className="footer">
  <div className="container footer-inner">
   <div className="footer-brand-column">
    <Link href={en?"/en":"/"} className="brand"><span className="brand-mark">ف</span><span>فرداچی</span></Link>
    <p>{en?"Evidence-led learning and practical AI implementation for hotels, hospitality and tourism.":"مرجع فارسی آموزش علمی و اجرای کاربردی هوش مصنوعی در هتل، مهمان‌نوازی و گردشگری؛ از شناخت مسئله تا پیاده‌سازی و ارزیابی."}</p>
    <div className="footer-address"><Globe2 size={17}/><span><b>{en?"Website":"نشانی اینترنتی"}</b><a href={siteUrl}>siteshahab.vercel.app</a></span></div>
   </div>
   {groups.map(group=><div className="footer-column" key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div>)}
   <div className="footer-column footer-contact-column">
    <h2>{en?"Contact & partnerships":"تماس و همکاری"}</h2>
    <Link href={en?"/en/contact":"/contact"}><Mail size={16}/>{en?"Contact & partnerships":"تماس و همکاری"}</Link>
    <p className="footer-note">{en?"No public walk-in office address is listed. Please use the contact and partnerships form.":"نشانی دفتر مراجعه حضوری اعلام نشده است؛ برای تماس و همکاری از فرم یکپارچه استفاده کنید."}</p>
    <h3><Share2 size={15}/>{en?"Share Fardachi":"فرداچی را به اشتراک بگذارید"}</h3>
    <div className="footer-social-links">
     <a href={"https://wa.me/?text="+encodedText} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><MessageCircle size={17}/><span>WhatsApp</span></a>
     <a href={"https://t.me/share/url?url="+encodedUrl+"&text="+encodeURIComponent(shareText)} target="_blank" rel="noopener noreferrer" aria-label="Share on Telegram"><Send size={17}/><span>Telegram</span></a>
     <a href={"https://www.linkedin.com/sharing/share-offsite/?url="+encodedUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Building2 size={17}/><span>LinkedIn</span></a>
    </div>
   </div>
   <div className="footer-bottom"><span>© {new Date().getFullYear()} Fardachi · {en?"All rights reserved.":"تمام حقوق مادی و معنوی محفوظ است."}</span><Link href={en?"/en/about":"/about"}><ShieldCheck size={14}/>{en?"Editorial standards & transparency":"اصول انتشار و شفافیت محتوایی"}</Link><a href="#site-main"><ArrowUpLeft size={14}/>{en?"Back to top":"بازگشت به بالای صفحه"}</a></div>
  </div>
 </footer>;
}
