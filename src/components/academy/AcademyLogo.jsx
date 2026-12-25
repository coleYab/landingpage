import React from "react";

/**
 * Axonova AI Academy of London SVG Sub-Brand Logos (Crest, Monogram Seal, Horizontal Lockup).
 */
export default function AcademyLogo({ variant = "crest", dark = true, size = 56 }) {
  const strokeColor = dark ? "#ffffff" : "#0b3937";
  const fillBg = dark ? "#0b3937" : "#ffffff";
  const lime = "#a9fa60";

  if (variant === "horizontal") {
    return (
      <div className="d-inline-flex align-items-center gap-3">
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M8 29L20 11L32 29" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 29L25 17" stroke={lime} strokeWidth="4" strokeLinecap="round" />
          <path d="M21 17H26V22" stroke={lime} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="fw-bold" style={{ color: strokeColor, letterSpacing: "1px", fontSize: "16px" }}>
          AXONOVA
        </span>
        <span style={{ width: "1px", height: "20px", backgroundColor: dark ? "rgba(255,255,255,0.3)" : "rgba(11,57,55,0.25)" }} />
        <span
          className="px-2 py-1 rounded-2 fw-bold"
          style={{ backgroundColor: lime, color: "#0b3937", fontSize: "11px", letterSpacing: "0.7px" }}
        >
          AI ACADEMY &bull; LONDON
        </span>
      </div>
    );
  }

  if (variant === "seal") {
    return (
      <svg width={size} height={size} viewBox="0 0 72 72" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill={fillBg} stroke={lime} strokeWidth="3" />
        <circle cx="36" cy="36" r="27" stroke="rgba(169,250,96,0.35)" strokeWidth="1" />
        <path d="M24 47L36 22L48 47" stroke={strokeColor} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 43L44 29" stroke={lime} strokeWidth="3.8" strokeLinecap="round" />
        <path d="M39 29H44.5V34.5" stroke={lime} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="34" r="2" fill={lime} />
      </svg>
    );
  }

  // Default: Executive Crest (matching 01-academy-london-page.jpg & 07-academy-logo-concepts.jpg)
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" aria-hidden="true">
      {/* Graduation cap */}
      <path d="M36 9L52 16L36 23L20 16L36 9Z" fill={lime} />
      <path d="M26 20V25C26 27 30.5 29 36 29C41.5 29 46 27 46 25V20" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M51 17V25" stroke={lime} strokeWidth="2" strokeLinecap="round" />
      {/* Shield */}
      <path
        d="M17 26H55V42C55 53 46.5 60.5 36 65C25.5 60.5 17 53 17 42V26Z"
        fill={fillBg}
        stroke={lime}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Axonova Arrow Monogram */}
      <path d="M25 50L36 33L47 50" stroke={strokeColor} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31 48L44 36" stroke={lime} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M39 36H44.5V41.5" stroke={lime} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
