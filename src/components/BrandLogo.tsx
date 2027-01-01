"use client";
import { useState } from "react";

type BrandLogoProps = { src: string; name: string; websiteUrl?: string; width?: number; height?: number };

export default function BrandLogo({ src, name, width = 40, height = 40 }: BrandLogoProps) {
  const [failed, setFailed] = useState(!src);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase();

  if (failed || !src) {
    return (
      <span
        role="img"
        aria-label={name + " brand mark"}
        className="brand-logo-fallback"
        style={{
          width, height, display: "inline-flex", flex: "none", alignItems: "center",
          justifyContent: "center", boxSizing: "border-box", overflow: "hidden",
          borderRadius: 9, background: "#eef1f4", color: "#253449", fontWeight: 750,
          fontSize: Math.max(12, Math.min(width, height) * 0.34), letterSpacing: "-0.04em", lineHeight: 1,
        }}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name + " logo"}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      style={{ display: "block", width, height, maxWidth: "100%", maxHeight: "100%", objectFit: "contain", flex: "none" }}
    />
  );
}
