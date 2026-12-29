"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import { CheckCircle2, Download, MailCheck, AlertCircle } from "lucide-react";

function ConfirmInner() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [confirming, setConfirming] = useState(false);
  const [confirmedData, setConfirmedData] = useState(null);
  const [error, setError] = useState(null);

  const handleConfirm = async () => {
    if (!token) {
      setError("No confirmation token was supplied in this URL.");
      return;
    }
    setConfirming(true);
    setError(null);
    try {
      const res = await fetch("/api/newsletter/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Unable to verify confirmation token.");
      } else {
        setConfirmedData(data);
      }
    } catch {
      setError("Network error while confirming subscription.");
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="container py-5" style={{ paddingTop: "130px" }}>
      <div
        className="mx-auto bg-white rounded-4 shadow-sm p-4 p-md-5 border text-center"
        style={{ maxWidth: "600px", marginTop: "70px" }}
      >
        {confirmedData ? (
          <>
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
              style={{
                width: "62px",
                height: "62px",
                backgroundColor: "#a9fa60",
                color: "#0b3937",
              }}
            >
              <CheckCircle2 size={32} />
            </div>
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
              Subscription Confirmed!
            </h1>
            <p className="text-muted mb-4">
              Thank you for confirming <strong>{confirmedData.email}</strong>. Your Free
              Starter HR &amp; Leadership AI Prompt Pack is ready to download below.
            </p>
            <div className="d-flex flex-column gap-3 mb-3">
              <a
                href={confirmedData.leadMagnetUrl}
                className="btn btn-lg fw-bold rounded-pill d-inline-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
              >
                <Download size={18} /> Download Starter HR Prompt Pack (PDF)
              </a>
              <Link href="/shop" className="small fw-semibold text-decoration-none" style={{ color: "#0b3937" }}>
                Browse Full 250+ Prompt Libraries in Digital Shop &rarr;
              </Link>
            </div>
          </>
        ) : !token ? (
          <>
            <AlertCircle size={46} className="text-danger mb-3" />
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
              Confirmation Link Incomplete
            </h1>
            <p className="text-muted mb-4">
              We couldn&rsquo;t verify this subscription link. Please use the link sent
              to your email inbox or subscribe again on our Resources page.
            </p>
            <Link
              href="/resources"
              className="btn btn-lg fw-bold rounded-pill px-4"
              style={{ backgroundColor: "#0b3937", color: "#a9fa60" }}
            >
              Go to Resources &rarr;
            </Link>
          </>
        ) : (
          <>
            <MailCheck size={46} style={{ color: "#0b3937" }} className="mb-3" />
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
              Confirm Your Email Subscription
            </h1>
            <p className="text-muted mb-4">
              Click below to confirm your email address and unlock your free Starter HR
              Prompt Pack.
            </p>
            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 text-start mb-4">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handleConfirm}
              disabled={confirming}
              className="btn btn-lg fw-bold rounded-pill px-5"
              style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
            >
              {confirming ? "Confirming..." : "Confirm Subscription & Unlock PDF"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function NewsletterConfirmPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ backgroundColor: "#f7faf9", minHeight: "82vh" }}>
        <Suspense fallback={<div className="p-5 text-center">Loading...</div>}>
          <ConfirmInner />
        </Suspense>
      </main>
      <FooterThree />
    </>
  );
}
