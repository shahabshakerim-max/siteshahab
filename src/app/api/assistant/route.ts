import { NextResponse } from "next/server";
import { industryArticles, newsItems, sectors, sectorGuides } from "@/lib/industry-data";
import { courses } from "@/lib/data";
import { projectGuides } from "@/lib/project-guides";
import { terms } from "@/lib/glossary";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Source = { label: string; url: string };
type KnowledgeDoc = { title: string; kind: string; path: string; keywords: string[]; content: string; sources: Source[] };
const site = process.env.NEXT_PUBLIC_SITE_URL || "https://siteshahab.vercel.app";
const projectDocs: KnowledgeDoc[] = projectGuides.map((p) => ({
  title:p.title, kind:"راهنمای اجرای پروژه", path:"/projects/"+p.slug,
  keywords:[p.title,p.category,p.summary,...p.suitableFor,...p.data],
  content:[p.summary,p.problem,p.outcome,...p.prerequisites,...p.data,...p.tools,...p.roles,...p.steps.flatMap(s=>[s.title,s.detail,s.example]),...p.metrics.flatMap(m=>[m.name,m.meaning]),...p.risks,p.budgetStart].join("\\n"),
  sources:[{label:"راهنمای گام‌به‌گام فرداچی",url:site+"/projects/"+p.slug}]
}));
