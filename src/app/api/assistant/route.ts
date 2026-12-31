import { NextResponse } from "next/server";
import { industryArticles, newsItems, sectors, sectorGuides } from "@/lib/industry-data";
import { courses } from "@/lib/data";
import { courseLessons } from "@/lib/course-lessons";
import { projectGuides } from "@/lib/project-guides";
import { terms } from "@/lib/glossary";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Source = { label: string; url: string };
type KnowledgeDoc = { title: string; kind: string; path: string; keywords: string[]; content: string; sources: Source[] };
const site = process.env.NEXT_PUBLIC_SITE_URL || "https://siteshahab.vercel.app";
const projectDocs: KnowledgeDoc[] = projectGuides.map((p) => ({
 title:p.title,kind:"راهنمای اجرای پروژه",path:"/projects/"+p.slug,
 keywords:[p.title,p.category,p.summary,...p.suitableFor,...p.data],
 content:[p.summary,p.problem,p.outcome,...p.prerequisites,...p.data,...p.tools,...p.roles,...p.steps.flatMap(s=>[s.title,s.detail,s.example]),...p.metrics.flatMap(m=>[m.name,m.meaning]),...p.risks,p.budgetStart].join("\n"),
 sources:[{label:"راهنمای گام‌به‌گام فرداچی",url:site+"/projects/"+p.slug}]
}));
const docs: KnowledgeDoc[] = [
  ...industryArticles.map((a) => ({ title: a.title, kind: a.kind + " · " + a.status, path: "/knowledge/" + a.slug, keywords: [a.sector, a.status, a.kind, a.title], content: [a.summary, ...a.body, ...(a.deepDive || []).flatMap((section) => [section.heading, ...section.paragraphs]), ...a.pros, ...a.cons, ...a.steps].join("\n"), sources: a.sources.map((s) => ({ label: s.label, url: s.url })) })),
  ...newsItems.map((n) => ({ title: n.title, kind: "خبر · " + n.region, path: "/news", keywords: [n.region, n.source, n.title, "خبر اخبار ایران گردشگری هتل"], content: [n.date, n.note, n.source].join("\n"), sources: [{ label: n.source + " · منبع خبر", url: n.url }] })),
  ...sectors.map((s) => ({ title: s.title, kind: "حوزه کاربرد", path: "/industry", keywords: [s.title, s.desc], content: s.desc, sources: [{ label: "نقشه کاربردهای صنعت در فرداچی", url: site + "/industry" }] })),
  ...sectorGuides.map((s) => ({ title: s.title, kind: "راهنمای جامع کاربرد و پیاده‌سازی", path: "/industry/" + s.slug, keywords: [s.title, s.problem, ...s.methods.map((m) => m.name), ...s.kpis], content: [s.problem, ...s.methods.flatMap((m) => [m.name, m.how, m.data, m.kpi, m.risk]), ...s.implementation, ...s.kpis].join("\n"), sources: s.sources.map((url) => ({ label: "منبع راهنمای " + s.title, url })) })),

  ...courses.map((c) => ({ title: c.title, kind: "مسیر آموزشی", path: "/courses/" + c.slug, keywords: [c.title, c.category, c.level], content: [c.description, ...c.syllabus, ...(courseLessons[c.slug] || []).flatMap((lesson) => [lesson.title, lesson.explanation, lesson.hotelExample, lesson.exercise])].join("\n"), sources: (c.resources || []).map((r) => ({ label: r.label + " · " + r.publisher, url: r.url })) })),
  ...projectDocs,
  ...terms.map((t)=>({title:t.fa+" ("+t.en+")",kind:"واژه‌نامه هتلداری",path:"/glossary/"+t.slug,keywords:[t.fa,t.en,t.category],content:[t.definition,t.example].join("\n"),sources:[{label:"واژه‌نامه فرداچی",url:site+"/glossary/"+t.slug}]}))
];
const stopWords = new Set(["هوش", "مصنوعی", "برای", "چطور", "چگونه", "چیست", "است", "هست", "شود", "کنم", "کنیم", "می", "از", "به", "در", "با", "را", "و", "یا", "یک", "این", "آن", "چه", "روی", "درباره", "من", "ما", "شما", "لطفا", "لطفاً", "میشه", "میشود", "آیا", "the", "and", "for", "how", "what", "with"]);
function normalize(value: string) {
  return value.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/ۀ/g, "ه").replace(/ة/g, "ه").replace(/[\u064B-\u065F\u0670]/g, "").replace(/‌/g, " ");
}
function tokens(value: string) {
  return normalize(value).match(/[\p{L}\p{N}]+/gu)?.filter((t) => t.length > 1 && !stopWords.has(t)) || [];
}
function retrieve(question: string) {
  const queryTokens = Array.from(new Set(tokens(question)));
  if (!queryTokens.length) return [];
  return docs.map((doc) => {
    const title = normalize(doc.title); const keywords = normalize(doc.keywords.join(" ")); const content = normalize(doc.content);
    let points = 0;
    for (const token of queryTokens) {
      if (title.includes(token)) points += 3;
      else if (keywords.includes(token)) points += 2;
      else if (content.includes(token)) points += 1;
    }
    return { doc, score: points / (queryTokens.length * 3) };
  }).filter((item) => item.score >= 0.16).sort((a, b) => b.score - a.score).slice(0, 5);
}
function greeting(question: string) {
  return /^(سلام|درود|وقت بخیر|hi|hello|خسته نباشید)[!.؟\s]*$/i.test(question.trim());
}
export async function POST(request: Request) {
  let body: { message?: unknown; history?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  const question = typeof body.message === "string" ? body.message.trim() : "";
  if (!question || question.length > 4000) return NextResponse.json({ error: "پرسش باید بین ۱ تا ۴۰۰۰ نویسه باشد." }, { status: 400 });
  const isEnglish = (question.match(/[A-Za-z]/g)?.length ?? 0) > (question.match(/[\u0600-\u06FF]/g)?.length ?? 0);\n  if (greeting(question)) return NextResponse.json({ answer: isEnglish ? "Hello! I’m the Fardachi assistant. Ask about AI in hotels, hospitality, tourism, research, news, projects and learning paths." : "سلام! من دستیار فرداچی هستم. درباره کاربرد هوش مصنوعی در هتلداری، گردشگری، پژوهش‌ها، اخبار، پروژه‌ها و مسیرهای آموزشی بپرسید.", needsContact: false });
  const matches = retrieve(question);
  if (!matches.length) return NextResponse.json({ answer: isEnglish ? "Fardachi does not currently have enough documented information to answer this question reliably. I can refer it for review rather than guess." : "این پرسش در حال حاضر در منابع و محتوای منتشرشده فرداچی پاسخ مستند و کافی ندارد. برای اینکه پاسخ نادرست یا بدون منبع ندهم، می‌توانم پرسش شما را برای بررسی به مدیر علمی سایت ارجاع بدهم و پس از دریافت پاسخ، آن را به ایمیلتان ارسال کنم.", needsContact: true });
  const localizedPath = (path: string) => isEnglish ? (path.startsWith("/en/") ? path : "/en" + path) : path;\n  const context = matches.map((item, index) => "منبع داخلی " + (index + 1) + ": " + item.doc.title + "\nنوع: " + item.doc.kind + "\nمحتوا:\n" + item.doc.content.slice(0, 2600) + "\nمنابع:\n" + item.doc.sources.map((s) => s.label + ": " + s.url).join("\n")).join("\n\n---\n\n").slice(0, 14000);
  const history = Array.isArray(body.history) ? body.history.slice(-6).filter((item): item is { role: "user" | "assistant"; content: string } =>
    !!item && typeof item === "object" && ((item as { role?: unknown }).role === "user" || (item as { role?: unknown }).role === "assistant") &&
    typeof (item as { content?: unknown }).content === "string" && (item as { content: string }).content.length <= 1800
  ) : [];
  const apiKey = process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
        body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.2, messages: [
          { role: "system", content: isEnglish ? "You are the Fardachi hospitality AI guide. Answer in clear, natural English for hotel and tourism professionals. Start with the direct answer, then explain only the necessary details in concise paragraphs. Define specialist terms in plain language. For practical recommendations, state where to start, who should own the task and what data is required. Use only the retrieved content; never invent facts, figures, software capabilities or sources. Clearly distinguish published research, documented deployment, pilot and proposed guidance. If evidence is incomplete, say what is unknown and refer the question for review. Use relevant links supplied separately. Keep the answer self-contained and useful without unnecessary length." : "تو «راهنمای هتل» فرداچی هستی؛ مثل یک همکار باتجربه و خوش‌برخورد با مدیر یا کارمند هتل حرف بزن. فارسی طبیعی و محاوره‌ایِ محترمانه بنویس؛ نه اداری، نه کتابی و نه شبیه گزارش ربات. پاسخ را با جواب اصلی شروع کن، اصطلاح تخصصی را ساده معنی کن و برای پیشنهاد اجرایی بگو از کجا شروع کنند، چه کسی مسئول باشد و چه داده‌ای لازم است. فقط بر اساس محتوای بازیابی‌شده پاسخ بده و هیچ واقعیت، عدد، قابلیت نرم‌افزار یا منبعی را حدس نزن. بین پژوهش منتشرشده، اجرای واقعی، پایلوت و پیشنهاد تفاوت روشن بگذار. اگر پاسخ کامل در منابع نیست، صادقانه بگو کدام بخش مشخص نیست. پاسخ را خودبسنده و مفید بده، اما بی‌جهت طولانی نکن." },
          { role: "system", content: "محتوای بازیابی‌شده از سایت:\n" + context }, ...history, { role: "user", content: question }
        ] }),
        cache: "no-store", signal: AbortSignal.timeout(22000)
      });
      const result = await upstream.json().catch(() => ({}));
      const answer = result?.choices?.[0]?.message?.content;
      if (upstream.ok && typeof answer === "string") return NextResponse.json({ answer, needsContact: false, mode: "retrieval-ai", links: matches.slice(0,4).map(x=>({title:x.doc.title,url:localizedPath(x.doc.path),kind:x.doc.kind})) });
    } catch { /* use the grounded local response */ }
  }
  const excerpts = matches.slice(0, 3).map((item) => item.doc.content.slice(0, 620).trim()).filter(Boolean);
  const answer = isEnglish
    ? (excerpts.length === 1
      ? "Based on the Fardachi material available: " + excerpts[0] + "\n\nOpen the related page below for more context."
      : "I found several related Fardachi resources. The available material indicates:\n\n" + excerpts.join("\n\n") + "\n\nOpen the related pages below for more detail.")
    : (excerpts.length === 1
      ? "تا جایی که در مطالب فرداچی ثبت شده، " + excerpts[0] + "\n\nاگر بخواهی، صفحه مرتبط را هم از بخش پیوندهای پایین باز کن؛ توضیحات کامل‌تر آنجاست."
      : "برای این موضوع چند مطلب مرتبط در فرداچی پیدا کردم. خلاصه چیزی که از محتوای سایت می‌شود گفت این است:\n\n" + excerpts.join("\n\n") + "\n\nبرای جزئیات و مثال‌های بیشتر، صفحه‌های مرتبط را از پیوندهای پایین باز کن.");
  return NextResponse.json({ links: matches.slice(0,4).map(x=>({title:x.doc.title,url:localizedPath(x.doc.path),kind:x.doc.kind})), answer, needsContact: false, mode: "retrieval-only" });
}
