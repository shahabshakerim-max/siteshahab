"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, CircleHelp, ClipboardCheck, Code2, Lightbulb, RotateCcw, Target } from "lucide-react";

type Question = { question: string; options: string[]; answer: number; explanation: string };
type Props = { slug: string; title: string; syllabus: string[] };

const questionBank: Record<string, Question[]> = {
  "ai-basics": [
    { question: "یادگیری ماشین چه نسبتی با هوش مصنوعی دارد؟", options: ["شاخه‌ای از هوش مصنوعی است", "کاملاً مستقل از AI است", "فقط برای ساخت تصویر است"], answer: 0, explanation: "یادگیری ماشین یکی از رویکردهای مهم در حوزه گسترده‌تر هوش مصنوعی است." },
    { question: "چرا باید پاسخ مدل زبانی را راستی‌آزمایی کرد؟", options: ["چون همیشه به اینترنت وصل است", "چون ممکن است پاسخ نادرست اما قانع‌کننده بسازد", "چون فقط فارسی را اشتباه می‌فهمد"], answer: 1, explanation: "مدل ممکن است اطلاعات نادرست یا ساختگی تولید کند؛ منبع معتبر و آزمون لازم است." },
    { question: "کدام مورد نمونه‌ای از ارزیابی مسئولانه است؟", options: ["پذیرفتن همه پاسخ‌ها", "انتشار داده خصوصی برای تست", "بررسی دقت، سوگیری و محدودیت‌ها"], answer: 2, explanation: "ارزیابی باید کیفیت، ریسک، سوگیری و محدودیت‌های کاربرد را در نظر بگیرد." }
  ],
  "prompt-engineering": [
    { question: "کدام پرامپت معمولاً خروجی قابل‌کنترل‌تری می‌دهد؟", options: ["یه چیزی بنویس", "هدف، زمینه، محدودیت و قالب خروجی را مشخص می‌کند", "فقط از مدل می‌خواهد خلاق باشد"], answer: 1, explanation: "تعریف هدف، زمینه و قالب، ابهام را کاهش می‌دهد." },
    { question: "Few-shot prompting یعنی چه؟", options: ["دادن چند نمونه از ورودی و خروجی مطلوب", "کوتاه کردن همه درخواست‌ها", "اجرای مدل بدون ورودی"], answer: 0, explanation: "در چندنمونه‌ای، چند مثال برای نشان دادن الگوی مورد انتظار ارائه می‌شود." },
    { question: "برای سنجش بهترشدن یک پرامپت چه کنیم؟", options: ["فقط یک بار امتحان کنیم", "صرفاً طول پرامپت را زیاد کنیم", "روی مجموعه‌ای از نمونه‌ها با معیار ثابت مقایسه کنیم"], answer: 2, explanation: "آزمون تکرارپذیر با معیار ثابت، مقایسه منصفانه‌تری ایجاد می‌کند." }
  ],
  "ai-agents": [
    { question: "چه چیزی یک عامل را از گفت‌وگوی ساده متمایز می‌کند؟", options: ["فقط پاسخ‌های طولانی‌تر", "توانایی انتخاب و اجرای ابزار در یک حلقه هدف‌محور", "داشتن نام اختصاصی"], answer: 1, explanation: "عامل می‌تواند وضعیت را بررسی کند، اقدام انتخاب کند و نتیجه ابزار را دنبال کند." },
    { question: "چرا ابزارهای عامل باید محدود و مجوزدار باشند؟", options: ["برای کاهش ریسک اقدام ناخواسته و دسترسی بیش از حد", "برای افزایش طول مکالمه", "چون مدل بدون ابزار کار نمی‌کند"], answer: 0, explanation: "اصل حداقل دسترسی، دامنه خسارت خطا یا سوءاستفاده را محدود می‌کند." },
    { question: "کدام معیار برای ارزیابی عامل مناسب‌تر است؟", options: ["تعداد کلمات پاسخ", "رنگ رابط کاربری", "نرخ موفقیت وظیفه، خطا و هزینه اجرا"], answer: 2, explanation: "موفقیت وظیفه، قابلیت اطمینان، هزینه و ایمنی معیارهای عملی‌اند." }
  ],
  "mcp-context": [
    { question: "MCP در درجه اول چه مسئله‌ای را حل می‌کند؟", options: ["استانداردسازی اتصال مدل‌ها به ابزارها و منابع", "فشرده‌سازی تصویر", "جایگزینی کامل پایگاه داده"], answer: 0, explanation: "MCP یک پروتکل باز برای اتصال برنامه‌های مدل‌محور به ابزارها و منابع است." },
    { question: "مهندسی زمینه چه هدفی دارد؟", options: ["دادن تمام داده‌ها به مدل", "سازمان‌دهی اطلاعات مرتبط برای تصمیم بهتر عامل", "حذف همه دستورالعمل‌ها"], answer: 1, explanation: "زمینه مناسب، مرتبط و به‌اندازه، خطا و اتلاف را کم می‌کند." },
    { question: "کدام اصل امنیتی مهم است؟", options: ["اعطای دسترسی مدیر به همه ابزارها", "ذخیره کلیدها در کد مرورگر", "حداقل دسترسی و تأیید برای عملیات حساس"], answer: 2, explanation: "مجوز حداقلی و تأیید انسانی برای عملیات پرریسک ضروری است." }
  ],
  "machine-learning": [
    { question: "چرا داده را به آموزش و آزمون تقسیم می‌کنیم؟", options: ["برای سنجش عملکرد روی داده دیده‌نشده", "برای زیاد کردن تعداد ستون‌ها", "برای حذف نیاز به ارزیابی"], answer: 0, explanation: "مجموعه آزمون تخمینی از تعمیم مدل روی داده جدید می‌دهد." },
    { question: "بیش‌برازش چیست؟", options: ["مدل خیلی ساده است", "مدل داده آموزش را بیش از حد یاد می‌گیرد و تعمیم ضعیفی دارد", "داده‌ها مرتب شده‌اند"], answer: 1, explanation: "در بیش‌برازش، عملکرد آموزش خوب اما عملکرد داده جدید ضعیف است." },
    { question: "کدام کار نشت داده ایجاد می‌کند؟", options: ["جدا نگه داشتن آزمون", "ارزیابی با داده مستقل", "استفاده از اطلاعات آزمون هنگام آموزش یا انتخاب مدل"], answer: 2, explanation: "اطلاعات آزمون نباید وارد فرایند آموزش و انتخاب مدل شود." }
  ]
};

const projects: Record<string, string> = {
  "ai-basics": "یک مسئله واقعی از کار یا زندگی انتخاب کن. مشخص کن AI کجا کمک می‌کند، چه داده‌ای لازم است، چه خطری وجود دارد و خروجی را چگونه راستی‌آزمایی می‌کنی.",
  "ai-productivity": "یک گردش‌کار تکراری مثل خلاصه‌سازی گزارش بساز؛ ورودی، دستور، قالب خروجی و چک‌لیست کنترل کیفیت را مستند کن.",
  "prompt-engineering": "برای یک کار مشخص سه نسخه پرامپت طراحی کن، آن‌ها را روی پنج ورودی یکسان بسنج و نسخه برتر را با دلیل انتخاب کن.",
  "chatgpt": "یک فرایند تحقیق طراحی کن که پرسش، منابع، خلاصه و بخش راستی‌آزمایی خروجی را از هم جدا کند.",
  "claude-gemini": "یک مجموعه پرسش یکسان را در دو دستیار اجرا کن و کیفیت، استناد، محدودیت و سهولت استفاده را با معیار ثابت مقایسه کن.",
  "ai-image-video": "برای یک موضوع واحد، brief تولید تصویر و ویدئو بنویس و حقوق محتوا، رضایت و برچسب‌گذاری خروجی را بررسی کن.",
  "python-ai": "یک فایل داده کوچک را با پایتون بخوان، پاک‌سازی کن و سه نتیجه قابل توضیح از آن استخراج کن.",
  "machine-learning": "یک مسئله طبقه‌بندی ساده را تعریف کن، baseline بساز، داده را جدا کن و معیارهای ارزیابی را گزارش بده.",
  "deep-learning": "یک مدل کوچک تصویر یا متن را آموزش بده و اثر یک تغییر در داده یا ابرپارامتر را اندازه‌گیری کن.",
  "llm-apps": "یک نمونه پرسش‌وپاسخ روی چند سند بساز و کیفیت بازیابی، پاسخ و ارجاع به منبع را ارزیابی کن.",
  "ai-agents": "عاملی طراحی کن که یک وظیفه محدود را با دو ابزار مجاز انجام دهد و برای اقدام حساس تأیید بگیرد.",
  "mcp-context": "یک منبع داده آزمایشی را از طریق MCP در اختیار یک کلاینت قرار بده و مجوزهای دسترسی را مستند کن.",
  "ai-ethics": "برای یک کاربرد AI، ماتریس ریسک شامل حریم خصوصی، سوگیری، خطا، نظارت انسانی و راهکار کاهش ریسک بساز."
};

export default function CourseLearningKit({ slug, title, syllabus }: Props) {
  const questions = questionBank[slug] ?? questionBank["ai-basics"];
  const project = projects[slug] ?? "یک مسئله واقعی انتخاب کن، راه‌حل را بساز، نتیجه را با معیار روشن بسنج و محدودیت‌ها را مستند کن.";
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const score = useMemo(() => answers.reduce((sum, answer, index) => sum + (answer === questions[index]?.answer ? 1 : 0), 0), [answers, questions]);
  const complete = answers.length === questions.length;
  return (
    <section className="learning-kit" aria-labelledby="practice-title">
      <div className="kit-heading"><span className="eyebrow">یادگیری فعال</span><h2 id="practice-title">از مطالعه تا مهارت واقعی</h2><p>هر مسیر با هدف روشن، تمرین، سنجش و یک خروجی قابل ارائه کامل می‌شود.</p></div>
      <div className="kit-grid">
        <article className="kit-card">
          <div className="kit-icon"><Target size={21}/></div><h3>خروجی‌های یادگیری</h3>
          <p>در پایان این مسیر باید بتوانی:</p>
          <ul>{syllabus.slice(0, 4).map((item) => <li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul>
        </article>
        <article className="kit-card project-card">
          <div className="kit-icon"><Code2 size={21}/></div><h3>پروژه پایانی پیشنهادی</h3>
          <p>{project}</p>
          <div className="project-deliverable"><Lightbulb size={16}/><span><b>خروجی قابل ارائه:</b> فایل پروژه، توضیح تصمیم‌ها، نتیجه آزمون و محدودیت‌ها.</span></div>
        </article>
      </div>
      <div className="quiz-card">
        <div className="quiz-title"><div><span className="eyebrow">خودسنجی کوتاه</span><h3><CircleHelp size={20}/> سه پرسش برای مرور {title}</h3></div><span className="quiz-count">{answers.length} از {questions.length} پاسخ</span></div>
        {questions.map((item, index) => (
          <fieldset className="quiz-question" key={item.question} disabled={submitted}>
            <legend>{index + 1}. {item.question}</legend>
            <div className="quiz-options">{item.options.map((option, optionIndex) => {
              const selected = answers[index] === optionIndex;
              const correct = submitted && item.answer === optionIndex;
              const wrong = submitted && selected && !correct;
              return <label className={`quiz-option${selected ? " selected" : ""}${correct ? " correct" : ""}${wrong ? " wrong" : ""}`} key={option}>
                <input type="radio" name={`question-${index}`} checked={selected} onChange={() => setAnswers(current => { const next = [...current]; next[index] = optionIndex; return next; })}/>
                <span>{option}</span>{correct && <CheckCircle2 size={16}/>}
              </label>;
            })}</div>
            {submitted && <p className="quiz-explanation">{item.explanation}</p>}
          </fieldset>
        ))}
        <div className="quiz-actions">
          {submitted ? <><strong className="quiz-result">نتیجه: {score} از {questions.length}</strong><button className="button button-outline" type="button" onClick={() => { setAnswers([]); setSubmitted(false); }}><RotateCcw size={16}/> تلاش دوباره</button></> : <button className="button button-dark" type="button" disabled={!complete} onClick={() => setSubmitted(true)}><ClipboardCheck size={17}/> بررسی پاسخ‌ها</button>}
        </div>
      </div>
    </section>
  );
}
