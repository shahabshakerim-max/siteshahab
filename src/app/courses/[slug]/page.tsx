import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock3, ExternalLink } from "lucide-react";
import { courses } from "@/lib/data";
import { enrollInCourse } from "@/app/auth/actions";
import CourseLearningKit from "@/components/CourseLearningKit";

type Props = { params: Promise<{slug:string}> };
const siteUrl = "https://siteshahab.vercel.app";
export function generateStaticParams() { return courses.map(c=>({slug:c.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const c=courses.find(x=>x.slug===slug);
  if(!c) return {title:"دوره پیدا نشد", robots:{index:false,follow:false}};
  return {
    title:`${c.title}؛ آموزش پروژه‌محور`,
    description:`${c.description} شامل ${c.syllabus.length} سرفصل، تمرین عملی، خودسنجی و منابع رسمی برای یادگیری ${c.title}.`,
    keywords:[c.title,c.category,"آموزش هوش مصنوعی","دوره رایگان هوش مصنوعی","فرداچی"],
    alternates:{canonical:`/courses/${c.slug}`},
    openGraph:{title:`${c.title} | فرداچی`,description:c.description,url:`${siteUrl}/courses/${c.slug}`,siteName:"فرداچی",locale:"fa_IR",type:"article"}
  };
}
export default async function CoursePage({params}:Props){
  const {slug}=await params;
  const course=courses.find(x=>x.slug===slug);
  if(!course)notFound();
  const courseJsonLd = {
    "@context":"https://schema.org",
    "@type":"Course",
    name:course.title,
    description:course.description,
    inLanguage:"fa",
    provider:{"@type":"Organization",name:"فرداچی",sameAs:siteUrl},
    educationalLevel:course.level,
    teaches:course.syllabus
  };
  return <section className="section container page-section">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(courseJsonLd).replace(/</g,"\\u003c")}}/>
    <Link href="/courses" className="back-link"><ArrowRight size={17}/> بازگشت به دوره‌ها</Link>
    <div className="detail-layout">
      <div>
        <div className={`detail-art ${course.color}`}><span>{course.icon}</span><small>LEARN • PRACTICE • BUILD</small></div>
        <div className="detail-copy">
          <span className="eyebrow">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p>
          <div className="detail-facts"><span><BookOpen size={17}/>{course.syllabus.length} سرفصل</span><span><Clock3 size={17}/>{course.duration}</span><span>{course.level}</span></div>
          <h2>سرفصل‌های مسیر یادگیری</h2>
          <ol className="syllabus-list">{course.syllabus.map((item,i)=><li key={item}><span>{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ol>
          <form action={enrollInCourse}><input type="hidden" name="slug" value={course.slug}/><button type="submit" className="button button-dark">ثبت‌نام در مسیر <ArrowRight size={18}/></button></form>
        </div>
      </div>
      <aside className="lesson-panel">
        <h3>منابع اصلی و مطالعه بیشتر</h3>
        <p>برای جزئیات فنی، قابلیت‌ها و تغییرات محصول، مرجع نهایی مستندات رسمی سازنده است.</p>
        {course.resources.map((resource)=><a className="lesson-row resource-row" href={resource.url} target="_blank" rel="noopener noreferrer" key={resource.url}><span><ExternalLink size={16}/></span><div><b>{resource.label}</b><small>{resource.publisher}</small></div><ArrowRight size={16}/></a>)}
        <p className="lesson-note">بازبینی پیوندها: {course.updatedAt} · محتوای این مسیر تألیفی و آموزشی است؛ منابع بیرونی برای مطالعه تکمیلی پیوند شده‌اند.</p>
      </aside>
    </div>
    <CourseLearningKit slug={course.slug} title={course.title} syllabus={course.syllabus}/>
  </section>;
}
