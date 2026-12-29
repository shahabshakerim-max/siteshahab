"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

type Brand = { name: string; domain: string; kind: string; logo: string };
const brands: Brand[] = [
  { name: "Marriott International", domain: "marriott.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/marriott" },
  { name: "Hilton", domain: "hilton.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/hilton" },
  { name: "Accor", domain: "group.accor.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/accor" },
  { name: "Hyatt", domain: "hyatt.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/hyatt" },
  { name: "IHG Hotels & Resorts", domain: "ihg.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/ihg" },
  { name: "Radisson Hotel Group", domain: "radissonhotels.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/radissonhotels" },
  { name: "Four Seasons", domain: "fourseasons.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/fourseasons" },
  { name: "Jumeirah", domain: "jumeirah.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/jumeirah" },
  { name: "Wyndham Hotels", domain: "wyndhamhotels.com", kind: "گروه هتل", logo: "https://cdn.simpleicons.org/wyndhamhotels" },
  { name: "آسا سیستم", domain: "aacir.com", kind: "نرم‌افزار هتلداری ایران", logo: "https://aacir.com/favicon.ico" },
  { name: "سیکاس مسافر", domain: "cycass.com", kind: "نرم‌افزار هتلداری ایران", logo: "https://cycass.com/favicon.ico" },
  { name: "Oracle Hospitality", domain: "oracle.com/hospitality", kind: "PMS و فناوری هتل", logo: "https://cdn.simpleicons.org/oracle" },
  { name: "Mews", domain: "mews.com", kind: "PMS ابری", logo: "https://cdn.simpleicons.org/mews" },
  { name: "Cloudbeds", domain: "cloudbeds.com", kind: "PMS و مدیریت توزیع", logo: "https://cdn.simpleicons.org/cloudbeds" },
  { name: "SiteMinder", domain: "siteminder.com", kind: "توزیع و درآمد هتل", logo: "https://cdn.simpleicons.org/siteminder" },
  { name: "Duetto", domain: "duettocloud.com", kind: "مدیریت درآمد هتل", logo: "https://cdn.simpleicons.org/duetto" },
  { name: "IDeaS", domain: "ideas.com", kind: "مدیریت درآمد هتل", logo: "https://cdn.simpleicons.org/ideas" },
  { name: "OpenTable", domain: "opentable.com", kind: "رزرو رستوران", logo: "https://cdn.simpleicons.org/opentable" },
  { name: "HubSpot", domain: "hubspot.com", kind: "CRM و بازاریابی", logo: "https://cdn.simpleicons.org/hubspot" },
  { name: "Notion", domain: "notion.so", kind: "مدیریت دانش", logo: "https://cdn.simpleicons.org/notion" },
  { name: "Slack", domain: "slack.com", kind: "همکاری تیمی", logo: "https://cdn.simpleicons.org/slack" },
  { name: "Canva", domain: "canva.com", kind: "تولید محتوای بصری", logo: "https://cdn.simpleicons.org/canva" },
  { name: "Make", domain: "make.com", kind: "اتوماسیون", logo: "https://cdn.simpleicons.org/make" },
  { name: "n8n", domain: "n8n.io", kind: "اتوماسیون و اتصال", logo: "https://cdn.simpleicons.org/n8n" },
  { name: "Firecrawl", domain: "firecrawl.dev", kind: "استخراج داده وب", logo: "https://cdn.simpleicons.org/firecrawl" },
];

function BrandCard({ brand, decorative = false }: { brand: Brand; decorative?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <a className="brand-marquee-item" href={`https://${brand.domain}`} target="_blank" rel="noopener noreferrer" title={`وب‌سایت رسمی ${brand.name}`} dir="rtl" draggable={false} tabIndex={decorative ? -1 : 0}>
      <span className="brand-marquee-logo">
        <Image src={brand.logo} alt={`لوگوی ${brand.name}`} width={42} height={42} unoptimized onError={() => setFailed(true)} />
      </span>
      <span>{brand.name}</span>
      <small>{brand.kind}</small>
      <ExternalLink className="brand-marquee-external" size={12} aria-hidden="true" />
    </a>
  );
}

export default function IndustryLogoMarquee() {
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
    if (event.pointerType === "touch") return;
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
        <p>لوگوی برندها از منابع تصویری رسمی یا مجموعه نشان‌های برند؛ برای ورود به وب‌سایت اصلی روی لوگو کلیک کنید. برای جابه‌جایی، نوار را با ماوس بکشید یا روی موبایل لمس و حرکت دهید.</p>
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
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => { if (!dragging.current) setInteracting(false); }}
        onFocus={() => setInteracting(true)}
        onBlur={() => setInteracting(false)}
        onClickCapture={(event) => { if (moved.current) { event.preventDefault(); event.stopPropagation(); moved.current = false; } }}
      >
        <div className="brand-marquee-track">
          {[0, 1].map((set) => (
            <div className="brand-marquee-set" key={set} aria-hidden={set === 1}>
              {brands.map((brand) => <BrandCard brand={brand} key={brand.name} decorative={set === 1} />)}
            </div>
          ))}
        </div>
      </div>
      <p className="brand-marquee-disclaimer">معرفی مستقل ابزارها و برندها؛ درج نام به معنی تأیید تجاری یا وجود همکاری رسمی با فرداچی نیست.</p>
    </section>
  );
}
