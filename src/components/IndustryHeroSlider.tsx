import Link from "next/link";
import {ArrowLeft,BookOpen,Compass} from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";

export default function IndustryHeroSlider(){
 return <section className="developer-hero" aria-labelledby="home-hero-title">
  <div className="container developer-hero-content">
   <span className="developer-hero-kicker"><i/> مرجع تخصصی هوش مصنوعی در هتلداری و گردشگری</span>
   <h1 id="home-hero-title">یادگیری و اجرای <span>هوش مصنوعی</span><br/>در هتلداری و گردشگری</h1>
   <p>از شناخت مفاهیم و بررسی پژوهش‌ها تا انتخاب ابزار و اجرای مرحله‌به‌مرحله راهکارهای هوش مصنوعی در هتل، رستوران و کسب‌وکارهای گردشگری.</p>
   <div className="developer-hero-search"><SearchAutocomplete compact/></div>
   <div className="developer-hero-actions"><Link href="/industry" className="button button-dark">مشاهده کاربردها <ArrowLeft size={17}/></Link><Link href="/courses" className="developer-hero-secondary"><BookOpen size={17}/> مسیرهای آموزشی</Link></div>
   <div className="developer-hero-note"><Compass size={15}/> آموزش کاربردی، همراه با منبع، پیش‌نیاز و روش ارزیابی</div>
  </div>
 </section>;
}
