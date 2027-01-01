import Link from "next/link";
import Image from "next/image";
import {articleMedia} from "@/lib/editorial-media";
import type {Metadata} from "next";
import {industryArticles} from "@/lib/industry-data";
import {sortByPublicationDate} from "@/lib/archive-order";
import {BookOpen,ArrowLeft,GraduationCap} from "lucide-react";
import ArchiveList from "@/components/ArchiveList";import ShareBar from "@/components/ShareBar";import LearningFlow from "@/components/LearningFlow";

function getArchiveYear(date:string){const normalized=date.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString());const match=normalized.match(/(?:13|14|20)\d{2}/);return match?match[0].replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[Number(d)]):"نامشخص";}
function getArchiveMonth(date:string){const months=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند","ژانویه","فوریه","مارس","آوریل","مه","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"];return months.find(m=>date.includes(m))??"نامشخص";}
export const metadata:Metadata={title:"مقاله‌ها و پژوهش‌های هوش مصنوعی در گردشگری",description:"شرح فارسی روان و کاربردی پژوهش‌های دانشگاهی، تجربه‌های اجرایی و راهنماهای پیاده‌سازی هوش مصنوعی در هتلداری و گردشگری.",alternates:{canonical:"/knowledge"}};
export default function KnowledgePage(){const orderedArticles=sortByPublicationDate(industryArticles);return <section className="container section page-section"><ShareBar title="مقاله‌ها و پژوهش‌های هوش مصنوعی در گردشگری"/>
  <div className="page-intro"><span className="eyebrow">کتابخانه دانش و اجرا</span><h1>دانش تخصصی، با <span>زبان ساده.</span></h1><p>پژوهش‌ها و تجربه‌های صنعت را بر اساس تاریخ انتشار، از جدیدترین به قدیمی‌ترین مرتب می‌کنیم و طوری توضیح می‌دهیم که اگر هیچ پیش‌زمینه‌ای از هتلداری یا هوش مصنوعی ندارید، بتوانید موضوع را بفهمید و کاربردش را تشخیص دهید.</p></div>
  <div className="knowledge-promise"><BookOpen/><div><b>روش خواندن مقاله‌های فرداچی</b><p>هر مقاله با توضیح از صفر، مثال از محیط هتل یا سفر، معنی اصطلاحات، نکته‌های منبع اصلی، مزایا و محدودیت‌ها و راهنمای عملی همراه است. پژوهش دانشگاهی را با اجرای واقعی یا پیشنهاد خودمان یکی نمی‌گیریم.</p></div><Link href="/search">جست‌وجوی موضوع <ArrowLeft size={15}/></Link></div>
  <LearningFlow title="مقاله را چطور بخوانید تا چیزی یاد بگیرید؟" description="در هر مقاله میان یافته علمی، ادعای تجاری و پیشنهاد اجرایی تفاوت می‌گذاریم." items={[{title:"موضوع را ساده بفهم",detail:"با توضیح پایه و مثال هتلداری شروع کنید؛ اصطلاحات تخصصی همان‌جا تعریف می‌شوند."},{title:"منبع را بشناس",detail:"ببینید نویسنده چه کسی است، چه روشی داشته و داده از کجا آمده است."},{title:"محدودیت را بررسی کن",detail:"نتیجه یک مطالعه را به همه هتل‌ها تعمیم ندهید؛ نمونه، کشور و شرایط را در نظر بگیرید."},{title:"به کار تبدیل کن",detail:"در پایان یک اقدام کوچک، شاخص سنجش و ریسک‌های اجرایی را مشخص کنید."}]}/>
  <div className="filter-note">برچسب «اجراشده و مستند» به نمونه‌ای اشاره دارد که در گزارش منبع، اجرا شده است. «پژوهش/پایلوت» لزوماً به معنی استقرار تجاری نیست. «راهنمای پیشنهادی» طرح اجرایی فرداچی است، نه تجربه اجراشده.</div>
  <ArchiveList className="article-grid" entries={orderedArticles.map(a=>({year:getArchiveYear(a.date),month:getArchiveMonth(a.date),category:a.kind}))}>
    {orderedArticles.map(a=><Link className="article-card article-card-visual" href={"/knowledge/"+a.slug} key={a.slug}>
      <div className="article-list-image"><Image src={articleMedia[a.slug]?.src??"/fardachi-hotel-hero.webp"} alt={articleMedia[a.slug]?.alt??"هتل و گردشگری"} fill sizes="(max-width: 700px) 100vw, 33vw"/></div>
      <div className="article-card-content"><div className="article-meta"><span>{a.kind}</span><span>{a.status}</span><span>{a.date}</span></div><h3>{a.title}</h3><p>{a.summary}</p><div className="article-bottom"><small>{a.sector} · {a.reading}</small><b>خواندن توضیح فارسی <span>←</span></b></div></div>
    </Link>)}
  </ArchiveList>
  <div className="knowledge-bottom"><GraduationCap/><div><b>می‌خواهید قدم بعدی را عملی یاد بگیرید؟</b><p>بعد از مطالعه، سراغ راهنماهای حوزه و پروژه‌های مرحله‌به‌مرحله بروید.</p></div><Link href="/projects">پروژه‌ها <ArrowLeft size={15}/></Link></div>
</section>}
