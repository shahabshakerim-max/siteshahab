"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send, CheckCircle2, Building2, Handshake } from "lucide-react";
import ShareBar from "@/components/ShareBar";

const topics = [
  ["general", "سؤال و ارتباط عمومی"],
  ["article", "پیشنهاد مقاله یا موضوع آموزشی"],
  ["research", "پیشنهاد پژوهش و همکاری علمی"],
  ["hotel-pilot", "اجرای پایلوت هوش مصنوعی در هتل"],
  ["partnership", "پیشنهاد همکاری سازمانی یا تجاری"],
  ["correction", "اصلاح یا تکمیل محتوای سایت"],
  ["other", "سایر موارد"],
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("");
  const [question, setQuestion] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    const topicLabel = topics.find(([value]) => value === topic)?.[1] ?? "ارتباط عمومی";
    const structuredQuestion = [
      "موضوع درخواست: " + topicLabel,
      "عنوان: " + (subject.trim() || "بدون عنوان"),
      "مجموعه / سازمان: " + (organization.trim() || "اعلام نشده"),
      "",
      "متن پیام:",
      question.trim(),
    ].join("\n");
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, question: structuredQuestion, website }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ارسال پیام انجام نشد.");
      setStatus(data.message || "درخواست شما ثبت شد.");
      setName("");
      setEmail("");
      setTopic("general");
      setOrganization("");
      setSubject("");
      setQuestion("");
      setWebsite("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "خطا در ارسال درخواست.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container section page-section contact-page">
      <ShareBar title="ارتباط و پیشنهاد همکاری با فرداچی" />
      <div className="page-intro">
        <span className="eyebrow">ارتباط، مشارکت و توسعه</span>
        <h1>برای یک همکاری <span>مؤثر</span> گفت‌وگو کنیم</h1>
        <p>پیشنهاد آموزشی، همکاری دانشگاهی، اجرای آزمایشی هوش مصنوعی در هتل یا همکاری سازمانی خود را با جزئیات اولیه ارسال کنید. درخواست شما در دبیرخانه فرداچی ثبت و برای بررسی ارجاع می‌شود.</p>
      </div>
      <div className="contact-layout">
        <aside className="contact-note">
          <div className="contact-note-icon"><Handshake size={26} /></div>
          <h2>چه نوع همکاری‌هایی را بررسی می‌کنیم؟</h2>
          <ul>
            <li><b>هتل‌ها و مجموعه‌های اقامتی:</b> تعریف مسئله، ارزیابی آمادگی داده و اجرای پایلوت محدود.</li>
            <li><b>دانشگاه‌ها و پژوهشگران:</b> مقاله مشترک، مطالعه موردی و اعتبارسنجی علمی.</li>
            <li><b>شرکت‌های فناوری:</b> ارزیابی راهکار، اتصال نرم‌افزار و مستندسازی کاربرد در هتل.</li>
            <li><b>مدرسان و متخصصان:</b> تولید آموزش تخصصی و انتقال تجربه عملیاتی.</li>
          </ul>
          <div className="contact-privacy"><Building2 size={17} /><span>اطلاعات محرمانه مهمان، رمز عبور، داده مالی یا فایل حاوی اطلاعات شخصی را در فرم وارد نکنید. برای بررسی اولیه، شرح غیرمحرمانه مسئله کافی است.</span></div>
          <a className="contact-mail-link" href="mailto:hello@fardachi.com"><Mail size={16} /> در صورت داشتن ایمیل سازمانی، می‌توانید آن را در فرم وارد کنید.</a>
        </aside>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-heading">
            <h2>فرم تماس و پیشنهاد همکاری</h2>
            <p>فیلدهای ستاره‌دار برای ثبت درخواست ضروری‌اند.</p>
          </div>
          <div className="contact-form-grid">
            <label>نام و نام خانوادگی <span>*</span><input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={120} autoComplete="name" placeholder="نام شما" /></label>
            <label>ایمیل پاسخ‌گویی <span>*</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} autoComplete="email" dir="ltr" placeholder="name@example.com" /></label>
            <label className="contact-form-wide">موضوع درخواست <span>*</span><select value={topic} onChange={(event) => setTopic(event.target.value)} required>{topics.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
            <label>نام هتل / شرکت / دانشگاه<input value={organization} onChange={(event) => setOrganization(event.target.value)} maxLength={160} placeholder="اختیاری" /></label>
            <label>عنوان درخواست<input value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={180} placeholder="مثلاً اجرای دستیار هوشمند پذیرش" /></label>
            <label className="contact-form-wide">شرح درخواست و پیشنهاد <span>*</span><textarea value={question} onChange={(event) => setQuestion(event.target.value)} required minLength={10} maxLength={4500} rows={8} placeholder="مسئله یا ایده را توضیح دهید. اگر پیشنهاد اجرای پروژه دارید، نوع مجموعه، واحد مرتبط، هدف و نتیجه مورد انتظار را به‌صورت کلی بنویسید." /></label>
          </div>
          <label className="contact-honeypot" aria-hidden="true">وب‌سایت<input name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" /></label>
          <div className="contact-form-footer">
            <small>با ارسال فرم، موافقت می‌کنید برای پیگیری همین درخواست با شما مکاتبه شود.</small>
            <button className="button button-dark" type="submit" disabled={busy}>{busy ? "در حال ثبت درخواست…" : "ثبت و ارسال درخواست"} <Send size={16} /></button>
          </div>
          {status && <p role="status" className="contact-status"><CheckCircle2 size={17} />{status}</p>}
        </form>
      </div>
    </section>
  );
}
