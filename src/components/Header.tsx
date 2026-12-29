"use client";
import Link from "next/link";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ChevronDown,Search,UserRound,Languages,House,Info,Mail} from "lucide-react";
const faGroups=[
 {label:"ساختار و مدیریت هتلداری",href:"/hotel-management",items:[["نقشه جامع دانش هتلداری","/hotel-management"],["مدیریت عمومی و راهبری","/hotel-management#dept-01"],["فرانت‌آفیس و پذیرش","/hotel-management#dept-02"],["خانه‌داری و لاندری","/hotel-management#dept-03"],["غذا و نوشیدنی و آشپزخانه","/hotel-management#dept-04"],["فروش، بازاریابی و CRM","/hotel-management#dept-05"],["مدیریت درآمد و توزیع","/hotel-management#dept-06"],["مالی و حسابداری","/hotel-management#dept-07"],["منابع انسانی","/hotel-management#dept-08"],["مهندسی و تأسیسات","/hotel-management#dept-09"],["امنیت و ایمنی","/hotel-management#dept-10"],["فناوری و تحول دیجیتال","/hotel-management#dept-11"],["رویدادها و کنفرانس","/hotel-management#dept-12"],["اسپا و تفریحات","/hotel-management#dept-13"],["گردشگری و مقصد","/hotel-management#dept-14"]]},
 {label:"بازاریابی، فروش و درآمد",href:"/digital-marketing",items:[["بازاریابی و فروش هتل","/digital-marketing"],["دیجیتال مارکتینگ و SEO","/digital-marketing#learning-path"],["محتوا و شبکه‌های اجتماعی","/digital-marketing#learning-path"],["تبلیغات و تحلیل کمپین","/digital-marketing#learning-path"],["CRM و وفادارسازی","/crm"],["مدیریت درآمد و قیمت‌گذاری","/industry/revenue-management"],["توزیع، OTA و رزرو مستقیم","/software"]]},
 {label:"کاربرد هوش مصنوعی",href:"/industry",items:[["نقشه کاربردهای AI در صنعت","/industry"],["پذیرش و تجربه مهمان","/industry/guest-experience"],["خانه‌داری و عملیات هتل","/industry/hotel-operations"],["بازاریابی مقصد","/industry/destination-marketing"],["رستوران و F&B","/industry/restaurant-fnb"],["مقصد هوشمند","/industry/smart-destination"]]},
 {label:"دانش، پژوهش و اخبار",href:"/knowledge",items:[["کتابخانه مقاله‌ها و پژوهش‌ها","/knowledge"],["اخبار ایران و جهان","/news"],["پروژه‌ها و مطالعات موردی","/projects"],["واژه‌نامه تخصصی","/glossary"]]},
 {label:"فناوری، نرم‌افزار و آموزش",href:"/software",items:[["نرم‌افزارهای هتلداری و PMS","/software"],["پلاگین‌ها و اتصال‌های هوشمند","/software#plugins"],["آموزش API و اتوماسیون","/software#integrations"],["دوره‌های آموزشی پایه","/courses"],["ماشین‌حساب‌های هتل","/calculations"],["دستیار هوشمند","/assistant"],["خبرنامه","/newsletter"]]}
];
const enGroups=[{label:"Industry",href:"/en/industry",items:[["All applications","/en/industry"],["Guest experience","/en/industry#guest-experience"],["Hotel operations","/en/industry#hotel-operations"],["Revenue management","/en/industry#revenue-management"],["Food & beverage","/en/industry#restaurant-fnb"]]},{label:"Knowledge & News",href:"/en/knowledge",items:[["Articles & research","/en/knowledge"],["News","/en/news"],["Projects","/en/projects"],["Glossary","/en/glossary"]]},{label:"Learn & Tools",href:"/en/software",items:[["Hotel software and tools","/en/software"],["Plugins and integrations","/en/software#plugins"],["AI workflows","/en/software#hotel-ai-workflows"],["Courses","/en/courses"],["AI assistant","/en/assistant"]]}];
export default function Header(){
 const path=usePathname()??"/";const en=path==="/en"||path.startsWith("/en/");const groups=en?enGroups:faGroups;
 const[open,setOpen]=useState(false),[active,setActive]=useState(-1);
 const close=()=>{setOpen(false);setActive(-1)};
 const langHref=en?(path.slice(3)||"/"):path.startsWith("/industry")?"/en/industry":path.startsWith("/knowledge")?"/en/knowledge":path.startsWith("/projects")?"/en/projects":path.startsWith("/software")?"/en/software":path.startsWith("/courses")?"/en/courses":"/en";
 return <><div className="topline"><div className="container topline-inner"><span>{en?"Practical AI for Hospitality, Hotels & Tourism":"مرجع فارسی هوش مصنوعی در هتلداری و گردشگری"}</span><div><Link href={en?"/en/about":"/about"}>{en?"About":"درباره ما"}</Link><Link href={en?"/en/contact":"/contact"}>{en?"Contact":"ارتباط با ما"}</Link></div></div></div>
 <header className="site-header"><div className="container nav-wrap">
 <Link href={en?"/en":"/"} className="brand" aria-label="Fardachi home" onClick={close}><span className="brand-mark">ف</span><span>فرداچی</span></Link>
 <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label={open?"بستن منو":"باز کردن منو"} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
 <nav className={open?"nav-links is-open":"nav-links"} aria-label={en?"Main navigation":"منوی اصلی"}>
 <Link className="nav-home" href={en?"/en":"/"} onClick={close}><House size={15}/>{en?"Home":"خانه"}</Link>
 {groups.map((g,i)=><div className="nav-group" key={g.label} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(-1)}>
 <div className="nav-group-heading"><Link href={g.href} onClick={close}>{g.label}</Link><button type="button" className="nav-group-toggle" aria-label={"نمایش زیرمنوی "+g.label} aria-expanded={active===i} onClick={()=>setActive(active===i?-1:i)}><ChevronDown size={14}/></button></div>
 <div className={active===i?"nav-dropdown show":"nav-dropdown"}>{g.items.map(([label,href])=><Link key={href+label} href={href} onClick={close}>{label}</Link>)}</div></div>)}
 
 </nav>
 <div className="nav-actions"><Link href={langHref} className="language-switch" aria-label={en?"Switch to Persian":"Switch to English"}><Languages size={16}/>{en?"فارسی":"EN"}</Link><Link href={en?"/en/knowledge":"/search"} className="nav-search" aria-label="جست‌وجو"><Search size={18}/></Link><Link href={en?"/en/login":"/login"} className="login-link"><UserRound size={15}/>{en?"Sign in":"ورود"}</Link><Link href={en?"/en/newsletter":"/newsletter"} className="button button-dark button-small">{en?"Newsletter":"خبرنامه"}</Link></div>
 </div></header></>;
}