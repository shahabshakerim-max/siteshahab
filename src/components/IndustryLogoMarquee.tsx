"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

type Brand = { name: string; domain: string; kind: string; slug?: string; mark: string };
const brands: Brand[] = [
  { name: "Marriott International", domain: "marriott.com", kind: "گروه هتل", slug: "marriott", mark: "M" },
  { name: "Hilton", domain: "hilton.com", kind: "گروه هتل", slug: "hilton", mark: "H" },
  { name: "Accor", domain: "group.accor.com", kind: "گروه هتل", slug: "accor", mark: "A" },
  { name: "Hyatt", domain: "hyatt.com", kind: "گروه هتل", slug: "hyatt", mark: "H" },
  { name: "IHG Hotels & Resorts", domain: "ihg.com", kind: "گروه هتل", slug: "ihg", mark: "IHG" },
  { name: "Radisson Hotel Group", domain: "radissonhotels.com", kind: "گروه هتل", slug: "radissonhotels", mark: "R" },
  { name: "Four Seasons", domain: "fourseasons.com", kind: "گروه هتل", mark: "FS" },
  { name: "Jumeirah", domain: "jumeirah.com", kind: "گروه هتل", mark: "J" },
  { name: "Wyndham Hotels", domain: "wyndhamhotels.com", kind: "گروه هتل", mark: "W" },
  { name: "آسا سیستم (نرم‌افزار آس)", domain: "aacir.com", kind: "فناوری هتلداری ایران", mark: "آس" },
  { name: "Oracle Hospitality", domain: "oracle.com/hospitality", kind: "PMS و فناوری هتل", slug: "oracle", mark: "O" },
  { name: "Mews", domain: "mews.com", kind: "PMS ابری", mark: "M" },
  { name: "Cloudbeds", domain: "cloudbeds.com", kind: "PMS و مدیریت توزیع", slug: "cloudbeds", mark: "C" },
  { name: "SiteMinder", domain: "siteminder.com", kind: "توزیع و درآمد هتل", slug: "siteminder", mark: "S" },
  { name: "Duetto", domain: "duettocloud.com", kind: "مدیریت درآمد هتل", mark: "D" },
  { name: "IDeaS", domain: "ideas.com", kind: "مدیریت درآمد هتل", mark: "ID" },
  { name: "OpenTable", domain: "opentable.com", kind: "رزرو رستوران", mark: "OT" },
  { name: "HubSpot", domain: "hubspot.com", kind: "CRM و بازاریابی", slug: "hubspot", mark: "H" },
  { name: "Notion", domain: "notion.so", kind: "مدیریت دانش", slug: "notion", mark: "N" },
  { name: "Slack", domain: "slack.com", kind: "همکاری تیمی", slug: "slack", mark: "S" },
  { name: "Canva", domain: "canva.com", kind: "تولید محتوای بصری", slug: "canva", mark: "C" },
  { name: "Make", domain: "make.com", kind: "اتوماسیون", slug: "make", mark: "M" },
  { name: "n8n", domain: "n8n.io", kind: "اتوماسیون و اتصال", slug: "n8n", mark: "n8n" },
  { name: "Firecrawl", domain: "firecrawl.dev", kind: "استخراج داده وب", slug: "firecrawl", mark: "F" },
];

function BrandMark({ brand }: { brand: Brand }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="brand-marquee-logo" aria-hidden="true">
      {brand.slug && !failed ? (
        <Image
          src={`https://cdn.simpleicons.org/${brand.slug}`}
          alt=""
          width={34}
          height={34}
          unoptimized
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="brand-marquee-fallback">{brand.mark}</span>
      )}
    </span>
  );
}

export default function IndustryLogoMarquee() {
  const windowRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const viewport = windowRef.current;
    if (!viewport) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      if (paused || !viewport.isConnected) return;
      const halfWidth = viewport.scrollWidth / 2;
      if (halfWidth > 0 && viewport.scrollLeft >= halfWidth) viewport.scrollLeft -= halfWidth;
      else viewport.scrollLeft += 0.7;
    }, 20);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: -1 | 1) => {
    windowRef.current?.scrollBy({ left: direction * 310, behavior: "smooth" });
    setPaused(true);
    window.setTimeout(() => setPaused(false), 1800);
  };

  return (
    <section className="container brand-marquee-section" aria-label="برندهای هتل، نرم‌افزار و ابزارهای معرفی‌شده">
      <div className="brand-marquee-heading">
        <span className="eyebrow">اکوسیستم هتلداری و فناوری</span>
        <h2>برندها و ابزارهای قابل بررسی</h2>
        <p>نام و نشانی رسمی برندها؛ برای مشاهده وب‌سایت اصلی روی هر نشان کلیک کنید.</p>
      </div>
      <div className="brand-marquee-controls">
        <button type="button" onClick={() => move(-1)} aria-label="حرکت به سمت راست" title="حرکت به سمت راست"><ChevronRight size={19} /></button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "ادامه حرکت لوگوها" : "توقف حرکت لوگوها"} title={paused ? "ادامه حرکت" : "توقف حرکت"}>{paused ? "ادامه" : "توقف"}</button>
        <button type="button" onClick={() => move(1)} aria-label="حرکت به سمت چپ" title="حرکت به سمت چپ"><ChevronLeft size={19} /></button>
      </div>
      <div
        ref={windowRef}
        className="brand-marquee-window"
        role="region"
        aria-label="نوار قابل پیمایش برندها"
        tabIndex={0}
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="brand-marquee-track">
          {[0, 1].map((set) => (
            <div className="brand-marquee-set" key={set} aria-hidden={set === 1}>
              {brands.map((brand) => (
                <a
                  className="brand-marquee-item"
                  href={`https://${brand.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={brand.name}
                  tabIndex={set === 1 ? -1 : 0}
                  title={`وب‌سایت رسمی ${brand.name}`}
                  dir="rtl"
                >
                  <BrandMark brand={brand} />
                  <span>{brand.name}</span>
                  <small>{brand.kind}</small>
                  <ExternalLink className="brand-marquee-external" size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="brand-marquee-disclaimer">معرفی مستقل ابزارها و برندها؛ درج نام به معنی تأیید تجاری یا وجود همکاری رسمی با فرداچی نیست.</p>
    </section>
  );
}
