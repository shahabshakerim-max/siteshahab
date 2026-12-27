import Link from "next/link";import Image from "next/image";import {projectMedia} from "@/lib/editorial-media";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {ArrowRight,ArrowLeft,CheckCircle2,AlertTriangle,Users,Database,Wrench,Target,Wallet} from "lucide-react";
import {projectGuides} from "@/lib/project-guides";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projectGuides.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projectGuides.find(x=>x.slug===slug);return {title:p?.title||"پروژه",description:p?.summary||"راهنمای اجرای پروژه هتلداری"};}
export default async function ProjectDetail({params}:Props){const {slug}=await params;const p=projectGuides.find(x=>x.slug===slug);if(!p)notFound();const cover=projectMedia[slug]??{src:"/fardachi-hotel-hero.webp",alt:p.title};return <section className="container section page-section project-detail-page">
<Link href="/projects" className="back-link"><ArrowRight size={15}/>بازگشت به همه پروژه‌ها</Link>
<div className="project-detail-cover"><Image src={cover.src} alt={cover.alt} fill priority sizes="(max-width: 800px) 100vw, 1100px"/></div><div className="project-detail-hero"><span className="eyebrow">{p.category} · راهنمای قدم‌به‌قدم</span><h1>{p.title}</h1><p>{p.summary}</p><div className="project-detail-facts"><span>{p.level}</span><span>{p.duration}</span><span>{p.cost}</span></div></div>
<div className="project-detail-layout"><main>
<section className="project-explain"><h2>۱. این پروژه چه مشکلی را حل می‌کند؟</h2><p>{p.problem}</p><h3>در پایان چه چیزی به دست می‌آورید؟</h3><p>{p.outcome}</p><h3>این پروژه برای چه هتل‌هایی مناسب است؟</h3><ul>{p.suitableFor.map(x=><li key={x}>{x}</li>)}</ul></section>
<section className="project-explain"><h2><Database size={20}/>۲. قبل از شروع چه چیزهایی لازم دارید؟</h2><div className="project-check-grid">{p.prerequisites.map(x=><div key={x}><CheckCircle2 size={16}/>{x}</div>)}</div><h3>چه اطلاعاتی باید جمع کنید؟</h3><ul>{p.data.map(x=><li key={x}>{x}</li>)}</ul></section>
<section className="project-explain"><h2><Wrench size={20}/>۳. چه ابزارهایی نیاز دارید؟</h2><ul>{p.tools.map(x=><li key={x}>{x}</li>)}</ul><p className="project-simple-note">برای نسخه اول لازم نیست همه ابزارها را بخرید. از فایل‌ها و سامانه‌هایی که هتل همین حالا دارد شروع کنید.</p></section>
<section className="project-explain"><h2><ArrowLeft size={20}/>۴. مراحل اجرا، از روز اول</h2><div className="project-steps">{p.steps.map((s,i)=><article key={s.title}><span className="project-step-number">{i+1}</span><div><h3>{s.title}</h3><p>{s.detail}</p><div className="project-example"><b>مثال در هتل:</b> {s.example}</div></div></article>)}</div></section>
<section className="project-explain"><h2><Users size={20}/>۵. چه کسی چه کاری انجام می‌دهد؟</h2><ul>{p.roles.map(x=><li key={x}>{x}</li>)}</ul></section>
<section className="project-explain"><h2><Target size={20}/>۶. از کجا بفهمیم پروژه موفق بوده؟</h2><div className="project-metric-grid">{p.metrics.map(m=><article key={m.name}><b>{m.name}</b><p>{m.meaning}</p></article>)}</div></section>
<section className="project-explain project-risk-box"><h2><AlertTriangle size={20}/>۷. خطرها و اشتباه‌های رایج</h2><ul>{p.risks.map(x=><li key={x}>{x}</li>)}</ul></section>
<section className="project-explain project-budget-box"><h2><Wallet size={20}/>۸. چطور بدون هزینه زیاد شروع کنیم؟</h2><p>{p.budgetStart}</p></section>
</main><aside className="project-detail-aside"><b>خلاصه پروژه</b><p>سطح: {p.level}</p><p>زمان: {p.duration}</p><p>هزینه: {p.cost}</p><p>وضعیت: {p.status}</p><hr/><b>پیشنهاد شروع</b><p>یک هفته فقط اطلاعات پایه را جمع کنید و وضعیت فعلی را اندازه بگیرید. بعد سراغ ابزار بروید.</p><Link href="/glossary">اصطلاحات این حوزه را یاد بگیر <ArrowLeft size={14}/></Link><Link href="/calculations">محاسبات هتلداری را ببین <ArrowLeft size={14}/></Link></aside></div>
<div className="project-next"><Link href="/projects">دیدن پروژه‌های دیگر <ArrowLeft size={16}/></Link></div></section>}