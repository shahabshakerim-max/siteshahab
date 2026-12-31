import Image from "next/image";
import {articleMedia} from "@/lib/editorial-media";
import {ExternalLink} from "lucide-react";
import {newsItems} from "@/lib/news-data";
import type {Metadata} from "next";

export const metadata:Metadata={title:"Hospitality & Tourism AI News | Fardachi",description:"Selected AI news and developments in Iran and around the world, with source notes and evidence-aware context."};

export default function EnglishNews(){
  const orderedNewsItems=[...newsItems.filter(n=>n.regionEn==="Iran"),...newsItems.filter(n=>n.regionEn!=="Iran")];
  return <section className="container section page-section">
    <div className="page-intro"><span className="eyebrow">INDUSTRY MONITOR</span><h1>News and signals from <span>the industry.</span></h1><p>Iranian research and developments receive priority, followed by international cases. We distinguish announcements, pilots, research and documented deployments.</p></div>
    <div className="filter-note">Each item includes a source link and a note about what the available evidence does—and does not—establish.</div>
    <div className="news-list">{orderedNewsItems.map((n,i)=>{const photo=articleMedia[n.imageSlug];return <article className="news-row news-row-visual" key={n.id}>
      <div className="news-thumb">{photo&&<Image src={photo.src} alt={photo.alt} width={220} height={150}/>}</div>
      <div className="news-index">{String(i+1).padStart(2,"0")}</div>
      <div className="news-content"><div className="article-meta"><span>{n.regionEn}</span><span>{n.sourceEn}</span><span>{n.dateEn}</span></div><h2>{n.titleEn}</h2><p className="news-summary-full">{n.noteEn}</p><a className="news-source-link" href={n.url} target="_blank" rel="noreferrer">Read original source <ExternalLink size={14}/></a></div>
    </article>;})}</div>
  </section>;
}
