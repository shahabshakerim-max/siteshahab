"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";

type Brand = { name: string; domain: string; kind: string; logo: string; href: string };
const brands: Brand[] = [
  { name: "Oracle Hospitality Integration Platform", domain: "oracle.com", kind: "اتصال و API هتلداری", logo: "/brands/oracle.svg", href: "/software#catalog-12" },
  { name: "SiteMinder", domain: "siteminder.com", kind: "مدیریت کانال و توزیع", logo: "https://cdn.simpleicons.org/siteminder", href: "/software#catalog-13" },
  { name: "Duetto", domain: "duettocloud.com", kind: "مدیریت درآمد هتل", logo: "https://duettocloud.com/favicon.ico", href: "/software#catalog-14" },
  { name: "IDeaS", domain: "ideas.com", kind: "مدیریت درآمد هتل", logo: "https://ideas.com/favicon.ico", href: "/software#catalog-15" },
  { name: "Revinate", domain: "revinate.com", kind: "CRM و بازاریابی هتل", logo: "https://revinate.com/favicon.ico", href: "/software#catalog-16" },
  { name: "TrustYou", domain: "trustyou.com", kind: "تحلیل بازخورد مهمان", logo: "https://trustyou.com/favicon.ico", href: "/software#catalog-17" },
  { name: "Oracle MICROS", domain: "oracle.com", kind: "فناوری رستوران و F&B", logo: "/brands/oracle.svg", href: "/software#catalog-18" },
  { name: "Power BI", domain: "powerbi.microsoft.com", kind: "تحلیل داده و داشبورد", logo: "/brands/microsoft-power-bi.svg", href: "/software#catalog-19" },
  { name: "Zapier", domain: "zapier.com", kind: "اتوماسیون گردش‌کار", logo: "/brands/zapier.svg", href: "/software#catalog-20" },

  { name: "Radisson Hotel Group", domain: "radissonhotels.com", kind: "مطالعه موردی هتل و بازاریابی AI", logo: "https://cdn.simpleicons.org/radissonhotels", href: "/knowledge/radisson-commercial-ai" },
  { name: "Point Hotel Brisbane", domain: "pointhotel.com.au", kind: "مطالعه موردی تجربه مهمان", logo: "https://pointhotel.com.au/favicon.ico", href: "/knowledge/hotel-guest-messaging" },
  { name: "آسا سیستم (AAC)", domain: "aacir.com", kind: "PMS بومی هتلداری", logo: "https://aacir.com/favicon.ico", href: "/software#catalog-1" },
  { name: "مسافر | سیکاس", domain: "cycass.com", kind: "PMS بومی هتلداری · نرم‌افزار مسافر", logo: "https://cycass.com/favicon.ico", href: "/software#catalog-2" },
  { name: "NPZ", domain: "npz.co", kind: "PMS بومی هتلداری", logo: "https://npz.co/favicon.ico", href: "/software#catalog-3" },
  { name: "رومکسا", domain: "roomexa.ir", kind: "PMS بومی هتلداری", logo: "https://roomexa.ir/favicon.ico", href: "/software#catalog-4" },
  { name: "میدا", domain: "mida-co.ir", kind: "سامانه رزرو و مدیریت اقامت", logo: "https://mida-co.ir/favicon.ico", href: "/software#catalog-5" },
  { name: "نکسورا", domain: "nexoura.ir", kind: "سامانه مدیریت و رزرو", logo: "https://nexoura.ir/favicon.ico", href: "/software#catalog-6" },
  { name: "Oracle Hospitality OPERA Cloud", domain: "oracle.com", kind: "PMS و فناوری هتل", logo: "/brands/oracle.svg", href: "/software#catalog-7" },
  { name: "Mews", domain: "mews.com", kind: "PMS ابری", logo: "https://cdn.simpleicons.org/mews", href: "/software#catalog-8" },
  { name: "Cloudbeds", domain: "cloudbeds.com", kind: "PMS و مدیریت توزیع", logo: "https://cdn.simpleicons.org/cloudbeds", href: "/software#catalog-9" },
  { name: "HiJiffy", domain: "hijiffy.com", kind: "هوش مصنوعی ارتباط با مهمان", logo: "https://hijiffy.com/favicon.ico", href: "/software#catalog-10" },
  { name: "Canary Technologies", domain: "canarytechnologies.com", kind: "تجربه دیجیتال مهمان", logo: "https://canarytechnologies.com/favicon.ico", href: "/software#catalog-11" },
  { name: "ALL Accor", domain: "all.accor.com", kind: "وفاداری و خدمات سفر", logo: "https://cdn.simpleicons.org/accor", href: "/software#plugins" },
  { name: "Tripsy", domain: "tripsy.app", kind: "برنامه‌ریزی سفر", logo: "https://tripsy.app/favicon.ico", href: "/software#catalog-27" },
  { name: "OpenTable", domain: "opentable.com", kind: "رزرو رستوران", logo: "https://cdn.simpleicons.org/opentable", href: "/software#catalog-28" },
  { name: "HubSpot", domain: "hubspot.com", kind: "CRM و بازاریابی", logo: "/brands/hubspot.svg", href: "/software#catalog-29" },
  { name: "Notion", domain: "notion.so", kind: "مدیریت دانش", logo: "/brands/notion.svg", href: "/software#catalog-30" },
  { name: "Slack", domain: "slack.com", kind: "همکاری تیمی", logo: "/brands/slack.svg", href: "/software#catalog-31" },
  { name: "Supermetrics", domain: "supermetrics.com", kind: "گزارش‌گیری بازاریابی", logo: "https://cdn.simpleicons.org/supermetrics", href: "/software#catalog-32" },
  { name: "Canva", domain: "canva.com", kind: "طراحی محتوای بازاریابی", logo: "https://cdn.simpleicons.org/canva", href: "/software#catalog-33" },
  { name: "Make", domain: "make.com", kind: "اتوماسیون", logo: "/brands/make.svg", href: "/software#catalog-34" },
  { name: "n8n", domain: "n8n.io", kind: "اتوماسیون و اتصال API", logo: "/brands/n8n.svg", href: "/software#catalog-35" },
  { name: "Firecrawl", domain: "firecrawl.dev", kind: "پژوهش و داده وب", logo: "/brands/firecrawl.svg", href: "/software#catalog-36" },
  { name: "Claude", domain: "claude.ai", kind: "دستیار هوش مصنوعی", logo: "https://cdn.simpleicons.org/claude", href: "/software#catalog-25" },
  { name: "ChatGPT", domain: "chatgpt.com", kind: "دستیار هوش مصنوعی", logo: "/brands/openai.svg", href: "/software#catalog-23" },
  { name: "Gemini", domain: "gemini.google.com", kind: "دستیار هوش مصنوعی", logo: "/brands/google-gemini.svg", href: "/software#catalog-24" },
];

function BrandCard({ brand, decorative = false, localePrefix = "" }: { brand: Brand; decorative?: boolean; localePrefix?: string }) {
  const [logoSrc, setLogoSrc] = useState(brand.logo);
  const [failed, setFailed] = useState(false);
  const googleLogo = `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(`https://${brand.domain}`)}&sz=128`;
  return (
    <a className="brand-marquee-item" href={brand.name === "ALL Accor" && localePrefix ? "/en/software#integrations" : `${localePrefix}${brand.href}`} title={`مشاهده معرفی ${brand.name} در فهرست نرم‌افزارها و ابزارهای فرداچی`} dir="rtl" draggable={false} tabIndex={decorative ? -1 : 0}>
      <span className="brand-marquee-logo">
        {failed ? <span className="brand-marquee-fallback" aria-label={`نشان متنی ${brand.name}`}>{brand.name.includes("سیکاس") || brand.name.includes("مسافر") ? "مسافر" : brand.name.slice(0, 2)}</span> : <Image src={logoSrc} alt={`لوگوی ${brand.name}`} width={42} height={42} unoptimized onError={() => { if (!logoSrc.startsWith("/brands/") && logoSrc !== googleLogo) setLogoSrc(googleLogo); else setFailed(true); }} />}
      </span>
      <span>{brand.name}</span>
      <small>{brand.kind}</small>
      <ExternalLink className="brand-marquee-external" size={12} aria-hidden="true" />
    </a>
  );
}

export default function IndustryLogoMarquee() {
  const pathname = usePathname();
  const localePrefix = pathname.startsWith("/en") ? "/en" : "";
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const pointerId = useRef<number | null>(null);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (interacting || dragging.current || !viewport.isConnected) return;
      const loopWidth = viewport.scrollWidth / 2;
      if (loopWidth > 0 && viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
      else viewport.scrollLeft += 0.65;
    }, 16);
    return () => window.clearInterval(timer);
  }, [interacting]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") {
      setInteracting(true);
      return;
    }
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragging.current = true;
    moved.current = false;
    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    startScroll.current = viewport.scrollLeft;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
    setInteracting(true);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || pointerId.current !== event.pointerId) return;
    const delta = event.clientX - startX.current;
    if (Math.abs(delta) > 4) moved.current = true;
    if (viewportRef.current) viewportRef.current.scrollLeft = startScroll.current - delta;
  };
  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    if (!dragging.current || pointerId.current !== event.pointerId) return;
    dragging.current = false;
    pointerId.current = null;
    viewportRef.current?.classList.remove("is-dragging");
    setInteracting(false);
  };

  return (
    <section className="container brand-marquee-section" aria-label="برندهای هتل، نرم‌افزار و ابزارهای معرفی‌شده">
      <div className="brand-marquee-heading">
        <span className="eyebrow">اکوسیستم هتلداری و فناوری</span>
        <h2>برندها و ابزارهای قابل بررسی</h2>
        <p>لوگوی برندها از منابع تصویری رسمی یا مجموعه نشان‌های برند؛ برای مشاهده معرفی و جزئیات هر برند در فهرست نرم‌افزارها و ابزارها روی لوگو کلیک کنید. برای جابه‌جایی، نوار را با ماوس بکشید یا روی موبایل لمس و حرکت دهید.</p>
      </div>
      <div
        ref={viewportRef}
        className="brand-marquee-window"
        role="region"
        aria-label="نوار خودکار و قابل کشیدن لوگوها"
        tabIndex={0}
        dir="ltr"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={() => { if (!dragging.current) setInteracting(false); }}
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => { if (!dragging.current) setInteracting(false); }}
        onFocus={() => setInteracting(true)}
        onBlur={() => setInteracting(false)}
        onClickCapture={(event) => { if (moved.current) { event.preventDefault(); event.stopPropagation(); moved.current = false; } }}
      >
        <div className="brand-marquee-track">
          {[0, 1].map((set) => (
            <div className="brand-marquee-set" key={set} aria-hidden={set === 1}>
              {brands.map((brand) => <BrandCard brand={brand} key={brand.name} decorative={set === 1} localePrefix={localePrefix} />)}
            </div>
          ))}
        </div>
      </div>
      <p className="brand-marquee-disclaimer">معرفی مستقل ابزارها و برندها؛ درج نام به معنی تأیید تجاری یا وجود همکاری رسمی با فرداچی نیست.</p>
    </section>
  );
}
