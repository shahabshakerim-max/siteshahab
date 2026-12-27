import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { courses } from "@/lib/data";

export const metadata: Metadata = {
  title: "مسیرها و دوره‌های آموزش هوش مصنوعی",
  description: "۱۳ مسیر یادگیری هوش مصنوعی به زبان فارسی؛ از مبانی و مهندسی پرامپت تا یادگیری ماشین، مدل‌های زبانی و عامل‌های هوشمند، همراه با تمرین و منابع رسمی.",
  alternates: { canonical: "/courses" },
  openGraph: { title: "دوره‌های آموزش هوش مصنوعی | فرداچی", description: "مسیر یادگیری مناسب خودت را از میان دوره‌های هوش مصنوعی انتخاب کن.", url: "/courses", type: "website" }
};

export default function CoursesPage() {
  const listJsonLd = {"@context":"https://schema.org","@type":"ItemList","name":"مسیرهای آموزش هوش مصنوعی فرداچی","numberOfItems":courses.length,"itemListElement":courses.map((course,index)=>({"@type":"ListItem","position":index+1,"url":`https://siteshahab.vercel.app/courses/${course.slug}`,"name":course.title}))};
  return <section className="section container page-section">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(listJsonLd).replace(/</g,"\\u003c")}}/>
    <div className="page-intro"><span className="eyebrow">کتابخانه یادگیری</span><h1>دوره‌ای برای <span>قدم بعدی تو.</span></h1><p>از آشنایی با مفاهیم پایه تا مهارت‌های تخصصی؛ هر مسیر با سرفصل روشن، تمرین، خودسنجی و منابع معتبر طراحی شده است.</p></div>
    <div className="course-grid all-courses">{courses.map((course,i)=><Link href={`/courses/${course.slug}`} className="course-card" key={course.slug}><div className={`course-art ${course.color}`}><span className="course-symbol">{course.icon}</span><span className="course-number">۰{i+1}</span><span className="art-ring"/></div><div className="course-content"><div className="course-meta"><span>{course.level}</span><span>{course.duration}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-bottom"><span>{course.lessons} درس پیشنهادی</span><span className="round-arrow"><ArrowLeft size={17}/></span></div></div></Link>)}</div>
  </section>;
}
