import type {MetadataRoute} from "next";
import {courses} from "@/lib/data";
import {industryArticles,sectorGuides} from "@/lib/industry-data";
import {projectGuides} from "@/lib/project-guides";
import {terms} from "@/lib/glossary";
const siteUrl="https://siteshahab.vercel.app";
const heroImage=siteUrl+"/fardachi-hotel-hero.webp";
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date();
 return [
  {url:siteUrl,lastModified:now,changeFrequency:"weekly",priority:1,images:[heroImage]},
  {url:siteUrl+"/industry",lastModified:now,changeFrequency:"weekly",priority:.95,images:[heroImage]},
  {url:siteUrl+"/digital-marketing",lastModified:now,changeFrequency:"weekly",priority:.96,images:[heroImage]},
  {url:siteUrl+"/crm",lastModified:now,changeFrequency:"weekly",priority:.93,images:[heroImage]},
  ...sectorGuides.map(s=>({url:siteUrl+"/industry/"+s.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.85,images:[heroImage]})),
  {url:siteUrl+"/knowledge",lastModified:now,changeFrequency:"weekly",priority:.9,images:[heroImage]},
  {url:siteUrl+"/news",lastModified:now,changeFrequency:"daily",priority:.85},
  {url:siteUrl+"/projects",lastModified:now,changeFrequency:"monthly",priority:.85},
  ...projectGuides.map(p=>({url:siteUrl+"/projects/"+p.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.8})),
  {url:siteUrl+"/glossary",lastModified:now,changeFrequency:"monthly",priority:.8},
  ...terms.map(t=>({url:siteUrl+"/glossary/"+t.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.65})),
  {url:siteUrl+"/calculations",lastModified:now,changeFrequency:"monthly",priority:.8},
  {url:siteUrl+"/newsletter",lastModified:now,changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/assistant",lastModified:now,changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/courses",lastModified:now,changeFrequency:"weekly",priority:.8},
  {url:siteUrl+"/software",lastModified:now,changeFrequency:"monthly",priority:.8},
  {url:siteUrl+"/plugins",lastModified:now,changeFrequency:"monthly",priority:.75},
  {url:siteUrl+"/en/software",lastModified:now,changeFrequency:"monthly",priority:.7},
  {url:siteUrl+"/en/plugins",lastModified:now,changeFrequency:"monthly",priority:.65},
  ...industryArticles.map(a=>({url:siteUrl+"/knowledge/"+a.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.8,images:[heroImage]})),
  ...courses.map(c=>({url:siteUrl+"/courses/"+c.slug,lastModified:new Date(c.updatedAt),changeFrequency:"monthly" as const,priority:.65}))
 ];
}
