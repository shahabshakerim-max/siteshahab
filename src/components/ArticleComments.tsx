"use client";
import { useEffect, useState } from "react";

type Comment = { id: string; author_name: string; body: string; created_at: string };
export default function ArticleComments({ path }: { path: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const response = await fetch("/api/comments?path=" + encodeURIComponent(path), { cache: "no-store" });
      const data = await response.json();
      if (response.ok) setComments(data.comments || []);
    } catch { /* comments remain optional if the service is unavailable */ }
  }
  useEffect(() => { void load(); }, [path]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/comments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, name, comment, website })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ثبت دیدگاه انجام نشد.");
      setMessage(data.message || "دیدگاه ثبت شد و پس از بررسی نمایش داده می‌شود.");
      setName(""); setComment("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "خطا در ارسال دیدگاه.");
    } finally { setBusy(false); }
  }

  return <section className="article-comments" aria-labelledby="comments-title" dir="rtl">
    <div><span className="eyebrow">گفت‌وگو و تجربه</span><h2 id="comments-title">نظر و تجربه‌ات رو بنویس</h2><p>سؤال یا تجربه مرتبط با این موضوع رو با بقیه به اشتراک بذار. دیدگاه‌ها قبل از نمایش بررسی می‌شن.</p></div>
    <div className="comments-list">
      {comments.length ? comments.map(item => <article key={item.id}><b>{item.author_name}</b><time dateTime={item.created_at}>{new Date(item.created_at).toLocaleDateString("fa-IR")}</time><p>{item.body}</p></article>) : <p className="comments-empty">هنوز دیدگاهی منتشر نشده؛ اولین نفر باش.</p>}
    </div>
    <form onSubmit={submit} className="comments-form">
      <label>نام نمایشی<input value={name} onChange={e=>setName(e.target.value)} minLength={2} maxLength={80} required placeholder="اسمت رو بنویس"/></label>
      <label>دیدگاه<textarea value={comment} onChange={e=>setComment(e.target.value)} minLength={10} maxLength={2000} required rows={4} placeholder="نظرت یا تجربه‌ات درباره این موضوع چیه؟"/></label>
      <input className="comments-honeypot" name="website" value={website} onChange={e=>setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"/>
      <button type="submit" disabled={busy}>{busy ? "در حال ثبت..." : "ارسال برای بررسی"}</button>
      {message && <p role="status">{message}</p>}
    </form>
  </section>;
}
