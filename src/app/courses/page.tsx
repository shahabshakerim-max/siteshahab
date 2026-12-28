import type { Metadata } from "next";
import { courses } from "@/lib/data";
import CourseCatalog from "@/components/CourseCatalog";import ShareBar from "@/components/ShareBar";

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
    <ShareBar title="دوره‌های آموزشی هوش مصنوعی در هتلداری"/><div className="page-intro"><span className="eyebrow">کتابخانه یادگیری</span><h1>دوره‌ای برای <span>قدم بعدی تو.</span></h1><p>از آشنایی با مفاهیم پایه تا مهارت‌های تخصصی؛ هر مسیر با سرفصل روشن، تمرین، خودسنجی و منابع معتبر طراحی شده است.</p></div>
    <CourseCatalog courses={courses}/>
  </section>;
}
