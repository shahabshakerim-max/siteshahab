import type {MetadataRoute} from "next";
import {courses} from "@/lib/data";
import {industryArticles,sectorGuides} from "@/lib/industry-data";
const siteUrl="https://siteshahab.vercel.app";
const lobbyImage="https://images.unsplash.com/photo-1796364563230-4ccb2e289e60?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000";
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date();
 return [
  {url:siteUrl,lastModified:now,changeFrequency:"weekly",priority:1,images:[lobbyImage]},
  {url:siteUrl+"/industry",lastModified:now,changeFrequency:"weekly",priority:.95,images:[lobbyImage]},
  ...sectorGuides.map(s=>({url:siteUrl+"/industry/"+s.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.85})),
  {url:siteUrl+"/knowledge",lastModified:now,changeFrequency:"weekly",priority:.9,images:[lobbyImage]},
  {url:siteUrl+"/news",lastModified:now,changeFrequency:"daily",priority:.85},
  {url:siteUrl+"/projects",lastModified:now,changeFrequency:"monthly",priority:.85},
  {url:siteUrl+"/newsletter",lastModified:now,changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/assistant",lastModified:now,changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/courses",lastModified:now,changeFrequency:"weekly",priority:.8},
  ...industryArticles.map(a=>({url:siteUrl+"/knowledge/"+a.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.8,images:[lobbyImage]})),
  ...courses.map(c=>({url:siteUrl+"/courses/"+c.slug,lastModified:new Date(c.updatedAt),changeFrequency:"monthly" as const,priority:.65}))
 ];
}
