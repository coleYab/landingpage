"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  COOKIE_CONSENT_KEY,
  GA_MEASUREMENT_ID,
  clearAnalyticsCookies,
} from "@/lib/analytics";

export default function CookieConsentBanner() {
  const [consent, setConsent] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setConsent(parsed);
        setAnalyticsDraft(Boolean(parsed?.analytics));
        setVisible(false);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpenPreferences = () => {
      try {
        const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
        if (saved) {
          setAnalyticsDraft(Boolean(JSON.parse(saved)?.analytics));
        }
      } catch {
        setAnalyticsDraft(false);
      }
      setShowPrefs(true);
      setVisible(true);
    };

    window.addEventListener("axonova:open-cookie-settings", handleOpenPreferences);
    return () => {
      window.removeEventListener(
        "axonova:open-cookie-settings",
        handleOpenPreferences
      );
    };
  }, []);

  const saveConsent = (analyticsAccepted) => {
    const next = {
      version: 1,
      essential: true,
      analytics: Boolean(analyticsAccepted),
      regionScope: "UK_EU_GDPR_PECR",
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }

    if (!analyticsAccepted) {
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied",
        });
      }
      clearAnalyticsCookies();
    } else if (
      typeof window !== "undefined" &&
      typeof window.gtag === "function"
    ) {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      });
    }

    setAnalyticsDraft(Boolean(analyticsAccepted));
    setConsent(next);
    setShowPrefs(false);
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
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'granted'
              });
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {visible && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Privacy and cookie preferences"
          style={{
            position: "fixed",
            bottom: "20px",
            left: "20px",
            right: "20px",
            maxWidth: "580px",
            zIndex: 1055,
            backgroundColor: "#062422",
            color: "#ffffff",
            borderRadius: "16px",
            border: "1px solid rgba(169, 250, 96, 0.52)",
            boxShadow: "0 20px 55px rgba(0, 0, 0, 0.52)",
            padding: "20px 22px",
          }}
        >
          <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={20} style={{ color: "#a9fa60", flexShrink: 0 }} />
              <strong style={{ fontSize: "15px", color: "#a9fa60" }}>
                Cookie Settings
              </strong>
            </div>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              aria-label="Reject non-essential cookies and close banner"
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
              marginBottom: "12px",
            }}
          >
            We use essential cookies to keep your cart and site working. Optional
            analytics cookies stay off unless you allow them.{" "}
            <Link
              href="/cookie-policy"
              style={{ color: "#a9fa60", textDecoration: "underline" }}
            >
              Cookie Policy
            </Link>{" "}
            &bull;{" "}
            <Link
              href="/privacy-policy"
              style={{ color: "#a9fa60", textDecoration: "underline" }}
            >
              Privacy Policy
            </Link>
          </p>

          {showPrefs && (
            <div
              className="rounded-3 p-3 mb-3"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              <div className="d-flex justify-content-between align-items-start gap-3 mb-2 pb-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                <div>
                  <div className="fw-bold" style={{ fontSize: "13px", color: "#ffffff" }}>
                    Essential
                  </div>
                  <div style={{ fontSize: "11.5px", color: "#cde2dd" }}>
                    Required for your cart, security, and saved cookie choice.
                  </div>
                </div>
                <span
                  className="px-2 py-1 rounded-pill flex-shrink-0"
                  style={{
                    backgroundColor: "rgba(169,250,96,0.2)",
                    color: "#a9fa60",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  Always On
                </span>
              </div>

              <label
                className="d-flex justify-content-between align-items-start gap-3 mb-0"
                style={{ cursor: "pointer" }}
              >
                <div>
                  <div className="fw-bold" style={{ fontSize: "13px", color: "#ffffff" }}>
                    Analytics
                  </div>
                  <div style={{ fontSize: "11.5px", color: "#cde2dd" }}>
                    Helps us understand how visitors use the site so we can improve it.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(e) => setAnalyticsDraft(e.target.checked)}
                  style={{
                    width: "18px",
                    height: "18px",
                    marginTop: "2px",
                    accentColor: "#a9fa60",
                    flexShrink: 0,
                    cursor: "pointer",
                  }}
                />
              </label>
            </div>
          )}

          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              onClick={() => saveConsent(false)}
              style={{
                backgroundColor: "#ffffff",
                color: "#0b3937",
                border: "1px solid #ffffff",
                borderRadius: "999px",
                padding: "9px 18px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Reject Non-Essential
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true)}
              style={{
                backgroundColor: "#a9fa60",
                color: "#0b3937",
                border: "1px solid #a9fa60",
                borderRadius: "999px",
                padding: "9px 18px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Accept All
            </button>
            {showPrefs ? (
              <button
                type="button"
                onClick={() => saveConsent(analyticsDraft)}
                style={{
                  backgroundColor: "transparent",
                  color: "#a9fa60",
                  border: "1px solid rgba(169,250,96,0.55)",
                  borderRadius: "999px",
                  padding: "9px 16px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="d-inline-flex align-items-center gap-1"
                style={{
                  backgroundColor: "transparent",
                  color: "#e2efec",
                  border: "1px solid rgba(255,255,255,0.35)",
                  borderRadius: "999px",
                  padding: "9px 15px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <SlidersHorizontal size={13} /> Manage Preferences
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
