"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AudioLines, Download, LoaderCircle, RefreshCw, Volume2 } from "lucide-react";

type ApiResult = { audioUrl?: string; translation?: string; cached?: boolean; error?: string };

function pageText() {
  const main = document.getElementById("site-main");
  if (!main) return "";
  const copy = main.cloneNode(true) as HTMLElement;
  copy.querySelectorAll(
    ".persian-audio-player, [data-audio-ignore], script, style, button, nav, form, input, textarea, select, [aria-hidden='true']"
  ).forEach((node) => node.remove());
  return (copy.innerText || copy.textContent || "")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "۰:۰۰";
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

export default function PersianAudioPlayer() {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [audioUrl, setAudioUrl] = useState("");
  const [translation, setTranslation] = useState("");
  const [showTranslation, setShowTranslation] = useState(false);
  const [message, setMessage] = useState("");
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setStatus("idle");
    setAudioUrl("");
    setTranslation("");
    setShowTranslation(false);
    setMessage("");
    setDuration(0);
    setCurrent(0);
  }, [pathname]);

  async function createAudio() {
    if (status === "loading") return;
    const text = pageText();
    if (text.length < 80) {
      setStatus("error");
      setMessage("متن کافی برای ساخت نسخه صوتی در این صفحه پیدا نشد.");
      return;
    }
    setStatus("loading");
    setMessage("در حال آماده‌سازی ترجمه فارسی و فایل صوتی؛ برای متن‌های بلند ممکن است کمی زمان ببرد.");
    try {
      const response = await fetch("/api/persian-audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, path: pathname, title: document.title }),
      });
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.audioUrl) throw new Error(result.error || "ساخت فایل صوتی انجام نشد.");
      setAudioUrl(result.audioUrl);
      setTranslation(result.translation || "");
      setStatus("ready");
      setMessage(result.cached ? "نسخه صوتی آماده قبلاً ذخیره شده بود." : "فایل صوتی فارسی آماده شد و برای دفعات بعد ذخیره شد.");
      window.setTimeout(() => audioRef.current?.play().catch(() => undefined), 80);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "خطای نامشخص در ساخت فایل صوتی.");
    }
  }

  return (
    <section className="persian-audio-player" data-audio-ignore aria-label="ترجمه و پخش صوتی فارسی">
      <div className="persian-audio-heading">
        <span className="persian-audio-icon"><AudioLines size={21} /></span>
        <div>
          <strong>شنیدن نسخه فارسی این صفحه</strong>
          <small>ترجمه متن صفحه و تبدیل آن به فایل صوتی فارسی</small>
        </div>
      </div>
      {status !== "ready" ? (
        <button className="persian-audio-generate" type="button" onClick={createAudio} disabled={status === "loading"}>
          {status === "loading" ? <LoaderCircle className="spin" size={18} /> : status === "error" ? <RefreshCw size={17} /> : <Volume2 size={18} />}
          {status === "loading" ? "در حال ساخت فایل صوتی…" : status === "error" ? "تلاش دوباره" : "ترجمه و ساخت فایل صوتی"}
        </button>
      ) : (
        <>
          <audio
            ref={audioRef}
            controls
            preload="metadata"
            src={audioUrl}
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
            onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
            onEnded={() => setMessage("پخش فایل صوتی به پایان رسید.")}
          />
          <div className="persian-audio-meta">
            <span>{formatTime(current)} / {formatTime(duration)}</span>
            <a href={audioUrl} download="fardachi-persian-audio.mp3"><Download size={15} /> دریافت فایل صوتی</a>
          </div>
          {translation && (
            <button className="persian-audio-transcript-toggle" type="button" onClick={() => setShowTranslation((value) => !value)}>
              {showTranslation ? "بستن متن ترجمه" : "مشاهده متن ترجمه فارسی"}
            </button>
          )}
          {showTranslation && <div className="persian-audio-transcript" dir="rtl">{translation}</div>}
          <button className="persian-audio-regenerate" type="button" onClick={() => { setStatus("idle"); setAudioUrl(""); setMessage(""); }}>
            <RefreshCw size={14} /> ساخت دوباره
          </button>
        </>
      )}
      {message && <p className={status === "error" ? "persian-audio-message error" : "persian-audio-message"} role="status">{message}</p>}
    </section>
  );
}
