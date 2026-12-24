"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { ShieldCheck, X } from "lucide-react";
import { COOKIE_CONSENT_KEY, GA_MEASUREMENT_ID } from "@/lib/analytics";

export default function CookieConsentBanner() {
  const [consent, setConsent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved) {
        setConsent(JSON.parse(saved));
        setVisible(false);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpenPreferences = () => setVisible(true);
    window.addEventListener("axonova:open-cookie-settings", handleOpenPreferences);
    return () => {
      window.removeEventListener("axonova:open-cookie-settings", handleOpenPreferences);
    };
  }, []);

  const saveConsent = (analyticsAccepted) => {
    const next = {
      essential: true,
      analytics: analyticsAccepted,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setConsent(next);
    setVisible(false);
  };

  return (
    <>
      {consent?.analytics && GA_MEASUREMENT_ID ? (
        <>
          <Script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {visible && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          style={{
            position: "fixed",
            bottom: "20px",
            left: "20px",
            right: "20px",
            maxWidth: "560px",
            zIndex: 1055,
            backgroundColor: "#0b3937",
            color: "#ffffff",
            borderRadius: "16px",
            border: "1px solid rgba(169, 250, 96, 0.35)",
            boxShadow: "0 18px 45px rgba(11, 57, 55, 0.35)",
            padding: "20px 22px",
          }}
        >
          <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={20} style={{ color: "#a9fa60", flexShrink: 0 }} />
              <strong style={{ fontSize: "15px", color: "#a9fa60" }}>
                Your Privacy &amp; Cookie Settings (UK GDPR)
              </strong>
            </div>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              aria-label="Close cookie banner"
              style={{
                background: "transparent",
                border: "none",
                color: "#cfe2dd",
                cursor: "pointer",
                padding: "2px",
              }}
            >
              <X size={18} />
            </button>
          </div>
          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.55,
              color: "#e2efec",
              marginBottom: "14px",
            }}
          >
            We use essential cookies for your shop basket and security, plus optional
            Google Analytics cookies to improve our AI training and advisory services.
            Analytics remains paused unless you accept. See our{" "}
            <Link
              href="/cookie-policy"
              style={{ color: "#a9fa60", textDecoration: "underline" }}
            >
              Cookie Policy
            </Link>
            .
          </p>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveConsent(true)}
              style={{
                backgroundColor: "#a9fa60",
                color: "#0b3937",
                border: "none",
                borderRadius: "999px",
                padding: "8px 18px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Accept All Cookies
            </button>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              style={{
                backgroundColor: "transparent",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.45)",
                borderRadius: "999px",
                padding: "8px 18px",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
}
