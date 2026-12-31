"use client";
import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import { CheckCircle2, AlertCircle } from "lucide-react";

function UnsubscribeInner() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState("idle"); // idle | done | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Missing unsubscribe token.");
      return;
    }
    fetch("/api/newsletter/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) {
          setStatus("error");
          setMessage(data.error || "Unable to unsubscribe.");
        } else {
          setStatus("done");
          setMessage(`${data.email} has been unsubscribed from Axonova briefings.`);
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Network error while unsubscribing.");
      });
  }, [token]);

  return (
    <div className="container py-5" style={{ paddingTop: "130px" }}>
      <div
        className="mx-auto bg-white rounded-4 shadow-sm p-4 p-md-5 border text-center"
        style={{ maxWidth: "560px", marginTop: "70px" }}
      >
        {status === "idle" ? (
          <p className="mb-0">Updating your email preferences...</p>
        ) : status === "error" ? (
          <>
            <AlertCircle size={40} className="text-danger mb-3" />
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>Unsubscribe Issue</h1>
            <p className="text-muted mb-4">{message}</p>
          </>
        ) : (
          <>
            <CheckCircle2 size={42} style={{ color: "#3f7a18" }} className="mb-3" />
            <h1 className="h4 fw-bold mb-2" style={{ color: "#0b3937" }}>
              You Have Been Unsubscribed
            </h1>
            <p className="text-muted mb-4">{message}</p>
          </>
        )}
        <Link href="/" className="btn rounded-pill px-4 fw-bold" style={{ backgroundColor: "#0b3937", color: "#a9fa60" }}>
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}

export default function NewsletterUnsubscribePage() {
  return (
    <>
      <HeaderThree />
      <main style={{ backgroundColor: "#f7faf9", minHeight: "82vh" }}>
        <Suspense fallback={<div className="p-5 text-center">Loading...</div>}>
          <UnsubscribeInner />
        </Suspense>
      </main>
      <FooterThree />
    </>
  );
}
