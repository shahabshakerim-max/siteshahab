import type {MetadataRoute} from "next";
import {courses} from "@/lib/data";
import {industryArticles} from "@/lib/industry-data";
const siteUrl="https://siteshahab.vercel.app";
const lobbyImage="https://images.unsplash.com/photo-1796364563230-4ccb2e289e60?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000";
const receptionImage="https://images.unsplash.com/photo-1763560705345-5aed55f99c8f?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000";
const loungeImage="https://images.unsplash.com/photo-1767395523555-c44546bea0f0?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000";
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date();
 return [
  {url:siteUrl,lastModified:now,changeFrequency:"weekly",priority:1,images:[lobbyImage,receptionImage,loungeImage]},
  {url:siteUrl+"/industry",lastModified:now,changeFrequency:"weekly",priority:.95,images:[lobbyImage]},
  {url:siteUrl+"/knowledge",lastModified:now,changeFrequency:"weekly",priority:.9,images:[loungeImage]},
  {url:siteUrl+"/news",lastModified:now,changeFrequency:"daily",priority:.85},
  {url:siteUrl+"/projects",lastModified:now,changeFrequency:"monthly",priority:.85},
  {url:siteUrl+"/newsletter",lastModified:now,changeFrequency:"monthly",priority:.5},
  {url:siteUrl+"/courses",lastModified:now,changeFrequency:"weekly",priority:.8},
  ...industryArticles.map(a=>({url:siteUrl+"/knowledge/"+a.slug,lastModified:now,changeFrequency:"monthly" as const,priority:.8,images:[loungeImage]})),
  ...courses.map(c=>({url:siteUrl+"/courses/"+c.slug,lastModified:new Date(c.updatedAt),changeFrequency:"monthly" as const,priority:.65}))
 ];
}
