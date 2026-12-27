"use client";
import { useState, FormEvent } from "react";
type Message = { role: "user" | "assistant"; content: string };
export default function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [needsContact, setNeedsContact] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [supportBusy, setSupportBusy] = useState(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next); setInput(""); setBusy(true); setError(""); setNeedsContact(false);
    try {
      const response = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text, history: messages }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "پاسخی دریافت نشد.");
      setMessages([...next, { role: "assistant", content: data.answer }]);
      if (data.needsContact) { setNeedsContact(true); setPendingQuestion(text); }
    } catch (err) { setError(err instanceof Error ? err.message : "خطای ارتباط"); }
    finally { setBusy(false); }
  }
  async function submitQuestion(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (supportBusy) return;
    setSupportBusy(true); setError("");
    try {
      const response = await fetch("/api/support", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: visitorName, email: visitorEmail, question: pendingQuestion, website }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ثبت درخواست انجام نشد.");
      const note = data.emailSent
        ? "درخواست شما برای مدیر سایت ارسال شد. پس از بررسی و پاسخ، نتیجه به نشانی ایمیلتان فرستاده می‌شود."
        : "درخواست شما در صف بررسی ثبت شد؛ اما ارسال ایمیل مدیر هنوز به تنظیم فرستنده ایمیل نیاز دارد. پاسخ در این سامانه نگهداری می‌شود.";
      setMessages((current) => [...current, { role: "assistant", content: note }]);
      setNeedsContact(false); setVisitorName(""); setVisitorEmail(""); setWebsite("");
    } catch (err) { setError(err instanceof Error ? err.message : "خطای ثبت درخواست"); }
    finally { setSupportBusy(false); }
  }
  return <div className="assistant-shell">
    <div className="assistant-messages">
      {messages.length === 0 ? <div className="assistant-empty"><span>✳</span><h2>برای کسب‌وکار گردشگری‌ات چه مسئله‌ای داری؟</h2><p>پرسش‌ها با جست‌وجو در مقاله‌ها، پژوهش‌ها، خبرها، پروژه‌ها و دوره‌های سایت پاسخ داده می‌شوند.</p><div className="assistant-suggestions">
        <button onClick={() => setInput("برای یک هتل کوچک ایرانی، سه کاربرد کم‌هزینه AI پیشنهاد بده و مراحل اجرای هرکدام را بنویس.")}>پروژه کم‌هزینه برای هتل</button>
        <button onClick={() => setInput("برای پیش‌بینی تقاضا و قیمت‌گذاری اتاق چه داده‌هایی لازم است؟")}>مدیریت درآمد و قیمت‌گذاری</button>
        <button onClick={() => setInput("چطور نظرات مهمانان را با هوش مصنوعی تحلیل کنم؟")}>تحلیل نظرات مهمانان</button>
      </div></div> : messages.map((m, i) => <div className={m.role === "user" ? "chat-message user-message" : "chat-message ai-message"} key={i}><b>{m.role === "user" ? "شما" : "دستیار فرداچی"}</b><p>{m.content}</p></div>)}
      {busy && <div className="chat-message ai-message"><b>دستیار فرداچی</b><p>در حال جست‌وجو در منابع سایت…</p></div>}
    </div>
    {error && <p className="form-message" role="alert">{error}</p>}
    {needsContact && <form className="support-escalation" onSubmit={submitQuestion}>
      <div><b>ارجاع پرسش به مدیر علمی</b><p>این پرسش در محتوای فعلی سایت پاسخ مستند ندارد. نام و ایمیل را وارد کنید تا پس از بررسی، پاسخ برایتان ارسال شود.</p></div>
      <label>نام و نام خانوادگی<input required minLength={2} maxLength={120} value={visitorName} onChange={(e) => setVisitorName(e.target.value)} autoComplete="name" /></label>
      <label>نشانی ایمیل<input required type="email" maxLength={254} value={visitorEmail} onChange={(e) => setVisitorEmail(e.target.value)} autoComplete="email" dir="ltr" /></label>
      <div className="support-honeypot" aria-hidden="true"><label>وب‌سایت<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label></div>
      <button className="button button-dark" disabled={supportBusy}>{supportBusy ? "در حال ثبت…" : "ارسال پرسش برای بررسی"}</button>
      <small>اطلاعات تماس فقط برای پیگیری همین پرسش استفاده می‌شود.</small>
    </form>}
    <form className="assistant-form" onSubmit={send}><textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="سؤال یا مسئله کسب‌وکارت را بنویس…" maxLength={4000} rows={2} /><button className="button button-dark" disabled={busy || !input.trim()}>ارسال</button></form>
    <small className="auth-note">پاسخ‌ها بر پایه محتوای موجود و منابع پیوندشده‌اند. برای موضوعات خارج از پایگاه دانش، امکان ارجاع به مدیر فراهم شده است. تصمیم‌های مالی، حقوقی، ایمنی و داده مهمان باید توسط متخصص بررسی شوند.</small>
  </div>;
}
