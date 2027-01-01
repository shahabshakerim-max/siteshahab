"use client";
import { useState } from "react";

type BrandLogoProps = {
  src: string;
  name: string;
  websiteUrl?: string;
  width?: number;
  height?: number;
};

export default function BrandLogo({ src, name, websiteUrl, width = 40, height = 40 }: BrandLogoProps) {
  const [imageSrc, setImageSrc] = useState(src);
  const [usedDomainFallback, setUsedDomainFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  const initials = name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase();

  function handleImageError() {
    if (!usedDomainFallback && websiteUrl) {
      try {
        const domain = new URL(websiteUrl).hostname;
        setImageSrc("https://www.google.com/s2/favicons?domain=" + encodeURIComponent(domain) + "&sz=128");
        setUsedDomainFallback(true);
        return;
      } catch {
        // An invalid vendor URL falls through to the accessible text mark.
      }
    }
    setFailed(true);
  }

  if (failed) {
    return (
      <span
        role="img"
        aria-label={name + " brand mark"}
        className="brand-logo-fallback"
        style={{
          width,
          height,
          display: "inline-flex",
          flex: "none",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
          overflow: "hidden",
          borderRadius: 9,
          background: "#eef1f4",
          color: "#253449",
          fontWeight: 750,
          fontSize: Math.max(12, Math.min(width, height) * 0.34),
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={name + " logo"}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={handleImageError}
      style={{ display: "block", width, height, maxWidth: "100%", maxHeight: "100%", objectFit: "contain", flex: "none" }}
    />
  );
}
