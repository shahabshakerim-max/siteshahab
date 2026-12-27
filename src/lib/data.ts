export type Course = {
  slug: string; title: string; description: string; level: string; category: string;
  duration: string; lessons: number; progress?: number; color: string; icon: string;
};
export const courses: Course[] = [
  { slug: "ai-basics", title: "مبانی هوش مصنوعی", description: "از مفاهیم پایه تا شناخت مدل‌های زبانی و کاربردهای روزمره هوش مصنوعی.", level: "مبتدی", category: "مبانی", duration: "۳ ساعت", lessons: 12, color: "mint", icon: "✳" },
  { slug: "prompt-engineering", title: "مهندسی پرامپت", description: "یاد بگیر چطور با دستورهای دقیق‌تر، خروجی‌های بهتر و قابل‌کنترل بگیری.", level: "مبتدی تا متوسط", category: "مهارت کاربردی", duration: "۴ ساعت", lessons: 15, color: "lilac", icon: "⌘" },
  { slug: "generative-ai", title: "هوش مصنوعی مولد", description: "با تولید متن، تصویر، صدا و ویدئو و ابزارهای مهم این حوزه آشنا شو.", level: "متوسط", category: "ابزارها", duration: "۵ ساعت", lessons: 18, color: "peach", icon: "✧" },
  { slug: "python-ai", title: "پایتون برای هوش مصنوعی", description: "مقدمات پایتون و کتابخانه‌هایی که برای ورود به دنیای AI نیاز داری.", level: "متوسط", category: "برنامه‌نویسی", duration: "۸ ساعت", lessons: 24, color: "blue", icon: "⌘" },
  { slug: "machine-learning", title: "یادگیری ماشین", description: "از داده و ویژگی تا آموزش، ارزیابی و بهبود مدل‌های یادگیری ماشین.", level: "پیشرفته", category: "یادگیری ماشین", duration: "۱۰ ساعت", lessons: 28, color: "lilac", icon: "◈" },
  { slug: "ai-ethics", title: "اخلاق و آینده هوش مصنوعی", description: "سوگیری، حریم خصوصی، امنیت و مسئولیت‌پذیری در سامانه‌های هوشمند.", level: "همه سطوح", category: "نگاه آینده", duration: "۲ ساعت", lessons: 8, color: "mint", icon: "◎" }
];
export const lessons = [
  "هوش مصنوعی چیست؟", "تفاوت هوش مصنوعی، یادگیری ماشین و یادگیری عمیق",
  "مدل زبانی چگونه کار می‌کند؟", "آشنایی با کاربردهای واقعی"
];