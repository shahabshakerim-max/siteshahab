import Link from "next/link";
import {ArrowLeft,BookOpen,Compass,Search} from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";

export default function IndustryHeroSlider(){
 return <section className="developer-hero" aria-labelledby="home-hero-title">
  <div className="developer-hero-grid" aria-hidden="true"><span/><span/><span/><span/><span/><span/></div>
  <div className="container developer-hero-content">
   <span className="developer-hero-kicker"><i/> مرجع تخصصی هوش مصنوعی در هتلداری و گردشگری</span>
   <h1 id="home-hero-title">هوش مصنوعی را <span>بشناسید،</span><br/>در هتلداری <span>به‌کار بگیرید.</span></h1>
   <p>آموزش‌های مرحله‌به‌مرحله، پژوهش‌های علمی، اخبار فناوری و ابزارهای تخصصی؛ برای تبدیل دانش هوش مصنوعی به راهکارهای قابل اجرا در هتل و صنعت گردشگری.</p>
   <div className="developer-hero-search"><Search size={20}/><SearchAutocomplete compact/></div>
   <div className="developer-hero-actions"><Link href="/industry" className="button button-light">کاوش کاربردها در هتل <ArrowLeft size={17}/></Link><Link href="/courses" className="developer-hero-secondary"><BookOpen size={17}/> مشاهده مسیرهای آموزشی</Link></div>
   <div className="developer-hero-note"><Compass size={15}/> مبتنی بر شواهد علمی، تجربه‌های مستند و روش‌های اجرایی</div>
  </div>
 </section>;
}