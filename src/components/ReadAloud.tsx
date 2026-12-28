"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Pause, Play, Square, Volume2 } from "lucide-react";

type Props = {
  targetId: string;
  label?: string;
  lang?: "fa-IR" | "en-US";
};

type PlaybackState = "idle" | "playing" | "paused" | "unsupported";

function splitForSpeech(value: string, limit = 220): string[] {
  const normalized = value.replace(/[\\t\\f\\v]+/g, " ").replace(/\\s+/g, " ").trim();
  if (!normalized) return [];

  const sentences = normalized.match(/[^.!؟?]+[.!؟?]*\\s*/g) ?? [normalized];
  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    const part = sentence.trim();
    if (!part) continue;

    if (part.length > limit) {
      if (current) {
        chunks.push(current.trim());
        current = "";
      }
      let remaining = part;
      while (remaining.length > limit) {
        let cut = remaining.lastIndexOf(" ", limit);
        if (cut < Math.floor(limit * 0.55)) cut = limit;
        chunks.push(remaining.slice(0, cut).trim());
        remaining = remaining.slice(cut).trim();
      }
      if (remaining) current = remaining;
      continue;
    }

    if (current && current.length + part.length + 1 > limit) {
      chunks.push(current.trim());
      current = part;
    } else {
      current = current ? current + " " + part : part;
    }
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function getReadableText(targetId: string): string {
  const root = document.getElementById(targetId);
  if (!root) return "";

  const clone = root.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(
    "[data-speech-ignore], script, style, button, nav, form, [aria-hidden='true'], .read-aloud"
  ).forEach((element) => element.remove());

  return (clone.innerText || clone.textContent || "")
    .replace(/https?:\\/\\/\\S+/g, "")
    .replace(/\\s+/g, " ")
    .trim();
}

function findPersianVoice(voices: SpeechSynthesisVoice[], lang: string) {
  const wanted = lang.toLowerCase();
  return (
    voices.find((voice) => voice.lang.toLowerCase() === wanted) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith(wanted.split("-")[0]))
  );
}

export default function ReadAloud({ targetId, label, lang = "fa-IR" }: Props) {
  const [state, setState] = useState<PlaybackState>("idle");
  const [message, setMessage] = useState("");
  const [voiceName, setVoiceName] = useState("");
  const chunks = useRef<string[]>([]);
  const chunkIndex = useRef(0);
  const runId = useRef(0);
  const activeUtterance = useRef<SpeechSynthesisUtterance | null>(null);
  const isPersian = lang === "fa-IR";

  useEffect(() => {
    return () => {
      runId.current += 1;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function speakChunk(id: number, voice?: SpeechSynthesisVoice) {
    if (id !== runId.current) return;

    if (chunkIndex.current >= chunks.current.length) {
      activeUtterance.current = null;
      setState("idle");
      setMessage(isPersian ? "خواندن متن به پایان رسید." : "Finished reading.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks.current[chunkIndex.current]);
    utterance.lang = lang;
    utterance.rate = isPersian ? 0.88 : 0.96;
    utterance.pitch = 1;
    utterance.volume = 1;
    if (voice) utterance.voice = voice;

    utterance.onstart = () => {
      if (id === runId.current) setState("playing");
    };
    utterance.onend = () => {
      if (id !== runId.current) return;
      chunkIndex.current += 1;
      speakChunk(id, voice);
    };
    utterance.onerror = (event) => {
      if (id !== runId.current || event.error === "canceled" || event.error === "interrupted") return;
      activeUtterance.current = null;
      setState("idle");
      setMessage(
        isPersian
          ? "پخش صدا با خطا روبه‌رو شد. صدای فارسی دستگاه و تنظیمات مرورگر را بررسی کنید."
          : "Speech playback failed. Check your device's available voices."
      );
    };

    activeUtterance.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  async function start() {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setState("unsupported");
      setMessage(isPersian ? "مرورگر شما قابلیت خواندن متن با صدا را پشتیبانی نمی‌کند." : "Text-to-speech is not supported by this browser.");
      return;
    }

    if (state === "paused") {
      window.speechSynthesis.resume();
      setState("playing");
      setMessage("");
      return;
    }

    const text = getReadableText(targetId);
    const nextChunks = splitForSpeech(text);
    if (!nextChunks.length) {
      setMessage(isPersian ? "متنی برای خواندن در این صفحه پیدا نشد." : "No readable text was found on this page.");
      return;
    }

    runId.current += 1;
    const id = runId.current;
    window.speechSynthesis.cancel();
    chunks.current = nextChunks;
    chunkIndex.current = 0;
    setState("playing");
    setMessage(isPersian ? "در حال آماده‌سازی صدای فارسی…" : "Preparing speech…");

    // Some browsers populate their voice list asynchronously.
    let voices = window.speechSynthesis.getVoices();
    if (!voices.length) {
      voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          window.speechSynthesis.removeEventListener("voiceschanged", onChanged);
          window.clearTimeout(timeout);
          resolve(window.speechSynthesis.getVoices());
        };
        const onChanged = () => finish();
        const timeout = window.setTimeout(finish, 1200);
        window.speechSynthesis.addEventListener("voiceschanged", onChanged);
      });
    }
    if (id !== runId.current) return;

    const voice = findPersianVoice(voices, lang);
    setVoiceName(voice?.name || "");
    setMessage(
      isPersian && !voice
        ? "صدای فارسی مشخصی روی دستگاه پیدا نشد؛ مرورگر ممکن است از صدای پیش‌فرض استفاده کند. برای تلفظ درست، صدای فارسی را در تنظیمات دستگاه فعال کنید."
        : ""
    );
    speakChunk(id, voice);
  }

  function pause() {
    if (state === "playing") {
      window.speechSynthesis.pause();
      setState("paused");
    } else if (state === "paused") {
      window.speechSynthesis.resume();
      setState("playing");
    }
  }

  function stop() {
    runId.current += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    activeUtterance.current = null;
    chunks.current = [];
    chunkIndex.current = 0;
    setState("idle");
    setMessage(isPersian ? "خواندن متوقف شد." : "Reading stopped.");
  }

  return (
    <div className="read-aloud" data-speech-ignore>
      <div className="read-aloud-copy">
        <Volume2 size={20} />
        <span>
          <b>{label || (isPersian ? "خواندن صفحه با صدای فارسی" : "Listen to this page")}</b>
          <small>
            {voiceName
              ? `صدای انتخاب‌شده: ${voiceName}`
              : isPersian
                ? "با صدای گفتارِ دستگاه شما"
                : "Using your device's speech voice"}
          </small>
        </span>
      </div>
      <div className="read-aloud-actions">
        <button type="button" onClick={start} aria-label={isPersian ? "شروع یا شروع دوباره خواندن" : "Start or restart reading"}>
          <Play size={16} />
          <span>{state === "playing" ? (isPersian ? "شروع دوباره" : "Restart") : state === "paused" ? (isPersian ? "ادامه" : "Resume") : (isPersian ? "پخش" : "Play")}</span>
        </button>
        {(state === "playing" || state === "paused") && (
          <button type="button" onClick={pause} aria-label={isPersian ? (state === "playing" ? "مکث" : "ادامه") : (state === "playing" ? "Pause" : "Resume")}>
            {state === "playing" ? <Pause size={16} /> : <Play size={16} />}
            <span>{state === "playing" ? (isPersian ? "مکث" : "Pause") : (isPersian ? "ادامه" : "Resume")}</span>
          </button>
        )}
        <button type="button" onClick={stop} aria-label={isPersian ? "توقف خواندن" : "Stop reading"}>
          <Square size={14} />
          <span>{isPersian ? "توقف" : "Stop"}</span>
        </button>
      </div>
      {message && (
        <small className="read-aloud-message" role="status" aria-live="polite">
          <AlertCircle size={13} />
          {message}
        </small>
      )}
    </div>
  );
}
