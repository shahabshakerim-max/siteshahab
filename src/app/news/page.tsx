import Link from "next/link";
import Image from "next/image";
import {articleMedia} from "@/lib/editorial-media";
import type {Metadata} from "next";
import {newsItems,industryArticles} from "@/lib/industry-data";
import {ExternalLink} from "lucide-react";
import ArchiveList from "@/components/ArchiveList";import ShareBar from "@/components/ShareBar";

const newsPhotosByUrl:Record<string,{src:string;alt:string}|undefined>={
  "https://www.sciencedirect.com/org/science/article/abs/pii/S2040874926000176":articleMedia["iran-generative-ai-tourist-intention"],
  "https://www.magiran.com/keyword/1011/%D8%A7%D8%B3%D8%AA%D8%A7%D9%86-%DB%8C%D8%B2%D8%AF?sub=True":articleMedia["iran-health-tourism-ai-yazd"],
  "https://www.sciencedirect.com/science/article/pii/S1660537325000529":articleMedia["iran-ai-adoption-study"],
  "https://mesghalapp.com/en/news/135630/ai-is-reshaping-tourism-beyond-digital-services-iranian-researcher-says/":articleMedia["genai-tourism-systematic-review-2026"],
  "https://cloud.google.com/customers/radisson-ai":articleMedia["radisson-commercial-ai"],
  "https://www.hospitalitynet.org/casestudy/4134820/how-point-hotel-saved-nearly-300-staff-hours-in-six-months-with-canary":articleMedia["hotel-guest-messaging"]
};
const orderedNewsItems=[...newsItems.filter(n=>n.region==="ایران"),...newsItems.filter(n=>n.region!=="ایران")];
function getArchiveYear(date:string){const normalized=date.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString());const match=normalized.match(/(?:13|14|20)\d{2}/);return match?match[0].replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[Number(d)]):"نامشخص";}
function getArchiveMonth(date:string){const months=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند","ژانویه","فوریه","مارس","آوریل","مه","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"];return months.find(m=>date.includes(m))??"نامشخص";}
export const metadata:Metadata={title:"اخبار هوش مصنوعی در هتلداری و گردشگری",description:"اخبار و گزارش‌های هوش مصنوعی در صنعت گردشگری و هتلداری؛ ایران در اولویت و سپس منابع بین‌المللی."};
export default function NewsPage(){return <section className="container section page-section">
  <div className="page-intro"><span className="eyebrow">رصد صنعت</span><h1>اخبار AI در <span>گردشگری.</span></h1><p>ابتدا ایران، سپس تحولات بین‌المللی. هر خبر در فرداچی به فارسی توضیح داده می‌شود؛ پیوند منبع اصلی برای بررسی و استناد است، نه جایگزین پوشش خبری ما.</p></div>
  <ShareBar title="اخبار هوش مصنوعی در هتلداری و گردشگری"/>
  <div className="filter-note">در هر گزارش، موضوع، زمینه صنعت، نکات کلیدی و پیامدهای کاربردی را تا حد اطلاعات قابل تأیید پوشش می‌دهیم. منبع اصلی برای شفافیت و راستی‌آزمایی درج می‌شود.</div>
  <ArchiveList className="news-list" entries={orderedNewsItems.map(n=>({year:getArchiveYear(n.date),month:getArchiveMonth(n.date),category:n.region}))}>
    {orderedNewsItems.map((n,i)=>{const photo=newsPhotosByUrl[n.url];const related=industryArticles.find(a=>a.sources.some(source=>source.url===n.url));return <article className="news-row news-row-visual" key={n.url}>
      <div className="news-thumb">{photo&&<Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 240px"/>}</div>
      <div className="news-index">{String(i+1).padStart(2,"0")}</div>
      <div><div className="article-meta"><span>{n.region}</span><span>{n.source}</span><span>{n.date}</span></div><h2>{n.title}</h2><p className="news-summary-full">{n.note}</p>{related&&<div className="news-editorial-expansion"><h3>شرح و جزئیات گزارش</h3>{related.body.map((paragraph,j)=><p key={j}>{paragraph}</p>)}{related.pros.length>0&&<><h4>نکات و پیامدهای مهم</h4><ul>{related.pros.map((point,j)=><li key={j}>{point}</li>)}</ul></>}{related.cons.length>0&&<><h4>محدودیت‌ها و ملاحظات</h4><ul>{related.cons.map((point,j)=><li key={j}>{point}</li>)}</ul></>}</div>}<a className="news-source-link" href={n.url} target="_blank" rel="noreferrer">منبع و مستندات خبر <ExternalLink size={15}/></a></div>
    </article>;})}
  </ArchiveList>
  <div className="newsletter-inline"><h2>خبرهای تازه را از دست نده</h2><p>عضویت در خبرنامه رایگان فرداچی</p><Link href="/newsletter" className="button button-dark">عضویت در خبرنامه</Link></div>
</section>}
