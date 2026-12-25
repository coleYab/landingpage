"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Mail, MailCheck, ArrowRight, Sparkles, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { trackNewsletterSubscribe } from "@/lib/analytics";

export default function NewsletterCapture({
  source = "resources",
  variant = "banner", // "banner" | "footer" | "compact"
  title = "Get Our Monthly Practical AI Briefing",
  subtitle = "Plus instant access to our Free HR Prompt Starter Pack (UK GDPR compliant).",
  buttonLabel = "Subscribe Free",
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success"|"error", message: string, confirmPreviewUrl?: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!email.trim()) {
      setStatus({ type: "error", message: "Please enter your work email address." });
      return;
    }
    if (!consent) {
      setStatus({
        type: "error",
        message: "Please tick the consent box to confirm you wish to receive email updates.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          consent: true,
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus({
          type: "error",
          message: data.error || "Unable to register subscription right now.",
        });
      } else {
        trackNewsletterSubscribe({ source });
        setStatus({
          type: "success",
          message:
            data.message ||
            "Please check your inbox and click the confirmation link to unlock your Starter Prompt Pack.",
          confirmPreviewUrl: data.confirmPreviewUrl,
        });
        setEmail("");
        setName("");
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (variant === "footer") {
    return (
      <div>
        <form onSubmit={handleSubmit}>
          <div
            className="d-flex align-items-center gap-2 mb-2"
            style={{
              backgroundColor: "rgba(5, 26, 25, 0.78)",
              border: "1px solid rgba(169, 250, 96, 0.3)",
              borderRadius: "12px",
              padding: "5px 5px 5px 12px",
              boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.22)",
            }}
          >
            <Mail size={15} style={{ color: "#a9fa60", flexShrink: 0 }} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work email address"
              aria-label="Work email address"
              className="axonova-dark-input border-0 bg-transparent w-100"
              style={{
                color: "#ffffff",
                fontSize: "13px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={submitting}
              aria-label="Subscribe to newsletter"
              className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "9px",
                background: "linear-gradient(135deg, #a9fa60 0%, #92ee3e 100%)",
                color: "#0b3937",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(169, 250, 96, 0.26)",
              }}
            >
              <ArrowRight size={16} />
            </button>
          </div>
          <label
            className="d-flex align-items-start gap-2 mt-2 mb-0"
            style={{
              fontSize: "11.5px",
              color: "#cde5df",
              cursor: "pointer",
              lineHeight: 1.45,
            }}
          >
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              style={{ marginTop: "3px", accentColor: "#a9fa60", flexShrink: 0 }}
            />
            <span>
              I agree to receive Axonova AI briefings &amp; prompt packs (double opt-in;{" "}
              <Link href="/privacy-policy" style={{ color: "#a9fa60", textDecoration: "underline" }}>
                Privacy Policy
              </Link>
              ).
            </span>
          </label>
        </form>
        {status && (
          <div
            className="mt-2 p-2 rounded-3"
            style={{
              fontSize: "12px",
              backgroundColor:
                status.type === "success"
                  ? "rgba(169, 250, 96, 0.16)"
                  : "rgba(255, 107, 107, 0.2)",
              color: status.type === "success" ? "#a9fa60" : "#ffd6d6",
              border: `1px solid ${
                status.type === "success" ? "rgba(169,250,96,0.4)" : "rgba(255,107,107,0.5)"
              }`,
            }}
          >
            {status.message}
            {status.confirmPreviewUrl && (
              <div className="mt-1">
                <Link
                  href={status.confirmPreviewUrl}
                  style={{ color: "#a9fa60", textDecoration: "underline", fontWeight: 700 }}
                >
                  Open confirmation step &rarr;
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const isCompact = variant === "compact";

  return (
    <div
      className="position-relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 86% 18%, rgba(169, 250, 96, 0.16) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(169, 250, 96, 0.08) 0%, transparent 42%), linear-gradient(135deg, #06211f 0%, #0b3937 58%, #104945 100%)",
        borderRadius: "24px",
        padding: isCompact ? "28px 30px" : "38px 40px",
        color: "#ffffff",
        border: "1px solid rgba(169, 250, 96, 0.28)",
        boxShadow: "0 24px 60px rgba(7, 36, 34, 0.22)",
      }}
    >
      {/* Subtle Geometric Ambient Accent */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-40px",
          bottom: "-40px",
          width: "190px",
          height: "190px",
          borderRadius: "36px",
          background:
            "linear-gradient(135deg, rgba(169, 250, 96, 0.14) 0%, rgba(169, 250, 96, 0.02) 100%)",
          transform: "rotate(24deg)",
          pointerEvents: "none",
        }}
      />

      <div className="row align-items-center g-4 position-relative z-1">
        <div className={isCompact ? "col-xl-5" : "col-lg-6"}>
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
            style={{
              backgroundColor: "rgba(169, 250, 96, 0.15)",
              border: "1px solid rgba(169, 250, 96, 0.32)",
              color: "#a9fa60",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.2px",
            }}
          >
            <Sparkles size={13} /> Free Starter HR Prompt Pack Included
          </div>
          <h3
            className="mb-2 fw-bold"
            style={{
              color: "#ffffff",
              fontSize: isCompact ? "23px" : "clamp(1.5rem, 2.3vw, 1.9rem)",
              lineHeight: 1.2,
            }}
          >
            {title}
          </h3>
          <p
            className="mb-3"
            style={{ color: "#d4ebe5", fontSize: "15.5px", lineHeight: 1.6, maxWidth: "480px" }}
          >
            {subtitle}
          </p>

          <div className="d-flex flex-wrap gap-2">
            {[
              "5-min monthly brief",
              "Vetted UK prompt templates",
              "Zero spam guarantee",
            ].map((perk) => (
              <span
                key={perk}
                className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.07)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "#e2f3ef",
                  fontSize: "11.5px",
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={12} style={{ color: "#a9fa60", flexShrink: 0 }} />
                {perk}
              </span>
            ))}
          </div>
        </div>

        <div className={isCompact ? "col-xl-7" : "col-lg-6"}>
          <div
            className="p-3 p-sm-4 rounded-4"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 16px 36px rgba(3, 18, 17, 0.24)",
            }}
          >
            {/* Starter Pack Preview Header Row */}
            <div
              className="d-flex align-items-center justify-content-between gap-2 pb-3 mb-3"
              style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.1)" }}
            >
              <div className="d-flex align-items-center gap-2">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                  style={{
                    width: "36px",
                    height: "36px",
                    backgroundColor: "rgba(169, 250, 96, 0.16)",
                    color: "#a9fa60",
                  }}
                >
                  <FileText size={17} />
                </span>
                <div>
                  <div className="fw-bold text-white" style={{ fontSize: "13px", lineHeight: 1.2 }}>
                    HR Prompt Starter Pack (PDF)
                  </div>
                  <div style={{ fontSize: "11px", color: "#b7d8d1" }}>
                    Unlocked upon email confirmation
                  </div>
                </div>
              </div>
              <span
                className="px-2 py-1 rounded-pill fw-bold flex-shrink-0"
                style={{
                  backgroundColor: "#a9fa60",
                  color: "#0b3937",
                  fontSize: "10.5px",
                }}
              >
                FREE PACK
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Capsule Input + Embedded CTA Button */}
              <div
                className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 bg-white p-2 mb-3"
                style={{
                  borderRadius: "14px",
                  boxShadow: "0 10px 26px rgba(4, 22, 20, 0.25)",
                }}
              >
                <div className="d-flex align-items-center gap-2 flex-grow-1 px-2" style={{ minWidth: 0 }}>
                  <Mail size={16} style={{ color: "#5c7a74", flexShrink: 0 }} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    aria-label="Enter your work email"
                    className="axonova-light-input border-0 bg-transparent w-100"
                    style={{
                      fontSize: "14px",
                      color: "#0b3937",
                      outline: "none",
                      padding: "6px 0",
                      minWidth: 0,
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn fw-bold text-nowrap d-inline-flex align-items-center justify-content-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #a9fa60 0%, #92ee3e 100%)",
                    color: "#0b3937",
                    borderRadius: "10px",
                    padding: isCompact ? "10px 16px" : "11px 20px",
                    fontSize: "14px",
                    boxShadow: "0 6px 16px rgba(138, 224, 62, 0.3)",
                  }}
                >
                  {submitting ? (
                    "Sending..."
                  ) : (
                    <>
                      {buttonLabel} <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </div>

              <label
                className="d-flex align-items-start gap-2 mb-0"
                style={{ fontSize: "12px", color: "#d4e8e3", cursor: "pointer", lineHeight: 1.45 }}
              >
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{ marginTop: "3px", accentColor: "#a9fa60", flexShrink: 0 }}
                />
                <span>
                  I agree to receive email updates &amp; the free prompt pack (UK GDPR
                  compliant; 1-click unsubscribe).{" "}
                  <Link
                    href="/privacy-policy"
                    style={{ color: "#a9fa60", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <div
                className="d-flex align-items-center gap-1 mt-2"
                style={{ fontSize: "11px", color: "#9fc4bc" }}
              >
                <ShieldCheck size={12} style={{ color: "#a9fa60" }} />
                Double opt-in verified &bull; Never shared with third parties
              </div>
            </form>

            {status && (
              <div
                className="mt-3 p-3 rounded-3 d-flex align-items-start gap-2"
                style={{
                  backgroundColor:
                    status.type === "success"
                      ? "rgba(169, 250, 96, 0.14)"
                      : "rgba(255, 107, 107, 0.18)",
                  color: status.type === "success" ? "#a9fa60" : "#ffdada",
                  fontSize: "13px",
                  border: `1px solid ${
                    status.type === "success" ? "rgba(169,250,96,0.35)" : "rgba(255,107,107,0.4)"
                  }`,
                }}
              >
                <MailCheck size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <div>{status.message}</div>
                  {status.confirmPreviewUrl && (
                    <Link
                      href={status.confirmPreviewUrl}
                      style={{ color: "#a9fa60", textDecoration: "underline", fontWeight: 700 }}
                    >
                      Complete confirmation now &rarr;
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
