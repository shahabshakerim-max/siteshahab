import Link from "next/link";
import {ArrowLeft,BookOpen,Compass,MoveDownRight} from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import ActiveCanvas from "@/components/ActiveCanvas";

export default function IndustryHeroSlider(){
 return <section className="developer-hero active-hero" aria-labelledby="home-hero-title">
  <div className="active-hero-grain" aria-hidden="true"/>
  <ActiveCanvas/>\n  <div className="active-hero-vignette" aria-hidden="true"/>
  <div className="container developer-hero-content active-hero-content">
   <span className="developer-hero-kicker"><i/> مرجع تخصصی هوش مصنوعی در هتلداری و گردشگری</span>
   <h1 id="home-hero-title">آینده مهمان‌نوازی،<br/><span>هوشمندتر</span> ساخته می‌شود.</h1>
   <p>ایده‌ها را به تجربه بهتر مهمان و عملیات دقیق‌تر تبدیل کنید؛ با آموزش‌های گام‌به‌گام، پژوهش‌های معتبر و راهکارهای اجرایی هوش مصنوعی در هتل و گردشگری.</p>
   <div className="developer-hero-search active-hero-search"><SearchAutocomplete compact/></div>
   <div className="developer-hero-actions"><Link href="/industry" className="button button-light">کاوش کاربردهای هوش مصنوعی <ArrowLeft size={17}/></Link><Link href="/courses" className="developer-hero-secondary"><BookOpen size={17}/> مسیرهای آموزشی</Link></div>
   <div className="developer-hero-note"><Compass size={15}/> از شناخت مسئله تا ارزیابی نتیجه در عملیات واقعی</div>
  </div>
  <div className="active-hero-bottom" aria-hidden="true"><span>FARDACHI / AI FOR HOSPITALITY</span><span>SCROLL TO EXPLORE <MoveDownRight size={14}/></span></div>
 </section>;
}
