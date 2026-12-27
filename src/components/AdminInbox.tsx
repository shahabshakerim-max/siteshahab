"use client";
import { useState } from "react";
type Inquiry = { id: string; visitor_name: string; visitor_email: string; question: string; status: string; created_at: string; answer: string | null };
export default function AdminInbox() {
  const [token, setToken] = useState(""); const [items, setItems] = useState<Inquiry[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  async function load() {
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/inquiries", { headers: { Authorization: "Bearer " + token }, cache: "no-store" });
      const data = await response.json(); if (!response.ok) throw new Error(data.error || "دریافت درخواست‌ها ناموفق بود.");
      setItems(data.inquiries || []);
    } catch (e) { setError(e instanceof Error ? e.message : "خطای ارتباط"); } finally { setBusy(false); }
  }
  async function reply(id: string) {
    const answer = (answers[id] || "").trim();
    if (answer.length < 10) { setError("پاسخ باید دست‌کم ۱۰ نویسه داشته باشد."); return; }
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/inquiries/" + id + "/reply", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ answer }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.error || "ارسال پاسخ ناموفق بود.");
      setNotice(data.message); setAnswers((current) => ({ ...current, [id]: "" })); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "خطای ارسال پاسخ"); } finally { setBusy(false); }
  }
  return <div className="admin-inbox">
    <div className="admin-auth"><label>کلید دسترسی مدیر<input type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" dir="ltr" /></label><button className="button button-dark" onClick={load} disabled={!token || busy}>{busy ? "در حال دریافت…" : "نمایش درخواست‌ها"}</button></div>
    {error && <p className="form-message" role="alert">{error}</p>}{notice && <p className="admin-notice" role="status">{notice}</p>}
    {items.length === 0 ? <div className="empty-state"><h2>درخواست بازی وجود ندارد</h2><p>پس از ورود با کلید مدیر، پرسش‌های در انتظار پاسخ در این بخش نمایش داده می‌شوند.</p></div> : items.map((item) => <article className="admin-ticket" key={item.id}>
      <div className="admin-ticket-meta"><b>{item.visitor_name}</b><a href={"mailto:" + item.visitor_email}>{item.visitor_email}</a><span>{new Date(item.created_at).toLocaleString("fa-IR")}</span><small>{item.status === "email_failed" ? "ارسال ناموفق" : "در انتظار پاسخ"}</small></div>
      <p className="admin-question">{item.question}</p><label>پاسخ نهایی برای بازدیدکننده<textarea rows={5} value={answers[item.id] || item.answer || ""} onChange={(e) => setAnswers((current) => ({ ...current, [item.id]: e.target.value }))} placeholder="پاسخ مستند و روشن را بنویسید…" /></label>
      <button className="button button-dark" onClick={() => reply(item.id)} disabled={busy}>{item.status === "email_failed" ? "تلاش دوباره برای ارسال" : "ارسال پاسخ با ایمیل"}</button>
    </article>)}
  </div>;
}
