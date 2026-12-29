import React from "react";

export default function ProductCoverArtwork({ product, compact = false }) {
  const isDark = product.coverTheme !== "light-teal";

  return (
    <div
      className="position-relative overflow-hidden d-flex flex-column justify-content-between"
      style={{
        height: compact ? "165px" : "240px",
        borderRadius: compact ? "12px" : "16px",
        padding: compact ? "16px" : "24px",
        background: isDark
          ? "linear-gradient(145deg, #072624 0%, #0b3937 65%, #165550 100%)"
          : "linear-gradient(145deg, #e7f5f1 0%, #d4ece5 65%, #c2e2d8 100%)",
        color: isDark ? "#ffffff" : "#0b3937",
        border: isDark ? "1px solid #16514d" : "1px solid #b9dad0",
      }}
    >
      {/* Geometric accent ribbon */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-24px",
          bottom: "-24px",
          width: compact ? "90px" : "140px",
          height: compact ? "90px" : "140px",
          backgroundColor: "#a9fa60",
          transform: "rotate(25deg)",
          opacity: isDark ? 0.92 : 0.78,
          borderRadius: "14px",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: compact ? "18px" : "28px",
          top: compact ? "14px" : "22px",
          width: compact ? "34px" : "52px",
          height: compact ? "34px" : "52px",
          borderRadius: "50%",
          backgroundColor: isDark
            ? "rgba(169,250,96,0.16)"
            : "rgba(11,57,55,0.08)",
        }}
      />

      <div className="position-relative z-1 d-flex justify-content-between align-items-center">
        <span
          className="fw-bold"
          style={{
            fontSize: compact ? "10px" : "12px",
            letterSpacing: "1px",
            color: isDark ? "#a9fa60" : "#0b3937",
          }}
        >
          AXONOVA
        </span>
        <span
          className="badge rounded-pill"
          style={{
            fontSize: "10px",
            backgroundColor: isDark ? "rgba(255,255,255,0.12)" : "#0b3937",
            color: isDark ? "#ffffff" : "#a9fa60",
          }}
        >
          {product.format}
        </span>
      </div>

      <div
        className="position-relative z-1"
        style={{ maxWidth: compact ? "85%" : "80%", paddingRight: "8px" }}
      >
        <div
          className="fw-bold text-uppercase mb-1"
          style={{
            fontSize: compact ? "10px" : "11px",
            letterSpacing: "0.8px",
            color: isDark ? "#a9fa60" : "#2d6058",
          }}
        >
          {product.functionArea}
        </div>
        <div
          className="fw-bold"
          style={{
            fontSize: compact ? "13.5px" : "17.5px",
            lineHeight: 1.25,
            overflowWrap: "break-word",
          }}
        >
          {product.title}
        </div>
      </div>

      <div
        className="position-relative z-1"
        style={{
          fontSize: compact ? "10px" : "11px",
          opacity: 0.8,
        }}
      >
        {(product.fileFormats || []).slice(0, 2).join(" • ")}
      </div>
    </div>
  );
}
