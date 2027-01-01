import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {ArrowLeft,BookOpen,BrainCircuit,GraduationCap,Newspaper,Blocks,Building2,ChartNoAxesCombined,ShieldCheck,Wrench,Workflow} from "lucide-react";
import IndustryHeroSlider from "@/components/IndustryHeroSlider";
import IndustryLogoMarquee from "@/components/IndustryLogoMarquee";
import {industryArticles,newsItems,sectorGuides} from "@/lib/industry-data";
import {articleMedia} from "@/lib/editorial-media";

export const metadata:Metadata={
 title:"فرداچی | مرکز یادگیری هوش مصنوعی در هتلداری و گردشگری",
 description:"آموزش، پژوهش، خبر و ابزارهای هوش مصنوعی برای هتل‌ها، رستوران‌ها و کسب‌وکارهای گردشگری؛ از شناخت مسئله تا اجرای عملی.",
 alternates:{canonical:"/"},
 openGraph:{url:"/",title:"فرداچی | هوش مصنوعی در هتلداری و گردشگری"}
};

const learningLinks=[
 {title:"آموزش‌های گام‌به‌گام",description:"از مبانی تا اجرای ابزارهای AI در کار روزمره هتل.",href:"/courses",icon:GraduationCap},
 {title:"مقاله‌ها و پژوهش‌ها",description:"مطالعات دانشگاهی، تحلیل‌ها و شواهد قابل بررسی.",href:"/knowledge",icon:BookOpen},
 {title:"اخبار و تحولات",description:"خبرهای فناوری و هوش مصنوعی مرتبط با صنعت سفر.",href:"/news",icon:Newspaper},
 {title:"پروژه‌های عملی",description:"نمونه‌ها و نقشه‌های اجرایی با مراحل روشن.",href:"/projects",icon:Workflow}
];
const toolLinks=[
 {title:"نرم‌افزارهای هتلداری",description:"PMS، مدیریت درآمد، CRM و ارتباط با مهمان.",href:"/software",icon:Blocks},
 {title:"پلاگین‌ها و اتصال‌ها",description:"روش اتصال ابزارها و سرویس‌ها به فرایندهای هتل.",href:"/software#plugins",icon:Wrench},
 {title:"ماشین‌حساب‌های مدیریتی",description:"محاسبات کاربردی برای شاخص‌های عملیاتی و درآمدی.",href:"/calculations",icon:ChartNoAxesCombined},
 {title:"دستیار هوشمند",description:"پرسش درباره مفاهیم و طراحی راهکارهای هتلداری.",href:"/assistant",icon:BrainCircuit}
];

export default function Home(){
 return <div className="developer-home">
  <IndustryHeroSlider/>
  <section className="container developer-discover" aria-labelledby="discover-title">
   <div className="developer-section-heading"><div><span className="eyebrow">شروع از اینجا</span><h2 id="discover-title">چه چیزی می‌خواهید یاد بگیرید؟</h2><p>محتوای فرداچی بر اساس نیاز شما مرتب شده است؛ آموزش ببینید، شواهد را بررسی کنید و راهکار را در صنعت اجرا کنید.</p></div><Link href="/search" className="developer-text-link">جست‌وجوی همه محتواها <ArrowLeft size={17}/></Link></div>
   <div className="developer-learning-grid">{learningLinks.map((item,index)=>{const Icon=item.icon;return <Link href={item.href} className="developer-learning-item" key={item.href}><span className="developer-index">۰{index+1}</span><span className="developer-icon"><Icon size={22}/></span><span className="developer-learning-copy"><b>{item.title}</b><small>{item.description}</small></span><ArrowLeft className="developer-item-arrow" size={17}/></Link>})}</div>
  </section>
  <section className="developer-topic-band" aria-labelledby="topics-title"><div className="container"><div className="developer-section-heading"><div><span className="eyebrow">Browse by topic · موضوعات تخصصی</span><h2 id="topics-title">هوش مصنوعی در کدام بخش هتل کاربرد دارد؟</h2><p>موضوعات را بر اساس ساختار حرفه‌ای هتلداری انتخاب کنید؛ هر بخش به مسئله‌ها، فناوری‌ها و روش‌های اجرایی خودش می‌رسد.</p></div><Link href="/hotel-management" className="developer-text-link">نقشه جامع مدیریت هتل <ArrowLeft size={17}/></Link></div><div className="developer-topic-grid">{sectorGuides.map((sector,index)=><Link href={"/industry/"+sector.slug} key={sector.slug} className="developer-topic-item"><span className="developer-topic-number">{String(index+1).padStart(2,"0")}</span><span><b>{sector.title}</b><small>{sector.problem}</small></span><ArrowLeft size={16}/></Link>)}</div></div></section>
  <IndustryLogoMarquee/>
  <section className="container developer-section"><div className="developer-section-heading"><div><span className="eyebrow">Tutorials & Research · آموزش و پژوهش</span><h2>از دانش علمی تا راهکار قابل اجرا</h2><p>محتواها با سطح شواهد مشخص ارائه می‌شوند؛ پژوهش دانشگاهی، اجرای مستند یا راهنمای پیشنهادی با هم اشتباه گرفته نمی‌شوند.</p></div><Link href="/knowledge" className="developer-text-link">مشاهده کتابخانه دانش <ArrowLeft size={17}/></Link></div><div className="developer-article-grid">{industryArticles.slice(0,3).map((article)=><article className="developer-article" key={article.slug}><Link href={"/knowledge/"+article.slug} className="developer-article-link"><div className="developer-article-image"><Image src={articleMedia[article.slug]?.src??"/fardachi-hotel-hero.webp"} alt={articleMedia[article.slug]?.alt??article.title} fill sizes="(max-width: 760px) 100vw, 33vw" loading="lazy"/></div><div className="developer-article-body"><div className="developer-meta"><span>{article.kind}</span><span>{article.status}</span></div><h3>{article.title}</h3><p>{article.summary}</p><div className="developer-article-footer"><small>{article.reading} مطالعه · {article.sector}</small><span>مطالعه مطلب <ArrowLeft size={14}/></span></div></div></Link></article>)}</div></section>
  <section className="developer-news-band"><div className="container"><div className="developer-section-heading"><div><span className="eyebrow">News · تازه‌های صنعت</span><h2>خبرهای هوش مصنوعی در هتلداری و گردشگری</h2><p>تحولات تازه را با منبع اصلی، تاریخ انتشار و توضیح ارتباط آن با صنعت دنبال کنید.</p></div><Link href="/news" className="developer-text-link">همه خبرها <ArrowLeft size={17}/></Link></div><div className="developer-news-list">{newsItems.slice(0,4).map((news,index)=><article className="developer-news-row" key={news.url}><span className="developer-news-index">{String(index+1).padStart(2,"0")}</span><div><div className="developer-meta"><span>{news.source}</span><span>{news.date}</span></div><h3>{news.title}</h3><p>{news.note}</p></div><a href={news.url} target="_blank" rel="noreferrer" aria-label={"منبع اصلی: "+news.title}><ArrowLeft size={18}/></a></article>)}</div></div></section>
  <section className="container developer-section"><div className="developer-section-heading"><div><span className="eyebrow">Platforms & Tools · ابزارها و فناوری‌ها</span><h2>ابزار مناسب را پیدا کنید و روش استفاده را یاد بگیرید</h2><p>فناوری‌ها بر اساس کاربردشان در هتل و گردشگری معرفی می‌شوند؛ همراه با پیش‌نیاز، محدودیت، ملاحظات امنیتی و مسیر اجرا.</p></div><Link href="/software" className="developer-text-link">کتابخانه کامل ابزارها <ArrowLeft size={17}/></Link></div><div className="developer-tools-grid">{toolLinks.map(item=>{const Icon=item.icon;return <Link href={item.href} className="developer-tool-item" key={item.href}><span className="developer-tool-icon"><Icon size={22}/></span><b>{item.title}</b><p>{item.description}</p><span className="developer-tool-cta">مشاهده و یادگیری <ArrowLeft size={14}/></span></Link>})}</div></section>
  <section className="developer-evidence"><div className="container developer-evidence-inner"><div><span className="eyebrow">روش‌شناسی فرداچی</span><h2>هر ادعا باید پشتوانه و سطح شواهد داشته باشد.</h2><p>پژوهش، پایلوت، اجرای تجاری و پیشنهاد اجرایی برچسب جداگانه دارند. قبل از پیشنهاد فناوری، مسئله، داده، امنیت و شاخص نتیجه را بررسی می‌کنیم.</p><Link href="/knowledge" className="developer-evidence-link">معیارهای ارزیابی محتوا <ArrowLeft size={16}/></Link></div><div className="developer-evidence-points"><div><BookOpen/><span><b>مبنای علمی و فنی</b><small>منابع دانشگاهی و مستندات رسمی</small></span></div><div><Building2/><span><b>ارتباط با عملیات هتل</b><small>مثال و فرایند متناسب با هر واحد</small></span></div><div><ShieldCheck/><span><b>امنیت و نظارت انسانی</b><small>ریسک، حریم خصوصی و کنترل اجرا</small></span></div></div></div></section>
  <section className="container developer-final-cta"><div><span className="eyebrow">Learn · Apply · Improve</span><h2>از اولین قدم تا اجرای یک پروژه واقعی</h2><p>مسیر یادگیری خود را انتخاب کنید و هوش مصنوعی را با شناخت درست مسئله وارد فرایندهای هتلداری و گردشگری کنید.</p></div><Link href="/projects" className="button button-dark">شروع با پروژه‌ها <ArrowLeft size={17}/></Link></section>
 </div>
}