"use client";
import { useState } from "react";
import { Share2, Copy, Check, MessageCircle, Send, Linkedin, Facebook, Mail, Smartphone } from "lucide-react";

export default function ShareBar({ title = "فرداچی | هوش مصنوعی در هتلداری و گردشگری" }: { title?: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const currentUrl = () => typeof window === "undefined" ? "https://siteshahab.vercel.app" : window.location.href;
  const url = encodeURIComponent(currentUrl());
  const text = encodeURIComponent(title);
  async function copy() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("پیوند صفحه را کپی کنید:", currentUrl());
    }
  }
  async function nativeShare() {
    if (navigator.share) {
      try { await navigator.share({ title, text: title, url: currentUrl() }); } catch { /* user cancelled */ }
    } else {
      await copy();
    }
    setOpen(false);
  }
  return (
    <div className="content-share content-share-compact" aria-label="اشتراک‌گذاری مطلب">
      <button className="content-share-trigger" type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(value => !value)}>
        <Share2 size={15} /> اشتراک‌گذاری
      </button>
      {open && <div className="content-share-menu" role="group" aria-label="روش‌های اشتراک‌گذاری">
        <button type="button" onClick={nativeShare}><Smartphone size={16}/> اشتراک‌گذاری بیشتر</button>
        <button type="button" onClick={copy}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "کپی شد" : "کپی لینک"}</button>
        <a href={"https://wa.me/?text=" + text + "%20" + url} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><MessageCircle size={16}/> واتساپ</a>
        <a href={"https://t.me/share/url?url=" + url + "&text=" + text} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><Send size={16}/> تلگرام</a>
        <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + url} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><Linkedin size={16}/> لینکدین</a>
        <a href={"https://www.facebook.com/sharer/sharer.php?u=" + url} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><Facebook size={16}/> فیسبوک</a>
        <a href={"mailto:?subject=" + text + "&body=" + url} onClick={() => setOpen(false)}><Mail size={16}/> ایمیل</a>
      </div>}
    </div>
  );
}
