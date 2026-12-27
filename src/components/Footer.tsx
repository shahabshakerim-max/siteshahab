import Link from "next/link";
export default function Footer() { return <footer className="footer"><div className="container footer-inner">
  <div><Link href="/" className="brand"><span className="brand-mark">آ</span><span>آینده‌نگار</span></Link><p>یادگیری هوش مصنوعی، ساده و قدم‌به‌قدم.</p></div>
  <div className="footer-links"><Link href="/courses">همه دوره‌ها</Link><Link href="/login">ورود و ثبت‌نام</Link><a href="mailto:hello@example.com">ارتباط با ما</a></div>
  <small>© ۱۴۰۵ آینده‌نگار. تمام حقوق محفوظ است.</small>
</div></footer>; }