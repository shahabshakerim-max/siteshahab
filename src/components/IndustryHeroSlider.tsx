import Image from "next/image";
import Link from "next/link";
import {ArrowLeft,BookOpen,Compass} from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";

export default function IndustryHeroSlider(){
 return <section className="home-slider alliance-hero" aria-labelledby="home-hero-title">
  <div className="home-slider-image"><Image src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2800&q=90" alt="لابی و فضای پذیرش یک هتل مدرن" fill priority sizes="100vw"/></div>
  <div className="home-slider-shade"/>
  <div className="container home-slider-content alliance-hero-content">
   <span className="home-slider-tag">پلتفرم آموزش و دانش هوش مصنوعی در مهمان‌نوازی</span>
   <h1 id="home-hero-title">آینده هتلداری و گردشگری را با هوش مصنوعی، آگاهانه بسازیم.</h1>
   <p>پژوهش علمی، آموزش کاربردی، فناوری‌های صنعت و راهنمای اجرای پروژه را در یک مسیر منسجم دنبال کنید؛ از شناخت مسئله تا سنجش نتیجه در کسب‌وکار واقعی.</p>
   <div className="alliance-hero-actions"><Link className="button button-light" href="/industry">کاوش کاربردهای هوش مصنوعی <ArrowLeft size={17}/></Link><Link className="alliance-hero-secondary" href="/knowledge"><BookOpen size={17}/> ورود به کتابخانه دانش</Link></div>
   <div className="alliance-hero-search"><SearchAutocomplete compact/></div>
   <div className="alliance-hero-note"><Compass size={16}/> محتوای مستند، آموزش مرحله‌به‌مرحله و نگاه جهانی به فناوری صنعت</div>
  </div>
 </section>;
}
