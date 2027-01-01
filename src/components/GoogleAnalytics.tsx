"use client";

import {useEffect, useRef, useSyncExternalStore} from "react";
import {usePathname} from "next/navigation";

type ConsentChoice = "accepted" | "rejected" | null;

let memoryChoice: ConsentChoice = null;
const consentEvent = "fardachi-consent-change";

function getConsentSnapshot(): ConsentChoice {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem(consentKey);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {
    return memoryChoice;
  }
  return memoryChoice;
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(consentEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(consentEvent, callback);
  };
}

function persistConsent(choice: ConsentChoice) {
  memoryChoice = choice;
  try {
    if (choice) window.localStorage.setItem(consentKey, choice);
    else window.localStorage.removeItem(consentKey);
  } catch {
    // Keep the choice in memory for this session if storage is unavailable.
  }
  window.dispatchEvent(new Event(consentEvent));
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __fardachiGtmLoaded?: boolean;
  }
}

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const consentKey = "fardachi-analytics-consent-v1";

export default function GoogleAnalytics() {
  const pathname = usePathname() ?? "/";
  const pathnameRef = useRef(pathname);
  const lastPageRef = useRef("");
  const loadedRef = useRef(false);
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, () => null);
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");

  pathnameRef.current = pathname;

  const sendPageView = (path: string) => {
    if (!window.gtag) return;
    const pagePath = path + window.location.search;
    if (lastPageRef.current === pagePath) return;
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
    lastPageRef.current = pagePath;
  };

  useEffect(() => {
    if (!gtmId || consent !== "accepted") {
      if (consent === "rejected") {
        window.gtag?.("consent", "update", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
        lastPageRef.current = "";
      }
      return;
    }

    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
    }

    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    const handleLoad = () => {
      window.__fardachiGtmLoaded = true;
      loadedRef.current = true;
      // The GTM Google tag sends the initial page_view on Initialization.
      // Subsequent App Router navigations are sent below.
      lastPageRef.current = pathnameRef.current + window.location.search;
    };

    if (window.__fardachiGtmLoaded) {
      loadedRef.current = true;
      sendPageView(pathnameRef.current);
      return;
    }

    const existing = document.getElementById("fardachi-gtm-script") as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", handleLoad, {once: true});
      return () => existing.removeEventListener("load", handleLoad);
    }

    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "fardachi-gtm-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    script.addEventListener("load", handleLoad, {once: true});
    document.head.appendChild(script);
    return () => script.removeEventListener("load", handleLoad);
  }, [consent]);

  useEffect(() => {
    if (consent === "accepted" && loadedRef.current) sendPageView(pathname);
  }, [pathname, consent]);

  const choose = (choice: Exclude<ConsentChoice, null>) => {
    if (choice === "rejected") {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      lastPageRef.current = "";
    }
    persistConsent(choice);
  };

  const reopenSettings = () => {
    window.gtag?.("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    lastPageRef.current = "";
    persistConsent(null);
  };

  if (!gtmId) return null;

  const panelStyle = {
    position: "fixed" as const,
    insetInline: "16px",
    bottom: "16px",
    zIndex: 1000,
    maxWidth: "720px",
    marginInline: "auto",
    padding: "16px",
    border: "1px solid #d9e2e9",
    borderRadius: "14px",
    background: "#ffffff",
    color: "#172b3b",
    boxShadow: "0 8px 32px rgba(20, 40, 60, 0.16)",
    fontSize: "14px",
    lineHeight: 1.7,
  };

  const buttonStyle = {
    minHeight: "42px",
    padding: "8px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd6df",
    background: "#f6f8fa",
    color: "#172b3b",
    cursor: "pointer",
    fontWeight: 600,
  };

  if (consent === null) {
    return (
      <section dir={isEnglish ? "ltr" : "rtl"} lang={isEnglish ? "en" : "fa"} role="dialog" aria-label={isEnglish ? "Analytics privacy choices" : "تنظیم رضایت تحلیل بازدید"}>
        <div style={panelStyle}>
          <p style={{margin: "0 0 10px"}}>
            {isEnglish
              ? "Fardachi can use Google Analytics to understand which pages are useful. Analytics is optional and will load only if you accept. You can change your choice later."
              : "فرداچی برای شناخت صفحات مفیدتر می‌تواند از گوگل آنالیتیکس استفاده کند. این ابزار اختیاری است و فقط با موافقت شما بارگذاری می‌شود. هر زمان بخواهید می‌توانید انتخابتان را تغییر دهید."}
          </p>
          <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
            <button type="button" style={{...buttonStyle, background: "#073b68", color: "#ffffff", borderColor: "#073b68"}} onClick={() => choose("accepted")}>
              {isEnglish ? "Accept analytics" : "موافقت با آمار بازدید"}
            </button>
            <button type="button" style={buttonStyle} onClick={() => choose("rejected")}>
              {isEnglish ? "Reject" : "رد کردن"}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <button
      type="button"
      onClick={reopenSettings}
      aria-label={isEnglish ? "Change analytics privacy choice" : "تغییر تنظیمات حریم خصوصی آمار"}
      style={{
        position: "fixed",
        insetInlineStart: "12px",
        bottom: "12px",
        zIndex: 999,
        border: "1px solid #d9e2e9",
        borderRadius: "999px",
        padding: "6px 10px",
        background: "#ffffff",
        color: "#40566a",
        fontSize: "12px",
        cursor: "pointer",
        boxShadow: "0 2px 10px rgba(20,40,60,.10)",
      }}
    >
      {isEnglish ? "Privacy settings" : "تنظیمات حریم خصوصی"}
    </button>
  );
}
