import type { Metadata } from "next";
import Link from "next/link";import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock3, ExternalLink } from "lucide-react";
import { courses } from "@/lib/data";
import { enrollInCourse, markLessonComplete } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";
import CourseLearningKit from "@/components/CourseLearningKit";import {courseLessons} from "@/lib/course-lessons";import {courseMedia} from "@/lib/editorial-media";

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
  return <section className="section container page-section">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(courseJsonLd).replace(/</g,"\\u003c")}}/>
    <Link href="/courses" className="back-link"><ArrowRight size={17}/> بازگشت به دوره‌ها</Link>
    <div className="detail-layout">
      <div>
        <div className={`detail-art detail-art-photo ${course.color}`}><Image src={courseCover.src} alt={courseCover.alt} fill priority sizes="(max-width: 800px) 100vw, 700px"/><span>{course.icon}</span><small>LEARN • PRACTICE • BUILD</small></div>
        <div className="detail-copy">
          <span className="eyebrow">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p>
          <div className="detail-facts"><span><BookOpen size={17}/>{course.syllabus.length} سرفصل</span><span><Clock3 size={17}/>{course.duration}</span><span>{course.level}</span></div>
          <h2>سرفصل‌های مسیر یادگیری</h2>
          <ol className="syllabus-list">{course.syllabus.map((item,i)=><li key={item}><span>{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ol><section className="course-deep-lessons"><span className="eyebrow">آموزش تفصیلی همراه با مثال هتلداری و گردشگری</span><h2>درس‌ها را با مثال واقعی یاد بگیرید</h2><p className="course-deep-intro">فهرست بالا نقشه راه را نشان می‌دهد. در این قسمت، مفاهیم اصلی را باز می‌کنیم، کاربردشان را در هتل و گردشگری می‌بینیم و برای هر درس یک تمرین انجام می‌دهیم. لازم نیست همه مطالب را از قبل بدانید.</p>{courseLessonsForPage.map((lesson,i)=><article className="course-deep-lesson" key={lesson.title}><div className="course-lesson-heading"><span>درس {String(i+1).padStart(2,"0")}</span><h3>{lesson.title}</h3></div><p>{lesson.explanation}</p><div className="course-hotel-example"><b>مثال در هتل و گردشگری</b><p>{lesson.hotelExample}</p></div><div className="course-exercise"><b>تمرین این درس</b><p>{lesson.exercise}</p></div>{lessonIds[i]&&(completedLessonIds.includes(lessonIds[i])?<p className="lesson-progress-done">✓ این درس در صفحه شخصی شما تکمیل شده است.</p>:signedIn?<form action={markLessonComplete} className="lesson-progress-form"><input type="hidden" name="slug" value={slug}/><input type="hidden" name="lesson_id" value={lessonIds[i]}/><button type="submit" className="button button-outline">این درس را تکمیل کردم</button></form>:<Link href="/login" className="lesson-progress-link">برای ثبت پیشرفت وارد حساب کاربری شوید</Link>)}</article>)}</section>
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
