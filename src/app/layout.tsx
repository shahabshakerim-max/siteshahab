import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = "https://siteshahab.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "فرداچی | آموزش کاربردی هوش مصنوعی", template: "%s | فرداچی" },
  description: "فرداچی؛ آموزش فارسی هوش مصنوعی از مبانی تا ساخت اپلیکیشن و عامل‌های هوشمند، با مسیر یادگیری، تمرین، خودسنجی و منابع رسمی.",
  applicationName: "فرداچی",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteUrl,
    siteName: "فرداچی",
    title: "فرداچی | آموزش کاربردی هوش مصنوعی",
    description: "از یادگیری مفاهیم هوش مصنوعی تا ساخت پروژه‌های واقعی؛ قدم‌به‌قدم و به زبان فارسی."
  },
  twitter: {
    card: "summary",
    title: "فرداچی | آموزش کاربردی هوش مصنوعی",
    description: "مسیرهای آموزشی فارسی هوش مصنوعی همراه با تمرین و پروژه."
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body><Header/><main>{children}</main><Footer/></body></html>;
}
