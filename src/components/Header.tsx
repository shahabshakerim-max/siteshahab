"use client";
import Link from "next/link";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ChevronDown,Search,UserRound,Languages,House} from "lucide-react";

const faGroups=[
 {label:"کاربردهای صنعت",href:"/industry",items:[["نقشه کاربردهای هوش مصنوعی","/industry"],["نقشه جامع مدیریت هتلداری","/hotel-management"],["پذیرش و تجربه مهمان","/industry/guest-experience"],["عملیات و خانه‌داری","/industry/hotel-operations"],["رستوران و غذا و نوشیدنی","/industry/restaurant-fnb"],["مدیریت درآمد و قیمت‌گذاری","/industry/revenue-management"],["بازاریابی مقصد","/industry/destination-marketing"]]},
 {label:"آموزش و مهارت",href:"/courses",items:[["دوره‌های آموزشی پایه","/courses"],["آموزش نرم‌افزارهای هتلداری","/software"],["دیجیتال مارکتینگ و SEO","/digital-marketing"],["CRM و وفادارسازی","/crm"],["آموزش API و اتوماسیون","/software#integrations"],["پروژه‌های قدم‌به‌قدم","/projects"]]},
 {label:"پژوهش و بینش",href:"/knowledge",items:[["کتابخانه مقاله‌ها و پژوهش‌ها","/knowledge"],["پروژه‌ها و مطالعات موردی","/projects"],["واژه‌نامه تخصصی","/glossary"],["نقشه دانش هتلداری","/hotel-management"]]},
 {label:"اخبار و رسانه",href:"/news",items:[["اخبار و گزارش‌های جهانی","/news"],["تحلیل فناوری و روندهای صنعت","/knowledge"],["خبرنامه تخصصی","/newsletter"]]},
 {label:"فناوری و ابزارها",href:"/software",items:[["نرم‌افزارهای هتلداری و PMS","/software"],["پلاگین‌ها و اتصال‌های هوشمند","/software#plugins"],["CRM و ابزارهای بازاریابی","/crm"],["ماشین‌حساب‌های هتل","/calculations"],["دستیار هوشمند","/assistant"]]}
];
const enGroups=[
 {label:"Industry",href:"/en/industry",items:[["All applications","/en/industry"],["Guest experience","/en/industry#guest-experience"],["Hotel operations","/en/industry#hotel-operations"],["Revenue management","/en/industry#revenue-management"],["Food & beverage","/en/industry#restaurant-fnb"]]},
 {label:"Knowledge & News",href:"/en/knowledge",items:[["Articles & research","/en/knowledge"],["News","/en/news"],["Projects","/en/projects"],["Glossary","/en/glossary"]]},
 {label:"Learn & Tools",href:"/en/software",items:[["Hotel software and tools","/en/software"],["Plugins and integrations","/en/software#plugins"],["AI workflows","/en/software#hotel-ai-workflows"],["Courses","/en/courses"],["AI assistant","/en/assistant"]]}
];

export default function Header(){
 const path=usePathname()??"/";
 const en=path==="/en"||path.startsWith("/en/");
 const groups=en?enGroups:faGroups;
 const [menuOpen,setMenuOpen]=useState(false);
 const [active,setActive]=useState(-1);
 const close=()=>{setMenuOpen(false);setActive(-1)};
 const langHref=en?(path.slice(3)||"/"):path.startsWith("/industry")?"/en/industry":path.startsWith("/knowledge")?"/en/knowledge":path.startsWith("/projects")?"/en/projects":path.startsWith("/software")?"/en/software":path.startsWith("/courses")?"/en/courses":"/en";
 return <>
  <div className="topline"><div className="container topline-inner"><span>{en?"Practical AI for Hospitality, Hotels & Tourism":"مرجع فارسی هوش مصنوعی در هتلداری و گردشگری"}</span><div><Link href={en?"/en/about":"/about"}>{en?"About":"درباره ما"}</Link><Link href={en?"/en/contact":"/contact"}>{en?"Contact & partnerships":"تماس و همکاری"}</Link></div></div></div>
  <header className="site-header">
   <div className="container nav-wrap">
    <Link href={en?"/en":"/"} className="brand" aria-label="Fardachi home" onClick={close}><span className="brand-mark">ف</span><span>فرداچی</span></Link>
    <button className="mobile-toggle" type="button" onClick={()=>{setMenuOpen(v=>!v);setActive(-1)}} aria-label={menuOpen?"بستن منوی اصلی":"باز کردن منوی اصلی"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
    <nav id="primary-navigation" className={menuOpen?"nav-links is-open":"nav-links"} aria-label={en?"Main navigation":"منوی اصلی"} onKeyDown={e=>{if(e.key==="Escape")close()}}>
     <Link className="nav-home" href={en?"/en":"/"} onClick={close}><House size={15} aria-hidden="true"/>{en?"Home":"خانه"}</Link>
     {groups.map((g,i)=><div className="nav-group" key={g.label} onMouseEnter={()=>{if(typeof window!=="undefined"&&window.matchMedia("(min-width: 1101px)").matches)setActive(i)}} onMouseLeave={()=>{if(typeof window!=="undefined"&&window.matchMedia("(min-width: 1101px)").matches)setActive(-1)}}>
      <div className="nav-group-heading"><Link href={g.href} onClick={close}>{g.label}</Link><button type="button" className="nav-group-toggle" aria-label={(active===i?"بستن زیرمنوی ":"باز کردن زیرمنوی ")+g.label} aria-expanded={active===i} aria-controls={"nav-submenu-"+i} onClick={()=>setActive(active===i?-1:i)}><ChevronDown size={16}/></button></div>
      <div id={"nav-submenu-"+i} className={active===i?"nav-dropdown show":"nav-dropdown"}>{g.items.map(([label,href])=><Link key={href+label} href={href} onClick={close}>{label}</Link>)}</div>
     </div>)}
     <div className="nav-utility-links"><Link href={en?"/en/about":"/about"} onClick={close}>{en?"About":"درباره ما"}</Link><Link href={en?"/en/contact":"/contact"} onClick={close}>{en?"Contact & partnerships":"تماس و همکاری"}</Link></div>
    </nav>
    <div className="nav-actions"><Link href={langHref} className="language-switch" aria-label={en?"Switch to Persian":"Switch to English"}><Languages size={16}/>{en?"فارسی":"EN"}</Link><Link href={en?"/en/knowledge":"/search"} className="nav-search" aria-label="جست‌وجو"><Search size={18}/></Link><Link href={en?"/en/login":"/login"} className="login-link"><UserRound size={15}/>{en?"Sign in":"ورود"}</Link><Link href={en?"/en/newsletter":"/newsletter"} className="button button-dark button-small">{en?"Newsletter":"خبرنامه"}</Link></div>
   </div>
  </header>
 </>;
}
