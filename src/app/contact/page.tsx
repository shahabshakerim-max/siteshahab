"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send, CheckCircle2, Building2, Handshake, Phone, ShieldCheck } from "lucide-react";
import ShareBar from "@/components/ShareBar";

const topics = [
  ["general", "تماس و پرسش عمومی"],
  ["hotel-pilot", "مشاوره و اجرای پایلوت هوش مصنوعی در هتل"],
  ["partnership", "پیشنهاد همکاری با هتل یا مجموعه گردشگری"],
  ["technology", "معرفی نرم‌افزار، پلاگین یا راهکار فناوری"],
  ["research", "همکاری دانشگاهی و پژوهشی"],
  ["education", "تدریس، تولید محتوا و همکاری آموزشی"],
  ["media", "رسانه، مصاحبه و رویداد"],
  ["correction", "اصلاح یا تکمیل محتوای سایت"],
  ["other", "سایر درخواست‌ها"],
] as const;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<(typeof topics)[number][0]>("general");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [subject, setSubject] = useState("");
  const [question, setQuestion] = useState("");
  const [preferred, setPreferred] = useState("email");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    setFailed(false);
    const topicLabel = topics.find(([value]) => value === topic)?.[1] ?? "تماس عمومی";
    const structuredQuestion = [
      "موضوع درخواست: " + topicLabel,
      "عنوان: " + (subject.trim() || "بدون عنوان"),
      "نام مجموعه: " + (organization.trim() || "اعلام نشده"),
      "سمت / نقش: " + (role.trim() || "اعلام نشده"),
      "شماره تماس: " + (phone.trim() || "اعلام نشده"),
      "روش ترجیحی پاسخ‌گویی: " + (preferred === "phone" ? "تلفن" : preferred === "both" ? "ایمیل یا تلفن" : "ایمیل"),
      "",
      "شرح درخواست:",
      question.trim(),
    ].join("\n");
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, question: structuredQuestion, website }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) throw new Error(data.error || "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.");
      setStatus(data.message || "درخواست شما ثبت شد.");
      setName(""); setEmail(""); setPhone(""); setTopic("general");
      setOrganization(""); setRole(""); setSubject(""); setQuestion("");
      setPreferred("email"); setWebsite("");
    } catch (error) {
      setFailed(true);
      setStatus(error instanceof Error ? error.message : "ارتباط با سامانه ثبت درخواست برقرار نشد.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container section page-section contact-page">
      <ShareBar title="تماس و همکاری با فرداچی" />
      <div className="page-intro">
        <span className="eyebrow">تماس · همکاری · اجرای پروژه</span>
        <h1>تماس و <span>همکاری</span> با فرداچی</h1>
        <p>برای پرسش، پیشنهاد همکاری، معرفی فناوری، همکاری دانشگاهی یا طراحی و اجرای پروژه هوش مصنوعی در هتل و کسب‌وکار گردشگری از همین فرم استفاده کنید. درخواست شما در سامانه ثبت و برای بررسی ارجاع می‌شود.</p>
      </div>
      <div className="contact-layout">
        <aside className="contact-note">
          <div className="contact-note-icon"><Handshake size={26} /></div>
          <h2>در چه زمینه‌هایی همکاری می‌کنیم؟</h2>
          <ul>
            <li><b>هتل‌ها و اقامتگاه‌ها:</b> شناسایی مسئله، ارزیابی آمادگی دیجیتال، انتخاب ابزار و اجرای پایلوت AI.</li>
            <li><b>شرکت‌های فناوری:</b> بررسی PMS، نرم‌افزار بومی، پلاگین، API و امکان اتصال امن به هوش مصنوعی.</li>
            <li><b>دانشگاه‌ها و پژوهشگران:</b> پژوهش مشترک، اعتبارسنجی علمی و تدوین مطالعه موردی.</li>
            <li><b>مدرسان و متخصصان:</b> تولید آموزش تخصصی، کارگاه و انتقال تجربه عملیاتی.</li>
            <li><b>فعالان گردشگری:</b> کاربرد AI در بازاریابی مقصد، فروش، تجربه مسافر و عملیات.</li>
          </ul>
          <div className="contact-privacy"><ShieldCheck size={17} /><span>برای حفظ حریم خصوصی، رمز عبور، اطلاعات کارت بانکی، اطلاعات هویتی مهمان یا فایل محرمانه ارسال نکنید. شرح اولیه و غیرمحرمانه مسئله کافی است.</span></div>
          <p className="contact-mail-link"><Mail size={16} /> پاسخ درخواست از طریق اطلاعات تماسی که در فرم ثبت می‌کنید پیگیری می‌شود.</p>
          <p className="contact-mail-link"><Phone size={16} /> شماره تلفن اختیاری است؛ در صورت تمایل روش تماس تلفنی را انتخاب کنید.</p>
        </aside>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-heading">
            <h2>فرم تماس و پیشنهاد همکاری</h2>
            <p>فیلدهای ستاره‌دار الزامی‌اند. پس از ارسال، پیام ثبت درخواست را مشاهده می‌کنید.</p>
          </div>
          <div className="contact-form-grid">
            <label>نام و نام خانوادگی <span>*</span><input value={name} onChange={e => setName(e.target.value)} required minLength={2} maxLength={120} autoComplete="name" placeholder="نام شما" /></label>
            <label>ایمیل معتبر <span>*</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={254} autoComplete="email" dir="ltr" placeholder="name@example.com" /></label>
            <label>شماره تماس <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} maxLength={40} autoComplete="tel" dir="ltr" placeholder="+98 یا کد کشور" /></label>
            <label>روش ترجیحی پاسخ‌گویی<select value={preferred} onChange={e => setPreferred(e.target.value)}><option value="email">ایمیل</option><option value="phone">تلفن (در صورت ثبت شماره)</option><option value="both">ایمیل یا تلفن</option></select></label>
            <label className="contact-form-wide">موضوع درخواست <span>*</span><select value={topic} onChange={e => setTopic(e.target.value as (typeof topics)[number][0])} required>{topics.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
            <label>نام هتل / شرکت / دانشگاه<input value={organization} onChange={e => setOrganization(e.target.value)} maxLength={160} placeholder="نام مجموعه (اختیاری)" /></label>
            <label>سمت یا حوزه فعالیت<input value={role} onChange={e => setRole(e.target.value)} maxLength={120} placeholder="مثلاً مدیر هتل یا کارشناس فناوری" /></label>
            <label className="contact-form-wide">عنوان درخواست<input value={subject} onChange={e => setSubject(e.target.value)} maxLength={180} placeholder="مثلاً بررسی اجرای دستیار هوشمند پذیرش" /></label>
            <label className="contact-form-wide">شرح درخواست و پیشنهاد <span>*</span><textarea value={question} onChange={e => setQuestion(e.target.value)} required minLength={10} maxLength={4000} rows={8} placeholder="موضوع را روشن توضیح دهید. برای پیشنهاد پروژه، نوع مجموعه، واحد مرتبط، مسئله فعلی، هدف و نتیجه مورد انتظار را بنویسید." /></label>
          </div>
          <label className="contact-honeypot" aria-hidden="true">وب‌سایت<input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
          <div className="contact-form-footer">
            <small>اطلاعات فقط برای بررسی و پیگیری همین درخواست استفاده می‌شود. ارسال فرم به معنی ایجاد قرارداد یا تعهد همکاری نیست.</small>
            <button className="button button-dark" type="submit" disabled={busy}>{busy ? "در حال ثبت درخواست…" : "ارسال درخواست"} <Send size={16} /></button>
          </div>
          {status && <p role={failed ? "alert" : "status"} className={failed ? "contact-status contact-status-error" : "contact-status"}>{!failed && <CheckCircle2 size={17} />}{status}</p>}
        </form>
      </div>
    </section>
  );
}
