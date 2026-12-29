"use client";
import React from "react";
import { clearAnalyticsCookies } from "@/lib/analytics";
import { toast } from "react-toastify";

export default function CookiePolicyControls() {
  const openSettings = () => {
    window.dispatchEvent(new CustomEvent("axonova:open-cookie-settings"));
  };

  const rejectAndClear = () => {
    try {
      window.localStorage.setItem(
        "axonova_cookie_consent_v1",
        JSON.stringify({
          version: 1,
          essential: true,
          analytics: false,
          regionScope: "UK_EU_GDPR_PECR",
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
    }
    clearAnalyticsCookies();
    toast.success("Non-essential cookies rejected and analytics cookies cleared.");
  };

  return (
    <div className="d-flex flex-wrap gap-2">
      <button
        type="button"
        onClick={openSettings}
        className="btn fw-bold rounded-pill px-4 py-2"
        style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
      >
        Update Cookie Preferences
      </button>
      <button
        type="button"
        onClick={rejectAndClear}
        className="btn fw-semibold rounded-pill px-4 py-2"
        style={{
          backgroundColor: "#ffffff",
          color: "#0b3937",
          border: "1px solid #0b3937",
        }}
      >
        Reject &amp; Clear Analytics Cookies
      </button>
    </div>
  );
}
