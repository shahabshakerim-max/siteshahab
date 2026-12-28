import type { Metadata } from "next";
import Link from "next/link";import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Clock3, ExternalLink } from "lucide-react";
import { courses } from "@/lib/data";
import { enrollInCourse, markLessonComplete } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";
import ReadAloud from "@/components/ReadAloud";import LearningFlow from "@/components/LearningFlow";import CourseLearningKit from "@/components/CourseLearningKit";import CourseLessonsList from "@/components/CourseLessonsList";import {courseLessons} from "@/lib/course-lessons";import {courseMedia} from "@/lib/editorial-media";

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
  const courseLessonsForPage=courseLessons[slug]??[];
  let lessonIds:string[]=[];
  let completedLessonIds:string[]=[];
  let signedIn=false;
  try {
    const supabase=await createClient();
    const {data:{user}}=await supabase.auth.getUser();
    signedIn=Boolean(user);
    const {data:dbCourse}=await supabase.from("courses").select("id").eq("slug",slug).eq("published",true).maybeSingle();
    if(dbCourse){
      const {data:dbLessons}=await supabase.from("lessons").select("id,position").eq("course_id",dbCourse.id).eq("published",true).order("position");
      lessonIds=(dbLessons??[]).map((lesson)=>lesson.id);
      if(user&&lessonIds.length){
        const {data:progress}=await supabase.from("lesson_progress").select("lesson_id").eq("user_id",user.id).in("lesson_id",lessonIds);
        completedLessonIds=(progress??[]).map((item)=>item.lesson_id);
      }
    }
  } catch { /* Progress tracking becomes available after Supabase is configured and seeded. */ }
  const courseCover=courseMedia[slug]??{src:"/fardachi-hotel-hero.webp",alt:"آموزش هوش مصنوعی"};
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
  return <section id="course-reading-content" className="section container page-section">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(courseJsonLd).replace(/</g,"\\u003c")}}/>
    <Link href="/courses" className="back-link"><ArrowRight size={17}/> بازگشت به دوره‌ها</Link>
    <div className="detail-layout">
      <div>
        <div className={`detail-art detail-art-photo ${course.color}`}><Image src={courseCover.src} alt={courseCover.alt} fill priority sizes="(max-width: 800px) 100vw, 700px"/><span>{course.icon}</span><small>LEARN • PRACTICE • BUILD</small></div>
        <div className="detail-copy">
          <span className="eyebrow">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p>
          <div className="detail-facts"><span><BookOpen size={17}/>{course.syllabus.length} سرفصل · {courseLessonsForPage.length} درس تفصیلی</span><span><Clock3 size={17}/>{course.duration}</span><span>{course.level}</span></div><ReadAloud targetId="course-reading-content" />
          <h2>سرفصل‌های مسیر یادگیری</h2>
          <ol className="syllabus-list">{course.syllabus.map((item,i)=><li key={item}><span>{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ol><LearningFlow title="روش یادگیری این دوره" description="هر مبحث را با چهار حرکت جلو ببرید تا فقط خواننده نباشید و بتوانید مهارت را در کار واقعی به کار بگیرید." items={[{title:"مفهوم را بفهم",detail:"تعریف‌ها و منطق اصلی را با مثال ساده یاد بگیرید."},{title:"نمونه را بررسی کن",detail:"ببینید این مهارت در یک هتل یا کسب‌وکار گردشگری چه کاربردی دارد."},{title:"خودت انجام بده",detail:"تمرین درس را با داده ساختگی یا ناشناس انجام دهید."},{title:"نتیجه را ارزیابی کن",detail:"خروجی را از نظر دقت، زمان، هزینه و ریسک بررسی کنید."}]}/><section className="course-deep-lessons"><span className="eyebrow">آموزش تفصیلی همراه با مثال هتلداری و گردشگری</span><h2>درس‌ها را باز کنید و مرحله‌به‌مرحله یاد بگیرید</h2><p className="course-deep-intro">هر درس یک صفحه مستقل دارد و شامل توضیح مفهوم، مثال از هتل و گردشگری، تمرین و پیوند به مطالب مرتبط است. برای شروع روی عنوان هر درس بزنید.</p><CourseLessonsList slug={slug} lessons={courseLessonsForPage} lessonIds={lessonIds} completedLessonIds={completedLessonIds} signedIn={signedIn} markComplete={markLessonComplete}/></section>
          <section className="related-reading-links"><b>برای یادگیری عمیق‌تر</b><Link href="/industry">کاربردهای صنعت هتلداری و گردشگری <ArrowLeft size={14}/></Link><Link href="/glossary">واژه‌نامه تخصصی <ArrowLeft size={14}/></Link><Link href="/knowledge">مقاله‌ها و پژوهش‌ها <ArrowLeft size={14}/></Link><Link href="/projects">پروژه‌های قابل اجرا <ArrowLeft size={14}/></Link></section><form action={enrollInCourse}><input type="hidden" name="slug" value={course.slug}/><button type="submit" className="button button-dark">ثبت‌نام در مسیر <ArrowRight size={18}/></button></form>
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
