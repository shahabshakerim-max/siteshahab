import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, BookOpen, BrainCircuit, Sparkles, Users, ClipboardCheck, Code2, Route, ShieldCheck } from "lucide-react";
import { courses } from "@/lib/data";

const learningSteps = [
  {icon:BookOpen,title:"مفهوم را بفهم",text:"هر مسیر با واژگان، پیش‌نیازها و توضیح روشن شروع می‌شود."},
  {icon:ClipboardCheck,title:"دانسته‌ات را بسنج",text:"پرسش‌های کوتاه کمک می‌کنند برداشت نادرست را زود پیدا کنی."},
  {icon:Code2,title:"چیزی واقعی بساز",text:"هر مسیر به تمرین و پروژه‌ای قابل ارائه ختم می‌شود."},
  {icon:ShieldCheck,title:"نتیجه را ارزیابی کن",text:"کیفیت، منبع، امنیت و محدودیت خروجی را بررسی کن."}
];

export default function Home() {
  const featuredCourses = courses.slice(0,3);
  const homeJsonLd = {"@context":"https://schema.org","@type":"EducationalOrganization","name":"فرداچی","url":"https://siteshahab.vercel.app","description":"آموزش فارسی هوش مصنوعی با مسیرهای ساختاریافته، تمرین و پروژه."};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(homeJsonLd).replace(/</g,"\\u003c")}}/>
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> آینده یادگیری از اینجا شروع می‌شود</div>
        <h1>هوش مصنوعی را<br/><span>واقعی یاد بگیر.</span></h1>
        <p className="hero-lead">از اولین قدم تا ساختن پروژه‌های هوشمند؛ مسیرت را با آموزش‌های روشن، تمرین عملی و منابع معتبر جلو ببر.</p>
        <div className="hero-actions"><Link href="/courses" className="button button-dark">شروع یادگیری <ArrowLeft size={18}/></Link><a href="#paths" className="text-link">مسیرهای یادگیری <ArrowUpLeft size={17}/></a></div>
        <div className="hero-proof"><div className="avatar-stack"><i>م</i><i>ع</i><i>س</i></div><span>برای کنجکاوها، سازنده‌ها و حرفه‌ای‌ها</span></div>
      </div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><BrainCircuit size={78} strokeWidth={1.2}/><span>AI</span></div><div className="float-card float-top"><Sparkles size={17}/> یادگیری هوشمند</div><div className="float-card float-bottom"><span className="mini-dot"/> مسیر تو، قدم‌به‌قدم</div><div className="art-caption">EXPLORE WHAT&apos;S NEXT</div></div>
    </div><div className="container hero-bottom"><span>یادگیری با هدف</span><span>●</span><span>تمرین واقعی</span><span>●</span><span>رشد مداوم</span></div></section>
    <section className="stats-strip"><div className="container stats-grid"><div><strong>۱۳</strong><span>مسیر آموزشی</span></div><div><strong>∞</strong><span>کنجکاوی بی‌پایان</span></div><div><strong>۱۰۰٪</strong><span>یادگیری کاربردی</span></div><div><strong><Users size={25}/></strong><span>برای همه علاقه‌مندان</span></div></div></section>
    <section className="section container" id="paths"><div className="section-heading"><div><span className="eyebrow">نقشه راه تو</span><h2>از کجا شروع کنیم؟</h2><p>موضوع مورد علاقه‌ات را انتخاب کن و با ریتم خودت جلو برو.</p></div><Link href="/courses" className="text-link">مشاهده همه دوره‌ها <ArrowLeft size={17}/></Link></div>
      <div className="course-grid">{featuredCourses.map((course, i)=><Link href={`/courses/${course.slug}`} className="course-card" key={course.slug}><div className={`course-art ${course.color}`}><span className="course-symbol">{course.icon}</span><span className="course-number">۰{i+1}</span><span className="art-ring"/></div><div className="course-content"><div className="course-meta"><span>{course.category}</span><span>{course.duration}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-bottom"><span>{course.syllabus.length} سرفصل</span><span className="round-arrow"><ArrowLeft size={17}/></span></div></div></Link>)}</div>
    </section>
    <section className="learning-method"><div className="container"><div className="section-heading"><div><span className="eyebrow">روش یادگیری فرداچی</span><h2>از دانستن تا توانستن، چهار گام</h2><p>ترکیبی از آموزش ساختاریافته، تمرین هدایت‌شده و پروژه؛ نه فقط تماشای محتوا.</p></div><Route size={34}/></div><div className="method-grid">{learningSteps.map((step,index)=>{const Icon=step.icon;return <article className="method-card" key={step.title}><span className="method-number">۰{index+1}</span><Icon size={25}/><h3>{step.title}</h3><p>{step.text}</p></article>})}</div></div></section>
    <section className="feature-band" id="about"><div className="container feature-inner"><div><span className="eyebrow">روش آینده‌نگار</span><h2>فقط تماشا نکن؛<br/>یاد بگیر و بساز.</h2><p>هر مسیر، سرفصل روشن، منابع رسمی، خودسنجی و پروژه پایانی پیشنهادی دارد تا یادگیری به مهارت قابل استفاده تبدیل شود.</p><Link href="/courses" className="button button-light">دیدن دوره‌ها <ArrowLeft size={18}/></Link></div><div className="feature-list"><div><BookOpen/><span><b>مسیر روشن</b><small>هر درس، قدم بعدی را مشخص می‌کند.</small></span><strong>۰۱</strong></div><div><BrainCircuit/><span><b>مفهوم تا کاربرد</b><small>یادگیری عمیق با مثال‌های قابل لمس.</small></span><strong>۰۲</strong></div><div><Sparkles/><span><b>همراه با تغییرات</b><small>اتکا به مستندات رسمی و بازبینی منابع.</small></span><strong>۰۳</strong></div></div></div></section>
    <section className="cta-section container"><div><span className="eyebrow">قدم اول فقط یک انتخاب است</span><h2>آماده‌ای آینده را یاد بگیری؟</h2><p>یک دوره انتخاب کن و همین امروز شروع کن.</p></div><Link href="/courses" className="button button-dark">انتخاب دوره <ArrowLeft size={18}/></Link></section>
  </>;
}
