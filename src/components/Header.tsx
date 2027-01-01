"use client";
import Link from "next/link";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ChevronDown,Search,UserRound,Languages,House} from "lucide-react";

const faGroups=[
 {label:"کاربردهای صنعت",href:"/industry",items:[["نقشه کاربردهای هوش مصنوعی","/industry"],["نقشه جامع مدیریت هتلداری","/hotel-management"],["پذیرش و تجربه مهمان","/industry/guest-experience"],["عملیات و خانه‌داری","/industry/hotel-operations"],["رستوران و غذا و نوشیدنی","/industry/restaurant-fnb"],["مدیریت درآمد و قیمت‌گذاری","/industry/revenue-management"],["بازاریابی مقصد","/industry/destination-marketing"]]},
 {label:"آموزش و مهارت",href:"/courses",items:[["دوره‌های آموزشی پایه","/courses"],["فهرست نرم‌افزارهای هتلداری","/software"],["دیجیتال مارکتینگ و SEO","/digital-marketing"],["CRM و وفادارسازی","/crm"],["آموزش API و اتوماسیون","/software#integrations"],["پروژه‌های قدم‌به‌قدم","/projects"]]},
 {label:"پژوهش و بینش",href:"/knowledge",items:[["کتابخانه مقاله‌ها و پژوهش‌ها","/knowledge"],["پروژه‌ها و مطالعات موردی","/projects"],["واژه‌نامه تخصصی","/glossary"],["نقشه دانش هتلداری","/hotel-management"]]},
 {label:"اخبار و رسانه",href:"/news",items:[["اخبار و گزارش‌های جهانی","/news"],["تحلیل فناوری و روندهای صنعت","/knowledge"],["خبرنامه تخصصی","/newsletter"]]},
 {label:"فناوری و ابزارها",href:"/software",items:[["نرم‌افزارهای هتلداری و PMS","/software"],["پلاگین‌ها و اتصال‌های هوشمند","/software#plugins"],["CRM و ابزارهای بازاریابی","/crm"],["ماشین‌حساب‌های هتل","/calculations"],["دستیار هوشمند","/assistant"]]}
];
const enGroups=[
 {label:"Industry Applications",href:"/en/industry",items:[["AI applications map","/en/industry"],["Hotel management knowledge map","/en/hotel-management"],["Front office & guest experience","/en/industry#guest-experience"],["Housekeeping & hotel operations","/en/industry#hotel-operations"],["Food & beverage","/en/industry#restaurant-fnb"],["Revenue management & pricing","/en/industry#revenue-management"],["Destination marketing","/en/industry#destination-marketing"]]},
 {label:"Learning & Skills",href:"/en/courses",items:[["Foundation learning paths","/en/courses"],["Hospitality software directory","/en/software"],["Digital marketing & SEO","/en/digital-marketing"],["CRM & guest loyalty","/en/crm"],["APIs & workflow automation","/en/software#integrations"],["Step-by-step projects","/en/projects"]]},
 {label:"Research & Insights",href:"/en/knowledge",items:[["Articles & academic research","/en/knowledge"],["Projects & case studies","/en/projects"],["Hospitality glossary","/en/glossary"],["Hotel management knowledge map","/en/hotel-management"]]},
 {label:"News & Media",href:"/en/news",items:[["Iran & global industry news","/en/news"],["Technology & industry analysis","/en/knowledge"],["Specialist newsletter","/en/newsletter"]]},
 {label:"Technology & Tools",href:"/en/software",items:[["Hotel software & PMS","/en/software"],["Plugins & smart integrations","/en/software#integrations"],["CRM & marketing tools","/en/crm"],["Hotel management calculators","/en/calculations"],["AI assistant","/en/assistant"]]}
];

export default function Header(){
 const path=usePathname()??"/";
 const en=path==="/en"||path.startsWith("/en/");
 const groups=en?enGroups:faGroups;
 const [menuOpen,setMenuOpen]=useState(false);
 const [active,setActive]=useState(-1);
 const close=()=>{setMenuOpen(false);setActive(-1)};
 const toEnglish=()=>{if(path==="/")return "/en";const map:[string,string][]=[["/industry","/en/industry"],["/hotel-management","/en/hotel-management"],["/knowledge","/en/knowledge"],["/projects","/en/projects"],["/software","/en/software"],["/courses","/en/courses"],["/digital-marketing","/en/digital-marketing"],["/crm","/en/crm"],["/glossary","/en/glossary"],["/news","/en/news"],["/newsletter","/en/newsletter"],["/contact","/en/contact"],["/about","/en/about"],["/calculations","/en/calculations"],["/assistant","/en/assistant"],["/login","/en/login"]];const hit=map.find(([from])=>path===from||path.startsWith(from+"/"));return hit?hit[1]+path.slice(hit[0].length):"/en"};const langHref=en?(path.slice(3)||"/"):toEnglish();
 return <>
  <div className="topline"><div className="container topline-inner"><span>{en?"Practical AI for Hospitality, Hotels & Tourism":"مرجع فارسی هوش مصنوعی در هتلداری و گردشگری"}</span><div><Link href={en?"/en/about":"/about"}>{en?"About":"درباره ما"}</Link><Link href={en?"/en/contact":"/contact"}>{en?"Contact & partnerships":"تماس و همکاری"}</Link></div></div></div>
  <header className="site-header">
   <div className="container nav-wrap">
    <Link href={en?"/en":"/"} className="brand" aria-label="Fardachi home" onClick={close}><span className="brand-mark">ف</span><span>فرداچی</span></Link>
    <button className="mobile-toggle" type="button" onClick={()=>{setMenuOpen(v=>!v);setActive(-1)}} aria-label={menuOpen?"بستن منوی اصلی":"باز کردن منوی اصلی"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
    <nav id="primary-navigation" className={menuOpen?"nav-links is-open":"nav-links"} aria-label={en?"Main navigation":"منوی اصلی"} onKeyDown={e=>{if(e.key==="Escape")close()}}>
     <Link className="nav-home" href={en?"/en":"/"} onClick={close}><House size={15} aria-hidden="true"/>{en?"Home":"خانه"}</Link>
     {groups.map((g,i)=><div className="nav-group" key={g.label} onMouseEnter={()=>{if(typeof window!=="undefined"&&window.matchMedia("(min-width: 1281px)").matches)setActive(i)}} onMouseLeave={()=>{if(typeof window!=="undefined"&&window.matchMedia("(min-width: 1101px)").matches)setActive(-1)}}>
      <div className="nav-group-heading"><Link href={g.href} onClick={close}>{g.label}</Link><button type="button" className="nav-group-toggle" aria-label={(active===i?"بستن زیرمنوی ":"باز کردن زیرمنوی ")+g.label} aria-expanded={active===i} aria-controls={"nav-submenu-"+i} onClick={()=>setActive(current=>current===i?-1:i)}><ChevronDown size={16}/></button></div>
      <div id={"nav-submenu-"+i} className={active===i?"nav-dropdown show":"nav-dropdown"}>{g.items.map(([label,href])=><Link key={href+label} href={href} onClick={close}>{label}</Link>)}</div>
     </div>)}
     <div className="nav-utility-links"><Link href={en?"/en/about":"/about"} onClick={close}>{en?"About":"درباره ما"}</Link><Link href={en?"/en/contact":"/contact"} onClick={close}>{en?"Contact & partnerships":"تماس و همکاری"}</Link></div>
    </nav>
    <div className="nav-actions"><Link href={langHref} className="language-switch" aria-label={en?"Switch to Persian":"Switch to English"}><Languages size={16}/>{en?"فارسی":"EN"}</Link><Link href={en?"/en/knowledge":"/search"} className="nav-search" aria-label="جست‌وجو"><Search size={18}/></Link><Link href={en?"/en/login":"/login"} className="login-link"><UserRound size={15}/>{en?"Sign in":"ورود"}</Link><Link href={en?"/en/newsletter":"/newsletter"} className="button button-dark button-small">{en?"Newsletter":"خبرنامه"}</Link></div>
   </div>
  </header>
 </>;
}
