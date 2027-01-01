import type {MetadataRoute} from "next";
import {courses} from "@/lib/data";
import {industryArticles,sectorGuides} from "@/lib/industry-data";
import {projectGuides} from "@/lib/project-guides";
import {terms} from "@/lib/glossary";
import {englishCourses,englishSectors} from "@/lib/english-content";
import {englishArticles,englishProjects,englishTerms} from "@/lib/english-parity";
const siteUrl="https://siteshahab.vercel.app";
const heroImage=siteUrl+"/fardachi-hotel-hero.webp";
export default function sitemap():MetadataRoute.Sitemap{
 return [
  {url:siteUrl,changeFrequency:"weekly",priority:1,images:[heroImage]},
  {url:siteUrl+"/hotel-management",changeFrequency:"monthly",priority:.97,images:[heroImage]},
  {url:siteUrl+"/industry",changeFrequency:"weekly",priority:.95,images:[heroImage]},
  {url:siteUrl+"/digital-marketing",changeFrequency:"weekly",priority:.96,images:[heroImage]},
  {url:siteUrl+"/crm",changeFrequency:"weekly",priority:.93,images:[heroImage]},
  {url:siteUrl+"/about",changeFrequency:"yearly",priority:.5},
  {url:siteUrl+"/contact",changeFrequency:"yearly",priority:.5},
  ...sectorGuides.map(s=>({url:siteUrl+"/industry/"+s.slug,changeFrequency:"monthly" as const,priority:.85,images:[heroImage]})),
  {url:siteUrl+"/knowledge",changeFrequency:"weekly",priority:.9,images:[heroImage]},
  {url:siteUrl+"/news",changeFrequency:"daily",priority:.85},
  {url:siteUrl+"/projects",changeFrequency:"monthly",priority:.85},
  ...projectGuides.map(p=>({url:siteUrl+"/projects/"+p.slug,changeFrequency:"monthly" as const,priority:.8})),
  {url:siteUrl+"/glossary",changeFrequency:"monthly",priority:.8},
  ...terms.map(t=>({url:siteUrl+"/glossary/"+t.slug,changeFrequency:"monthly" as const,priority:.65})),
  {url:siteUrl+"/calculations",changeFrequency:"monthly",priority:.8},
  {url:siteUrl+"/newsletter",changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/assistant",changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/courses",changeFrequency:"weekly",priority:.8},
  {url:siteUrl+"/software",changeFrequency:"monthly",priority:.8},
  {url:siteUrl+"/en",changeFrequency:"weekly",priority:1,images:[heroImage]},
  {url:siteUrl+"/en/about",changeFrequency:"yearly",priority:.5},
  {url:siteUrl+"/en/contact",changeFrequency:"yearly",priority:.5},
  {url:siteUrl+"/en/newsletter",changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/en/hotel-management",changeFrequency:"monthly",priority:.9},
  {url:siteUrl+"/en/industry",changeFrequency:"weekly",priority:.85},
  ...englishSectors.map(s=>({url:siteUrl+"/en/industry/"+s.slug,changeFrequency:"monthly" as const,priority:.8,images:[heroImage]})),
  {url:siteUrl+"/en/digital-marketing",changeFrequency:"weekly",priority:.8},
  {url:siteUrl+"/en/crm",changeFrequency:"weekly",priority:.8},
  {url:siteUrl+"/en/knowledge",changeFrequency:"weekly",priority:.8},
  ...englishArticles.map(a=>({url:siteUrl+"/en/knowledge/"+a.slug,changeFrequency:"monthly" as const,priority:.75,images:[heroImage]})),
  {url:siteUrl+"/en/news",changeFrequency:"daily",priority:.75},
  {url:siteUrl+"/en/projects",changeFrequency:"monthly",priority:.8},
  ...englishProjects.map(p=>({url:siteUrl+"/en/projects/"+p.slug,changeFrequency:"monthly" as const,priority:.75})),
  {url:siteUrl+"/en/software",changeFrequency:"monthly",priority:.8},
  {url:siteUrl+"/en/courses",changeFrequency:"weekly",priority:.75},
  ...Object.keys(englishCourses).map(slug=>({url:siteUrl+"/en/courses/"+slug,changeFrequency:"monthly" as const,priority:.65})),
  {url:siteUrl+"/en/glossary",changeFrequency:"monthly",priority:.7},
  ...englishTerms.map(t=>({url:siteUrl+"/en/glossary/"+t.slug,changeFrequency:"monthly" as const,priority:.6})),
  {url:siteUrl+"/en/calculations",changeFrequency:"monthly",priority:.7},
  {url:siteUrl+"/en/assistant",changeFrequency:"monthly",priority:.6},

  ...industryArticles.map(a=>({url:siteUrl+"/knowledge/"+a.slug,changeFrequency:"monthly" as const,priority:.8,images:[heroImage]})),
  ...courses.map(c=>({url:siteUrl+"/courses/"+c.slug,lastModified:new Date(c.updatedAt),changeFrequency:"monthly" as const,priority:.65}))
 ];
}
