"use client";
import Link from "next/link";
import { useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand"><span className="brand-mark">آ</span><span>آینده‌نگار</span></Link>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="باز کردن منو">☰</button>
    <nav className={open ? "nav-links is-open" : "nav-links"}>
      <Link href="/courses">دوره‌ها</Link><Link href="/assistant">دستیار هوشمند</Link><Link href="/#paths">مسیرهای یادگیری</Link><Link href="/#about">درباره ما</Link>
    </nav>
    <div className="nav-actions"><Link href="/login" className="login-link">ورود</Link><Link href="/dashboard" className="button button-dark button-small">پنل کاربری <span>←</span></Link></div>
  </div></header>;
}