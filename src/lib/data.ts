export type Course = {
  slug: string;
  title: string;
  description: string;
  level: string;
  category: string;
  duration: string;
  lessons: number;
  progress?: number;
  color: string;
  icon: string;
  syllabus: string[];
  resources: { label: string; url: string; publisher: string }[];
  updatedAt: string;
};

const reviewedAt = "2026-12-27";

export const courses: Course[] = [
  {
    slug: "ai-basics", title: "مبانی هوش مصنوعی", description: "درک روشن از هوش مصنوعی، یادگیری ماشین، یادگیری عمیق و مدل‌های مولد؛ بدون نیاز به پیش‌زمینه فنی.",
    level: "مبتدی", category: "مبانی", duration: "۴ ساعت", lessons: 10, color: "mint", icon: "✳",
    syllabus: ["هوش مصنوعی چیست و چه مسئله‌هایی را حل می‌کند؟", "تفاوت AI، یادگیری ماشین و یادگیری عمیق", "داده، مدل، آموزش و استنتاج", "مدل‌های زبانی بزرگ و هوش مصنوعی مولد", "توانایی‌ها، محدودیت‌ها و خطاهای مدل‌ها", "ارزیابی پاسخ و راستی‌آزمایی خروجی", "کاربردهای واقعی در کار و زندگی", "حریم خصوصی، سوگیری و استفاده مسئولانه"],
    resources: [
      {label:"AI for Everyone و دوره‌های پایه",publisher:"DeepLearning.AI",url:"https://www.deeplearning.ai/courses/"},
      {label:"هوش مصنوعی برای مبتدیان؛ برنامه ۱۲ هفته‌ای",publisher:"Microsoft",url:"https://microsoft.github.io/AI-For-Beginners/"},
      {label:"CS50 Introduction to AI with Python",publisher:"Harvard",url:"https://cs50.harvard.edu/ai/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "ai-productivity", title: "کاربرد هوش مصنوعی در کار و بهره‌وری", description: "استفاده سنجیده از دستیارهای هوشمند برای تحقیق، نوشتن، تحلیل، برنامه‌ریزی و انجام کارهای روزمره.",
    level: "مبتدی", category: "مهارت کاربردی", duration: "۳ ساعت", lessons: 8, color: "peach", icon: "✧",
    syllabus: ["انتخاب ابزار متناسب با کار", "تحقیق و جمع‌بندی با ارجاع به منبع", "نوشتن، بازنویسی و ترجمه", "تحلیل فایل‌ها و داده‌ها", "ساخت گردش‌کارهای تکرارپذیر", "حفظ محرمانگی و کنترل کیفیت خروجی"],
    resources: [
      {label:"راهنمای رسمی ChatGPT",publisher:"OpenAI",url:"https://help.openai.com/en/"},
      {label:"آموزش‌ها و راهنمای Claude",publisher:"Anthropic",url:"https://support.anthropic.com/"},
      {label:"راهنمای Gemini",publisher:"Google",url:"https://support.google.com/gemini/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "prompt-engineering", title: "مهندسی پرامپت و طراحی دستور", description: "ساخت دستورهای دقیق، تعریف زمینه و محدودیت، تعیین قالب خروجی و ارزیابی پاسخ مدل‌ها.",
    level: "مبتدی تا متوسط", category: "مهارت کاربردی", duration: "۵ ساعت", lessons: 12, color: "lilac", icon: "⌘",
    syllabus: ["اجزای یک پرامپت مؤثر", "هدف، زمینه، نقش و محدودیت‌ها", "نمونه‌دهی و few-shot prompting", "خروجی ساخت‌یافته و قالب‌بندی", "تقسیم مسئله‌های پیچیده به گام‌ها", "پرامپت‌های چندمرحله‌ای", "ارزیابی، آزمون و بهبود پرامپت", "خطاهای رایج و حملات prompt injection"],
    resources: [
      {label:"راهنمای رسمی Prompt Engineering",publisher:"OpenAI",url:"https://platform.openai.com/docs/guides/prompt-engineering"},
      {label:"آموزش مهندسی پرامپت",publisher:"DeepLearning.AI",url:"https://www.deeplearning.ai/short-courses/"},
      {label:"راهنمای باز و تعاملی Prompting",publisher:"Learn Prompting",url:"https://learnprompting.org/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "chatgpt", title: "کار با ChatGPT و ابزارهای OpenAI", description: "شناخت قابلیت‌های ChatGPT و یادگیری اصول استفاده از مستندات رسمی برای قابلیت‌ها و APIهای OpenAI.",
    level: "مبتدی تا متوسط", category: "ابزارها", duration: "۵ ساعت", lessons: 11, color: "mint", icon: "◎",
    syllabus: ["آشنایی با محیط و قابلیت‌های ChatGPT", "گفت‌وگو، زمینه و مدیریت مکالمه", "کار با فایل‌ها و داده‌ها؛ متناسب با پلن و دسترسی", "تحقیق و بررسی منابع", "ساخت GPTها و گردش‌کارها؛ در صورت دسترس بودن", "مبانی API و احراز هویت امن", "طراحی درخواست و مدیریت خطا", "هزینه، محدودیت و حریم خصوصی"],
    resources: [
      {label:"وب‌سایت رسمی ChatGPT",publisher:"OpenAI",url:"https://chatgpt.com/"},
      {label:"مرکز راهنمای ChatGPT",publisher:"OpenAI",url:"https://help.openai.com/en/"},
      {label:"مستندات API و راهنماهای توسعه‌دهندگان",publisher:"OpenAI",url:"https://platform.openai.com/docs/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "claude-gemini", title: "آشنایی با Claude و Gemini", description: "مقایسه کاربردی دستیارهای Anthropic و Google و یادگیری کار با مستندات و مدل‌های رسمی آن‌ها.",
    level: "مبتدی تا متوسط", category: "ابزارها", duration: "۴ ساعت", lessons: 9, color: "peach", icon: "✧",
    syllabus: ["شناخت خانواده محصولات Claude و Gemini", "انتخاب ابزار براساس نوع مسئله", "کار با متن و فایل‌ها براساس قابلیت‌های جاری", "آشنایی با Claude API و Gemini API", "مدیریت کلیدها و محدودیت‌ها", "مقایسه خروجی‌ها با آزمون یکسان", "بررسی تغییرات مدل‌ها در منابع رسمی"],
    resources: [
      {label:"Claude و مستندات رسمی پلتفرم",publisher:"Anthropic",url:"https://platform.claude.com/docs/"},
      {label:"شروع کار با Gemini API",publisher:"Google",url:"https://ai.google.dev/gemini-api/docs"},
      {label:"راهنمای رسمی Gemini",publisher:"Google",url:"https://support.google.com/gemini/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "ai-image-video", title: "تولید تصویر، صدا و ویدئو با هوش مصنوعی", description: "مبانی مدل‌های مولد چندرسانه‌ای، نوشتن توصیف مؤثر و ارزیابی خروجی‌های بصری و صوتی.",
    level: "مبتدی تا متوسط", category: "تولید محتوا", duration: "۶ ساعت", lessons: 13, color: "blue", icon: "▧",
    syllabus: ["مبانی مدل‌های انتشار و تولید تصویر", "ساخت توصیف دقیق برای تصویر", "ترکیب‌بندی، سبک و کنترل خروجی", "ویرایش و تکرارپذیری", "تولید و پردازش صوت", "مبانی تولید ویدئو", "حقوق محتوا، رضایت و برچسب‌گذاری", "پروژه نهایی تولید محتوای چندرسانه‌ای"],
    resources: [
      {label:"مستندات رسمی تولید تصویر OpenAI",publisher:"OpenAI",url:"https://platform.openai.com/docs/guides/images"},
      {label:"آموزش مدل‌های Diffusers",publisher:"Hugging Face",url:"https://huggingface.co/docs/diffusers/index"},
      {label:"مستندات رسمی ابزارها و مدل‌ها",publisher:"Google AI",url:"https://ai.google.dev/gemini-api/docs"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "python-ai", title: "پایتون برای هوش مصنوعی", description: "پایه‌های برنامه‌نویسی پایتون، کار با داده و آماده‌سازی برای ساخت پروژه‌های یادگیری ماشین.",
    level: "مبتدی تا متوسط", category: "برنامه‌نویسی", duration: "۱۲ ساعت", lessons: 20, color: "blue", icon: "⌘",
    syllabus: ["نصب پایتون و محیط توسعه", "متغیرها، نوع داده و عملگرها", "شرط، حلقه و توابع", "ساختارهای داده و مدیریت فایل", "مبانی NumPy و Pandas", "پاک‌سازی و مصورسازی داده", "کار با کتابخانه‌ها و محیط مجازی", "پروژه تحلیل داده کوچک"],
    resources: [
      {label:"مستندات رسمی Python",publisher:"Python Software Foundation",url:"https://docs.python.org/3/tutorial/"},
      {label:"آموزش‌های رسمی PyTorch",publisher:"PyTorch",url:"https://pytorch.org/tutorials/"},
      {label:"مبانی داده و یادگیری ماشین",publisher:"Google",url:"https://developers.google.com/machine-learning/crash-course"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "machine-learning", title: "یادگیری ماشین", description: "از آماده‌سازی داده تا آموزش، ارزیابی و بهبود مدل‌های نظارت‌شده و بدون‌نظارت.",
    level: "متوسط", category: "یادگیری ماشین", duration: "۱۵ ساعت", lessons: 22, color: "lilac", icon: "◈",
    syllabus: ["صورت‌بندی مسئله و شناخت داده", "رگرسیون خطی و لجستیک", "طبقه‌بندی و درخت تصمیم", "یادگیری بدون‌نظارت و خوشه‌بندی", "تقسیم داده و اعتبارسنجی", "معیارهای ارزیابی و ماتریس درهم‌ریختگی", "بیش‌برازش و منظم‌سازی", "مهندسی ویژگی و انتخاب مدل", "پروژه پیش‌بینی با داده واقعی"],
    resources: [
      {label:"Machine Learning Crash Course",publisher:"Google",url:"https://developers.google.com/machine-learning/crash-course"},
      {label:"Machine Learning Specialization",publisher:"DeepLearning.AI / Stanford",url:"https://www.deeplearning.ai/courses/machine-learning-specialization/"},
      {label:"آموزش‌های scikit-learn",publisher:"scikit-learn",url:"https://scikit-learn.org/stable/tutorial/index.html"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "deep-learning", title: "یادگیری عمیق و شبکه‌های عصبی", description: "درک شبکه‌های عصبی، آموزش مدل‌های عمیق و آشنایی با بینایی ماشین و پردازش زبان.",
    level: "پیشرفته", category: "یادگیری عمیق", duration: "۱۸ ساعت", lessons: 24, color: "mint", icon: "⌘",
    syllabus: ["نورون مصنوعی و شبکه چندلایه", "توابع فعال‌سازی و پس‌انتشار", "بهینه‌سازها و تنظیم ابرپارامتر", "شبکه‌های کانولوشنی", "مدل‌های دنباله‌ای و توجه", "ترنسفورمرها در سطح مفهومی", "آموزش و ارزیابی با PyTorch", "پروژه طبقه‌بندی تصویر"],
    resources: [
      {label:"Deep Learning Specialization",publisher:"DeepLearning.AI",url:"https://www.deeplearning.ai/courses/deep-learning-specialization/"},
      {label:"آموزش‌های رسمی PyTorch",publisher:"PyTorch",url:"https://pytorch.org/tutorials/"},
      {label:"Practical Deep Learning for Coders",publisher:"fast.ai",url:"https://course.fast.ai/"},
      {label:"دوره‌های متن‌باز یادگیری ماشین",publisher:"Hugging Face",url:"https://huggingface.co/learn"},
      {label:"برنامه هوش مصنوعی برای مبتدیان",publisher:"Microsoft",url:"https://microsoft.github.io/AI-For-Beginners/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "llm-apps", title: "ساخت اپلیکیشن با مدل‌های زبانی", description: "ساخت برنامه‌های مبتنی بر LLM با API، خروجی ساخت‌یافته، embedding و بازیابی اطلاعات.",
    level: "پیشرفته", category: "توسعه هوش مصنوعی", duration: "۱۴ ساعت", lessons: 18, color: "peach", icon: "⌘",
    syllabus: ["معماری یک اپلیکیشن LLM", "اتصال امن به API", "پیام‌ها، نقش‌ها و مدیریت زمینه", "خروجی ساخت‌یافته و ابزارها", "Embedding و جست‌وجوی معنایی", "مبانی RAG و قطعه‌بندی اسناد", "ارزیابی کیفیت و کاهش خطا", "ثبت رویداد، امنیت و کنترل هزینه", "پروژه پرسش‌وپاسخ روی اسناد"],
    resources: [
      {label:"راهنمای توسعه‌دهندگان OpenAI",publisher:"OpenAI",url:"https://platform.openai.com/docs/"},
      {label:"دوره LLM",publisher:"Hugging Face",url:"https://huggingface.co/learn/llm-course/"},
      {label:"دوره‌های کوتاه توسعه هوش مصنوعی",publisher:"DeepLearning.AI",url:"https://www.deeplearning.ai/short-courses/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "ai-agents", title: "ساخت عامل‌های هوش مصنوعی (AI Agents)", description: "طراحی عامل‌هایی که با مدل زبانی، ابزارها و حلقه تصمیم‌گیری وظایف چندمرحله‌ای را انجام می‌دهند.",
    level: "پیشرفته", category: "عامل‌های هوشمند", duration: "۱۲ ساعت", lessons: 16, color: "lilac", icon: "✳",
    syllabus: ["عامل هوشمند چیست و چه زمانی لازم است؟", "حلقه مشاهده، تصمیم و اقدام", "اتصال ابزارها و توابع", "حافظه و مدیریت زمینه", "گردش‌کار تک‌عاملی و چندعاملی", "کار با چارچوب‌های عامل‌محور", "ارزیابی، محدودسازی و نظارت", "پروژه ساخت عامل کاربردی"],
    resources: [
      {label:"دوره عامل‌های هوش مصنوعی",publisher:"Hugging Face",url:"https://huggingface.co/learn/agents-course/"},
      {label:"راهنمای Agents",publisher:"OpenAI",url:"https://platform.openai.com/docs/guides/agents"},
      {label:"مستندات Claude و ابزارها",publisher:"Anthropic",url:"https://platform.claude.com/docs/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "mcp-context", title: "MCP و مهندسی زمینه برای عامل‌ها", description: "اتصال استاندارد مدل‌ها به ابزار و داده و سازمان‌دهی زمینه برای عامل‌های کدنویس و دستیارها.",
    level: "پیشرفته", category: "استانداردها و ابزارها", duration: "۸ ساعت", lessons: 12, color: "blue", icon: "◎",
    syllabus: ["مسئله اتصال مدل به ابزار و داده", "معماری و مفاهیم اصلی MCP", "ساختار سرور و کلاینت", "ابزارها، منابع و الگوهای تعامل", "امنیت و مجوزدهی", "ساخت یک اتصال آزمایشی", "مهندسی زمینه و دستورالعمل‌های عامل", "پروژه اتصال یک عامل به منبع داده"],
    resources: [
      {label:"مستندات رسمی Model Context Protocol",publisher:"MCP",url:"https://modelcontextprotocol.io/docs/"},
      {label:"دوره MCP",publisher:"Hugging Face و Anthropic",url:"https://huggingface.co/learn/mcp-course/"},
      {label:"دوره Context Engineering",publisher:"Hugging Face",url:"https://huggingface.co/learn/context-course/"}
    ], updatedAt: reviewedAt
  },
  {
    slug: "ai-ethics", title: "هوش مصنوعی مسئولانه، امنیت و حریم خصوصی", description: "شناخت ریسک‌ها، سوگیری، حفاظت داده، ارزیابی ایمنی و استفاده مسئولانه از سامانه‌های هوشمند.",
    level: "همه سطوح", category: "ایمنی و مسئولیت", duration: "۴ ساعت", lessons: 9, color: "mint", icon: "◎",
    syllabus: ["سوگیری داده و تبعیض الگوریتمی", "توهم مدل و راستی‌آزمایی", "حریم خصوصی و داده حساس", "امنیت پرامپت و تزریق دستور", "حقوق نشر و مالکیت فکری", "شفافیت و نظارت انسانی", "ارزیابی ریسک و استفاده مسئولانه"],
    resources: [
      {label:"چارچوب مدیریت ریسک هوش مصنوعی",publisher:"NIST",url:"https://www.nist.gov/itl/ai-risk-management-framework"},
      {label:"اصول هوش مصنوعی مسئولانه",publisher:"Google",url:"https://ai.google/responsibility/principles/"},
      {label:"راهنمای ایمنی و سیاست‌های استفاده",publisher:"OpenAI",url:"https://openai.com/safety/"}
    ], updatedAt: reviewedAt
  }
];

export const lessons = [
  "مفهوم اصلی و واژگان کلیدی",
  "شناخت ابزارها و روش‌های استاندارد",
  "تمرین هدایت‌شده و تحلیل نمونه",
  "خطاهای رایج و روش راستی‌آزمایی",
  "تمرین عملی و پروژه کوچک"
];
