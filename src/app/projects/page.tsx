import Link from "next/link";
import Image from "next/image";
import {projectMedia} from "@/lib/editorial-media";
import type {Metadata} from "next";
import {ArrowLeft,Clock,Coins,CheckCircle2} from "lucide-react";
import {projectGuides} from "@/lib/project-guides";
import ArchiveList from "@/components/ArchiveList";import ShareBar from "@/components/ShareBar";import LearningFlow from "@/components/LearningFlow";

export const metadata:Metadata={title:"پروژه‌های اجرایی هوش مصنوعی در هتل و گردشگری",description:"راهنمای ساده و مرحله‌به‌مرحله پروژه‌های هوش مصنوعی برای پذیرش، خانه‌داری، درآمد، رستوران و گردشگری.",alternates:{canonical:"/projects"}};
export default function ProjectsPage(){return <section className="container section page-section">
  <ShareBar title="پروژه‌های اجرایی هوش مصنوعی در هتل"/><div className="page-intro"><span className="eyebrow">کارگاه اجرای پروژه</span><h1>از مسئله هتل تا <span>راه‌حل قابل اجرا</span></h1><p>این پروژه‌ها برای مدیر و کارکنان هتل نوشته شده‌اند؛ لازم نیست برنامه‌نویس باشید. هر صفحه می‌گوید از کجا شروع کنید، چه اطلاعاتی جمع کنید، چه کسی مسئول است و نتیجه را چطور بسنجید.</p></div>
  <LearningFlow title="قبل از انتخاب پروژه، این مسیر را طی کنید" description="این پنج مرحله کمک می‌کند پروژه‌ای انتخاب کنید که مسئله واقعی را حل کند و هزینه و ریسک آن قابل‌کنترل باشد." items={[{title:"مسئله را انتخاب کن",detail:"یک مشکل پرتکرار و اثرگذار در پذیرش، خانه‌داری، درآمد، رستوران یا بازاریابی مشخص کنید."},{title:"وضعیت فعلی را بسنج",detail:"زمان انجام کار، خطا، هزینه یا رضایت فعلی را ثبت کنید تا خط مبنا داشته باشید."},{title:"داده و ابزار را بررسی کن",detail:"ببینید چه اطلاعاتی دارید و آیا با ابزار ساده یا نرم‌افزار فعلی می‌توان نمونه ساخت."},{title:"پایلوت محدود اجرا کن",detail:"ابتدا در یک واحد، یک شیفت یا یک نوع درخواست آزمایش کنید؛ انسان بر خروجی نظارت کند."},{title:"تصمیم مبتنی بر نتیجه",detail:"اگر شاخص‌ها بهتر شد و ریسک کنترل شد توسعه دهید؛ در غیر این صورت اصلاح یا متوقف کنید."}]}/>
  <ArchiveList className="project-guide-grid" showDateFilters={false} entries={projectGuides.map(p=>({year:"نامشخص",month:"نامشخص",category:p.category}))}>
    {projectGuides.map((p,i)=><article className="project-guide-card project-guide-card-visual" key={p.slug}>
      <div className="project-guide-image">{projectMedia[p.slug]&&<Image src={projectMedia[p.slug].src} alt={projectMedia[p.slug].alt} fill sizes="(max-width: 700px) 100vw, 33vw"/>}</div>
      <div className="project-guide-top"><span>پروژه {String(i+1).padStart(2,"0")}</span><small>{p.category}</small></div><h2>{p.title}</h2><p>{p.summary}</p>
      <div className="project-guide-facts"><span><Clock size={14}/>{p.duration}</span><span><Coins size={14}/>{p.cost}</span></div>
      <div className="project-guide-tags"><span>{p.level}</span><span>{p.status}</span></div>
      <Link href={"/projects/"+p.slug} className="project-guide-link">راهنمای کامل اجرا <ArrowLeft size={16}/></Link>
    </article>)}
  </ArchiveList>
  <div className="project-guide-note"><CheckCircle2 size={18}/><p>پیشنهاد مهم: پروژه را کوچک شروع کنید. اول با داده‌های غیرحساس و ابزارهایی که همین حالا دارید نمونه بسازید؛ بعد از دیدن نتیجه درباره خرید نرم‌افزار تصمیم بگیرید.</p></div>
  <Link href="/knowledge/hotel-ai-pilot-blueprint" className="button button-dark">نقشه راه ۹۰ روزه هتل <ArrowLeft size={16}/></Link>
</section>}
