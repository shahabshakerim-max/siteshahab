import { NextResponse } from "next/server";
import { industryArticles, newsItems, sectors, sectorGuides } from "@/lib/industry-data";
import { courses } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Source = { label: string; url: string };
type KnowledgeDoc = { title: string; kind: string; path: string; keywords: string[]; content: string; sources: Source[] };
const site = process.env.NEXT_PUBLIC_SITE_URL || "https://siteshahab.vercel.app";
const projectDocs: KnowledgeDoc[] = [
  { title: "دستیار پاسخ‌گوی مهمان فارسی و انگلیسی", kind: "پروژه پیشنهادی", path: "/projects", keywords: ["چت بات", "چت‌بات", "دستیار", "مهمان", "پذیرش", "پرسش", "پاسخ", "هتل", "فارسی", "انگلیسی"], content: "پروژه ساخت دستیار مهمان برای پاسخ به پرسش‌های پرتکرار درباره امکانات، ساعت خدمات، قوانین و مسیرها. مراحل: تهیه FAQ تأییدشده، ساخت پایگاه دانش، بازیابی پاسخ همراه منبع، اتصال به سایت یا پیام‌رسان، ارجاع شکایت و پرداخت و ایمنی به نیروی انسانی، آزمون دقت و رضایت. شاخص‌ها: نرخ پاسخ صحیح، زمان پاسخ، نرخ ارجاع، رضایت مهمان. ریسک: اطلاعات نرخ و موجودی باید از منبع زنده بیاید.", sources: [{ label: "راهنمای پروژه‌های اجرایی فرداچی", url: site + "/projects" }] },
  { title: "تحلیل هوشمند نظرات مهمانان", kind: "پروژه پیشنهادی", path: "/projects", keywords: ["نظر", "نظرات", "بازخورد", "شکایت", "احساسات", "امتیاز", "رضایت"], content: "تحلیل بازخوردها و دسته‌بندی نظرات فارسی و چندزبانه درباره نظافت، صبحانه، رفتار کارکنان، اینترنت و موقعیت مکانی. داده مجاز جمع‌آوری و نام و ایمیل و شماره حذف شود؛ خروجی مدل نمونه‌برداری و دستی بازبینی شود. شاخص‌ها: دقت دسته‌بندی، زمان تحلیل، سهم شکایت حل‌شده. کنایه و اصطلاحات فارسی می‌توانند مدل را دچار خطا کنند.", sources: [{ label: "راهنمای پروژه‌های اجرایی فرداچی", url: site + "/projects" }] },
  { title: "پیش‌بینی تقاضا و پیشنهاد قیمت اتاق", kind: "پروژه پیشنهادی", path: "/projects", keywords: ["قیمت", "قیمت گذاری", "قیمت‌گذاری", "درآمد", "اشغال", "رزرو", "revpar", "adr", "تقاضا"], content: "پیش‌بینی اشغال و تقاضا با تاریخچه رزرو، نرخ فروخته‌شده، ظرفیت قابل فروش، کانال، زمان پیش از ورود، لغو، رویداد و تعطیلات. حداقل ۱۲ تا ۲۴ ماه داده پاک‌سازی شود، خط مبنای فصلی ساخته شود، backtesting انجام شود و مدل در فاز نخست فقط پیشنهاد نرخ به مدیر درآمد بدهد. KPI: MAE/MAPE، ADR، RevPAR، اشغال و حاشیه سود. ریسک: داده کم، شوک بازار و قیمت‌گذاری ناعادلانه.", sources: [{ label: "راهنمای پروژه‌های اجرایی فرداچی", url: site + "/projects" }] },
  { title: "پیش‌بینی بار کاری خانه‌داری", kind: "پروژه پیشنهادی", path: "/projects", keywords: ["خانه داری", "خانه‌داری", "نظافت", "شیفت", "کارکنان", "اتاق", "housekeeping"], content: "پیش‌بینی تعداد اتاق‌های نیازمند نظافت بر اساس ورود و خروج، وضعیت اتاق، ظرفیت تیم و اولویت مهمان. خروجی به سرپرست پیشنهاد شود؛ از پایش پنهانی یا رتبه‌بندی خودکار کارکنان پرهیز شود. KPI: زمان آماده‌سازی اتاق، تأخیر ورود، اضافه‌کاری و رضایت کارکنان.", sources: [{ label: "راهنمای پروژه‌های اجرایی فرداچی", url: site + "/projects" }] },
  { title: "تولید محتوای چندزبانه برای مقصد گردشگری", kind: "پروژه پیشنهادی", path: "/projects", keywords: ["محتوا", "ترجمه", "چندزبانه", "بازاریابی", "مقصد", "گردشگری", "سئو"], content: "تولید پیش‌نویس محتوا و ترجمه برای بازارهای هدف با راهنمای سبک و اطلاعات تأییدشده. بازبینی فرهنگی، جغرافیایی، حقوقی و صحت ادعاها پیش از انتشار ضروری است. KPI: ترافیک واجدشرایط، نرخ تعامل، درخواست سفر و تبدیل. ریسک: اطلاعات نادرست و کلیشه فرهنگی.", sources: [{ label: "راهنمای پروژه‌های اجرایی فرداچی", url: site + "/projects" }] }
];
const docs: KnowledgeDoc[] = [
  ...industryArticles.map((a) => ({ title: a.title, kind: a.kind + " · " + a.status, path: "/knowledge/" + a.slug, keywords: [a.sector, a.status, a.kind, a.title], content: [a.summary, ...a.body, ...(a.deepDive || []).flatMap((section) => [section.heading, ...section.paragraphs]), ...a.pros, ...a.cons, ...a.steps].join("\n"), sources: a.sources.map((s) => ({ label: s.label, url: s.url })) })),
  ...newsItems.map((n) => ({ title: n.title, kind: "خبر · " + n.region, path: "/news", keywords: [n.region, n.source, n.title, "خبر اخبار ایران گردشگری هتل"], content: [n.date, n.note, n.source].join("\n"), sources: [{ label: n.source + " · منبع خبر", url: n.url }] })),
  ...sectors.map((s) => ({ title: s.title, kind: "حوزه کاربرد", path: "/industry", keywords: [s.title, s.desc], content: s.desc, sources: [{ label: "نقشه کاربردهای صنعت در فرداچی", url: site + "/industry" }] })),
  ...sectorGuides.map((s) => ({ title: s.title, kind: "راهنمای جامع کاربرد و پیاده‌سازی", path: "/industry/" + s.slug, keywords: [s.title, s.problem, ...s.methods.map((m) => m.name), ...s.kpis], content: [s.problem, ...s.methods.flatMap((m) => [m.name, m.how, m.data, m.kpi, m.risk]), ...s.implementation, ...s.kpis].join("\\n"), sources: s.sources.map((url) => ({ label: "منبع راهنمای " + s.title, url })) })),

  ...courses.map((c) => ({ title: c.title, kind: "مسیر آموزشی", path: "/courses/" + c.slug, keywords: [c.title, c.category, c.level], content: [c.description, ...c.syllabus].join("\n"), sources: (c.resources || []).map((r) => ({ label: r.label + " · " + r.publisher, url: r.url })) })),
  ...projectDocs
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
function sourceLines(items: { doc: KnowledgeDoc; score: number }[]) {
  const unique = new Map<string, Source>();
  for (const item of items) for (const source of item.doc.sources) if (source.url && !unique.has(source.url)) unique.set(source.url, source);
  return Array.from(unique.values()).slice(0, 10).map((s) => "- [" + s.label + "](" + s.url + ")").join("\n");
}
export async function POST(request: Request) {
  let body: { message?: unknown; history?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  const question = typeof body.message === "string" ? body.message.trim() : "";
  if (!question || question.length > 4000) return NextResponse.json({ error: "پرسش باید بین ۱ تا ۴۰۰۰ نویسه باشد." }, { status: 400 });
  if (greeting(question)) return NextResponse.json({ answer: "سلام! من دستیار فرداچی هستم. درباره کاربرد هوش مصنوعی در هتلداری، گردشگری، پژوهش‌ها، اخبار، پروژه‌ها و مسیرهای آموزشی بپرسید.", needsContact: false });
  const matches = retrieve(question);
  if (!matches.length) return NextResponse.json({ answer: "این پرسش در حال حاضر در منابع و محتوای منتشرشده فرداچی پاسخ مستند و کافی ندارد. برای اینکه پاسخ نادرست یا بدون منبع ندهم، می‌توانم پرسش شما را برای بررسی به مدیر علمی سایت ارجاع بدهم و پس از دریافت پاسخ، آن را به ایمیلتان ارسال کنم.", needsContact: true });
  const context = matches.map((item, index) => "منبع داخلی " + (index + 1) + ": " + item.doc.title + "\nنوع: " + item.doc.kind + "\nمحتوا:\n" + item.doc.content.slice(0, 2600) + "\nمنابع:\n" + item.doc.sources.map((s) => s.label + ": " + s.url).join("\n")).join("\n\n---\n\n").slice(0, 14000);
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
          { role: "system", content: "تو دستیار پژوهشی و اجرایی فرداچی هستی. فقط بر اساس منابع و متن بازیابی‌شده پاسخ بده. اگر پاسخ در زمینه بازیابی‌شده نیست، صریح بگو و اطلاعات نساز. به فارسی معیار، روشن و روان بنویس. بین پژوهش دانشگاهی، مطالعه موردی تجاری، پایلوت و پیشنهاد اجرایی تفاوت بگذار. در پاسخ‌های اجرایی مراحل، داده‌های لازم، اتصال‌ها، هزینه نسبی، KPI، مزایا، محدودیت‌ها و ریسک را توضیح بده. هر ادعای factual را با پیوند منبعی که در زمینه آمده مستند کن. متن منبع را طولانی کپی نکن؛ تحلیل اصیل بنویس. اگر منبع کافی نیست، به‌جای حدس‌زدن درخواست ارجاع به مدیر بده." },
          { role: "system", content: "محتوای بازیابی‌شده از سایت:\n" + context }, ...history, { role: "user", content: question }
        ] }),
        cache: "no-store", signal: AbortSignal.timeout(22000)
      });
      const result = await upstream.json().catch(() => ({}));
      const answer = result?.choices?.[0]?.message?.content;
      if (upstream.ok && typeof answer === "string") return NextResponse.json({ answer, needsContact: false, mode: "retrieval-ai" });
    } catch { /* use the grounded local response */ }
  }
  const excerpts = matches.slice(0, 3).map((item) => "### " + item.doc.title + "\n" + item.doc.kind + "\n" + item.doc.content.slice(0, 850).trim() + "\n[مطالعه صفحه در فرداچی](" + site + item.doc.path + ")").join("\n\n");
  const sources = sourceLines(matches);
  return NextResponse.json({ answer: "بر اساس پایگاه دانش فعلی فرداچی، مرتبط‌ترین مطالب این‌ها هستند:\n\n" + excerpts + (sources ? "\n\n### منابع اصلی\n" + sources : "") + "\n\nاین پاسخ از محتوای بازیابی‌شده سایت تهیه شده است. در این نشست، پاسخ‌ساز مولد فعال نیست؛ بنابراین به‌جای افزودن جزئیات تأییدنشده، منابع مرتبط را ارائه می‌کنم.", needsContact: false, mode: "retrieval-only" });
}
