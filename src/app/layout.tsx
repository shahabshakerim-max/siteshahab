import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: { default: "فرداچی | یادگیری هوش مصنوعی", template: "%s | فرداچی" },
  description: "فرداچی؛ مسیر یادگیری هوش مصنوعی از مبانی تا ساخت ابزارها و عامل‌های هوشمند، با تکیه بر منابع رسمی و به‌روز.",
  applicationName: "فرداچی"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body><Header/><main>{children}</main><Footer/></body></html>;
}