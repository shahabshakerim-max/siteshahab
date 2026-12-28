import Link from "next/link";
import {ArrowDown,BookOpen,ChartNoAxesCombined,ClipboardCheck,Lightbulb,Route} from "lucide-react";

type Item={label:string;href:string;detail:string};
export default function EditorialExperience({variant="article",items}:{variant?:"article"|"project"|"sector";items:Item[]}){
 const title=variant==="project"?"نقشه اجرای پروژه":variant==="sector"?"مسیر یادگیری این حوزه":"نقشه مطالعه مقاله";
 const intro=variant==="project"?"از تعریف مسئله تا آزمایش و سنجش؛ هر مرحله باید خروجی قابل بررسی داشته باشد.":variant==="sector"?"از شناخت فرایند هتل تا انتخاب فناوری و ارزیابی نتیجه، قدم‌به‌قدم پیش بروید.":"این راهنما طوری چیده شده که اول مفهوم را بفهمید، بعد شواهد را بررسی کنید و در پایان بتوانید یک اقدام عملی طراحی کنید.";
 const steps=[{icon:BookOpen,title:"بفهم",desc:"مفهوم و مسئله را با زبان ساده بشناس."},{icon:ChartNoAxesCombined,title:"بررسی کن",desc:"داده، شواهد و محدودیت‌ها را ببین."},{icon:ClipboardCheck,title:"اجرا کن",desc:"یک آزمایش کوچک و قابل کنترل طراحی کن."},{icon:Lightbulb,title:"ارزیابی کن",desc:"نتیجه را با شاخص مشخص اندازه بگیر."}];
 return <section className="editorial-experience" aria-label={title}>
  <div className="editorial-experience-head"><div><span className="editorial-kicker"><Route size={15}/> راهنمای تعاملی فرداچی</span><h2>{title}</h2><p>{intro}</p></div><span className="editorial-scroll-cue">شروع مسیر <ArrowDown size={16}/></span></div>
  <div className="editorial-learning-steps">{steps.map((s,i)=><div className="editorial-learning-step" key={s.title}><span className="editorial-step-icon"><s.icon size={19}/></span><span className="editorial-step-index">۰{i+1}</span><b>{s.title}</b><small>{s.desc}</small></div>)}</div>
  <nav className="editorial-toc" aria-label="فهرست بخش‌های این راهنما"><b>پرش به بخش موردنظر</b><div>{items.map((item,i)=><Link href={item.href} key={item.href}><span>{String(i+1).padStart(2,"0")}</span><span><b>{item.label}</b><small>{item.detail}</small></span><ArrowDown size={14}/></Link>)}</div></nav>
 </section>;
}
