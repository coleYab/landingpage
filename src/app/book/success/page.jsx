"use client";
import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import { CheckCircle2, AlertCircle } from "lucide-react";

function BookSuccessInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setError("We couldn't find a booking reference in this link. Please check your confirmation email.");
      setLoading(false);
      return;
    }
    fetch(`/api/book/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) setError(data.error || "Unable to verify booking.");
        else setBooking(data.booking);
      })
      .catch(() => setError("Network error verifying booking."))
      .finally(() => setLoading(false));
  }, [sessionId]);

  return (
    <div className="container py-5" style={{ paddingTop: "130px" }}>
      <div className="mx-auto bg-white rounded-4 shadow-sm p-4 p-md-5 border text-center" style={{ maxWidth: "640px", marginTop: "70px" }}>
        {loading ? (
          <div className="py-4">Confirming your appointment &amp; payment...</div>
        ) : error ? (
          <>
            <AlertCircle size={42} className="text-danger mb-3" />
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>Booking Verification Failed</h1>
            <p className="text-muted mb-4">{error}</p>
            <Link href="/book" className="btn rounded-pill px-4 fw-bold" style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}>
              Return to Booking Page
            </Link>
          </>
        ) : (
          <>
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{ width: "60px", height: "60px", backgroundColor: "#a9fa60", color: "#0b3937" }}>
              <CheckCircle2 size={32} />
            </div>
            <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
              Appointment Confirmed!
            </h1>
            <p className="text-muted mb-4">
              Reference <strong>{booking.bookingRef}</strong> &bull; &pound;{(booking.pricePence / 100).toFixed(2)} GBP Paid
            </p>
            <div className="p-4 rounded-3 text-start mb-4" style={{ backgroundColor: "#f4f8f6" }}>
              <div className="mb-2"><strong>Session:</strong> {booking.sessionTitle}</div>
              <div className="mb-2"><strong>Date &amp; Time:</strong> {booking.scheduledDate} at {booking.scheduledTimeLondon} ({booking.timezone})</div>
              <div><strong>Calendar Invite Sent To:</strong> {booking.email}</div>
            </div>
            <Link href="/academy" className="btn rounded-pill px-4 fw-bold" style={{ backgroundColor: "#0b3937", color: "#ffffff" }}>
              Explore Axonova AI Academy &rarr;
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function BookSuccessPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ backgroundColor: "#f7faf9", minHeight: "82vh" }}>
        <Suspense fallback={<div className="p-5 text-center">Loading booking confirmation...</div>}>
          <BookSuccessInner />
        </Suspense>
      </main>
      <FooterThree />
    </>
  );
}
