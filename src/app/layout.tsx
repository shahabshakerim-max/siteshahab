import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: { default: "آینده‌نگار | یادگیری هوش مصنوعی", template: "%s | آینده‌نگار" },
  description: "مسیر یادگیری هوش مصنوعی برای همه؛ از مبانی تا مهارت‌های تخصصی.",
  applicationName: "آینده‌نگار"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body><Header/><main>{children}</main><Footer/></body></html>;
}