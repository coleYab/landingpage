"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Cal, { getCalApi } from "@calcom/embed-react";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import {
  BOOKING_SESSIONS,
  LONDON_TIME_SLOTS,
  getBookingSessionById,
} from "@/data/booking-data";
import { trackBookingConfirmed } from "@/lib/analytics";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Lock,
  Video,
  ArrowRight,
} from "lucide-react";
import { toast } from "react-toastify";

function getUpcomingWeekdays(baseDate, count = 21) {
  const days = [];
  const d = new Date(baseDate);
  d.setHours(12, 0, 0, 0);
  // Move to tomorrow
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      days.push(new Date(d));
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export default function BookClient({ initialBookedSlots = {} }) {
  const searchParams = useSearchParams();
  const initialSession = searchParams.get("session") || "strategy";
  const initialName = searchParams.get("name") || "";
  const initialEmail = searchParams.get("email") || "";
  const initialScore = searchParams.get("score") || "";
  const initialTopic = searchParams.get("topic") || "";

  const [selectedSessionId, setSelectedSessionId] = useState(
    BOOKING_SESSIONS.some((s) => s.id === initialSession)
      ? initialSession
      : "strategy"
  );
  const availableDays = useMemo(() => getUpcomingWeekdays(new Date(), 18), []);
  const [pageOffset, setPageOffset] = useState(0);
  const [selectedDateIso, setSelectedDateIso] = useState(() =>
    availableDays[0].toISOString().slice(0, 10)
  );
  const [bookedSlots, setBookedSlots] = useState(initialBookedSlots);
  const [selectedTime, setSelectedTime] = useState(() => {
    const firstDate = availableDays[0].toISOString().slice(0, 10);
    const locked = initialBookedSlots[firstDate] || [];
    if (!locked.includes("11:00")) return "11:00";
    return LONDON_TIME_SLOTS.find((s) => !locked.includes(s)) || "";
  });
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [organisationTopic, setOrganisationTopic] = useState(
    initialScore
      ? `AI Readiness Debrief (Score: ${initialScore}/100)`
      : initialTopic
  );
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const selectedSession = getBookingSessionById(selectedSessionId);
  const hasCalComEmbed = Boolean(selectedSession.calComPath);
  const [useCalEmbed, setUseCalEmbed] = useState(hasCalComEmbed);

  const refreshAvailability = useCallback(async () => {
    try {
      const res = await fetch("/api/book", { cache: "no-store" });
      const data = await res.json();
      if (data?.success && data.bookedSlots) {
        setBookedSlots(data.bookedSlots);
      }
    } catch {
      // Keep last known availability map
    }
  }, []);

  useEffect(() => {
    refreshAvailability();
  }, [refreshAvailability]);

  const lockedTimesForSelectedDate = useMemo(
    () => bookedSlots[selectedDateIso] || [],
    [bookedSlots, selectedDateIso]
  );

  // If the currently selected time becomes locked (or switching to a day where it's booked), move to the next open slot
  useEffect(() => {
    if (!selectedTime || lockedTimesForSelectedDate.includes(selectedTime)) {
      const nextOpen =
        LONDON_TIME_SLOTS.find((s) => !lockedTimesForSelectedDate.includes(s)) ||
        "";
      if (nextOpen !== selectedTime) {
        setSelectedTime(nextOpen);
      }
    }
  }, [lockedTimesForSelectedDate, selectedTime]);

  useEffect(() => {
    setUseCalEmbed(Boolean(selectedSession.calComPath));
  }, [selectedSession]);

  useEffect(() => {
    if (!useCalEmbed) return;
    (async function initCal() {
      const cal = await getCalApi({
        namespace: process.env.NEXT_PUBLIC_CALCOM_NAMESPACE || "axonova",
      });
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#0b3937" } },
        hideEventTypeDetails: false,
      });
    })();
  }, [useCalEmbed]);

  const visibleDays = availableDays.slice(pageOffset, pageOffset + 6);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTime || lockedTimesForSelectedDate.includes(selectedTime)) {
      toast.error("Please select an available time slot.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      toast.error("Please enter your full name and work email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionType: selectedSession.id,
          scheduledDate: selectedDateIso,
          scheduledTimeLondon: selectedTime,
          name: name.trim(),
          email: email.trim(),
          focusTopic: organisationTopic.trim(),
          assessmentScore: initialScore ? Number(initialScore) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        if (res.status === 409) {
          await refreshAvailability();
        }
        toast.error(data.error || "Unable to confirm appointment.");
        setSubmitting(false);
        return;
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      // Immediately lock the booked slot locally & refresh from server
      setBookedSlots((prev) => {
        const current = prev[selectedDateIso] || [];
        if (current.includes(selectedTime)) return prev;
        return { ...prev, [selectedDateIso]: [...current, selectedTime] };
      });
      await refreshAvailability();

      trackBookingConfirmed({
        sessionId: selectedSession.id,
        sessionTitle: selectedSession.title,
        priceGbp: selectedSession.priceGbp,
      });
      setConfirmedBooking(data.booking);
      toast.success("Your Discovery Call is confirmed!");
    } catch {
      toast.error("Network error while booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "76px", backgroundColor: "#f7faf9", minHeight: "100vh" }}>
        <div className="container py-3 py-lg-4">
          {/* Split Booking Card matching 05-book-appointment-page.jpg */}
          <div
            className="mx-auto rounded-4 overflow-hidden shadow-lg bg-white"
            style={{ maxWidth: "1060px", border: "1px solid #d9e4e1" }}
          >
            <div className="row g-0">
              {/* Left Dark Teal Column */}
              <div
                className="col-lg-5 py-4 px-4 px-md-5 d-flex flex-column justify-content-between"
                style={{ backgroundColor: "#0b3937", color: "#ffffff" }}
              >
                <div>
                  <span
                    className="badge rounded-pill px-3 py-2 mb-3"
                    style={{ backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }}
                  >
                    CONSULTATION &amp; COACHING
                  </span>

                  <h1 className="h2 fw-bold text-white mb-4">
                    Book Your AI Strategy or Coaching Session
                  </h1>

                  <div className="d-flex flex-column gap-3 mb-4">
                    {BOOKING_SESSIONS.map((session) => {
                      const active = session.id === selectedSessionId;
                      return (
                        <button
                          key={session.id}
                          type="button"
                          onClick={() => {
                            setSelectedSessionId(session.id);
                            setConfirmedBooking(null);
                          }}
                          className="text-start p-3 rounded-3 position-relative"
                          style={{
                            backgroundColor: active
                              ? "rgba(255,255,255,0.08)"
                              : "rgba(255,255,255,0.03)",
                            border: active
                              ? "1.5px solid #a9fa60"
                              : "1px solid rgba(255,255,255,0.16)",
                            color: "#ffffff",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex justify-content-between align-items-start gap-2">
                            <div>
                              <div className="fw-bold mb-1" style={{ fontSize: "15.5px" }}>
                                {session.title}
                              </div>
                              <div style={{ fontSize: "12.5px", color: "#cfe5df" }}>
                                {session.subtitle}
                              </div>
                            </div>
                            <CheckCircle2
                              size={18}
                              style={{
                                color: active ? "#a9fa60" : "rgba(255,255,255,0.28)",
                                flexShrink: 0,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="d-flex flex-column gap-2 pt-3 border-top" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                  <div className="d-flex align-items-center gap-2 small" style={{ color: "#d5ece6" }}>
                    <CheckCircle2 size={15} style={{ color: "#a9fa60" }} /> Tailored to your sector &amp; team size
                  </div>
                  <div className="d-flex align-items-center gap-2 small" style={{ color: "#d5ece6" }}>
                    <Video size={15} style={{ color: "#a9fa60" }} /> Instant calendar invite &amp; Zoom link
                  </div>
                  <div className="d-flex align-items-center gap-2 small" style={{ color: "#d5ece6" }}>
                    <Globe size={15} style={{ color: "#a9fa60" }} /> Timezone: Europe/London (GMT/BST)
                  </div>
                </div>
              </div>

              {/* Right Interactive Calendar / Cal.com Embed Column */}
              <div className="col-lg-7 py-4 px-4 px-md-5 bg-white">
                {confirmedBooking ? (
                  <div className="py-4 text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{
                        width: "60px",
                        height: "60px",
                        backgroundColor: "#a9fa60",
                        color: "#0b3937",
                      }}
                    >
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
                      Discovery Call Confirmed!
                    </h3>
                    <p className="text-muted mb-4">
                      Booking Reference <strong>{confirmedBooking.bookingRef}</strong>
                    </p>
                    <div
                      className="p-4 rounded-3 text-start mb-4"
                      style={{ backgroundColor: "#f4f8f6", border: "1px solid #d5e2de" }}
                    >
                      <div className="mb-2">
                        <strong>Session:</strong> {confirmedBooking.sessionTitle}
                      </div>
                      <div className="mb-2">
                        <strong>When:</strong> {confirmedBooking.scheduledDate} at{" "}
                        {confirmedBooking.scheduledTimeLondon} ({confirmedBooking.timezone})
                      </div>
                      <div>
                        <strong>Confirmation sent to:</strong> {confirmedBooking.email}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedBooking(null);
                        refreshAvailability();
                      }}
                      className="btn btn-outline-secondary rounded-pill px-4"
                    >
                      Book Another Session
                    </button>
                  </div>
                ) : hasCalComEmbed && useCalEmbed ? (
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold mb-0" style={{ color: "#0b3937" }}>
                        {selectedSession.title}
                      </h5>
                      <button
                        type="button"
                        onClick={() => setUseCalEmbed(false)}
                        className="btn btn-sm btn-outline-secondary rounded-pill"
                      >
                        Switch to Direct Form
                      </button>
                    </div>
                    <Cal
                      namespace={process.env.NEXT_PUBLIC_CALCOM_NAMESPACE || "axonova"}
                      calLink={selectedSession.calComPath}
                      style={{ width: "100%", height: "100%", minHeight: "480px" }}
                      config={{ layout: "month_view" }}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <div className="fw-bold h5 mb-0" style={{ color: "#0b3937" }}>
                          Select Date &amp; Time
                        </div>
                        <div className="small text-muted">
                          {selectedSession.title} ({selectedSession.durationMinutes} mins &bull;{" "}
                          {selectedSession.priceGbp > 0 ? `£${selectedSession.priceGbp} GBP` : "Free"})
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <button
                          type="button"
                          disabled={pageOffset === 0}
                          onClick={() => setPageOffset(Math.max(0, pageOffset - 6))}
                          aria-label="Previous dates"
                          className="btn btn-sm btn-light border"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          disabled={pageOffset + 6 >= availableDays.length}
                          onClick={() => setPageOffset(pageOffset + 6)}
                          aria-label="Next dates"
                          className="btn btn-sm btn-light border"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Weekday Picker */}
                    <div className="row g-2 mb-4">
                      {visibleDays.map((d) => {
                        const iso = d.toISOString().slice(0, 10);
                        const active = selectedDateIso === iso;
                        const dayLockedCount = (bookedSlots[iso] || []).length;
                        const dayFull = dayLockedCount >= LONDON_TIME_SLOTS.length;
                        return (
                          <div key={iso} className="col-4 col-sm-2">
                            <button
                              type="button"
                              onClick={() => setSelectedDateIso(iso)}
                              className="btn w-100 py-2 px-1 text-center position-relative"
                              style={
                                active
                                  ? {
                                      backgroundColor: "#0b3937",
                                      color: "#ffffff",
                                      borderRadius: "10px",
                                    }
                                  : {
                                      backgroundColor: dayFull ? "#f1f4f3" : "#f6faf8",
                                      color: dayFull ? "#79908b" : "#0b3937",
                                      border: "1px solid #d5e2de",
                                      borderRadius: "10px",
                                    }
                              }
                            >
                              <div style={{ fontSize: "11px", opacity: 0.8 }}>
                                {d.toLocaleDateString("en-GB", { weekday: "short" })}
                              </div>
                              <div className="fw-bold" style={{ fontSize: "15px" }}>
                                {d.getDate()}
                              </div>
                              <div style={{ fontSize: "10px", opacity: 0.75 }}>
                                {dayFull
                                  ? "Full"
                                  : d.toLocaleDateString("en-GB", { month: "short" })}
                              </div>
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Time Slots (Europe/London) */}
                    <div className="mb-4">
                      <label className="form-label fw-bold small mb-2" style={{ color: "#0b3937" }}>
                        <Clock size={14} className="me-1" /> Select Time (GMT / BST &mdash; Europe/London)
                      </label>
                      <div className="d-flex flex-wrap gap-2">
                        {LONDON_TIME_SLOTS.map((slot) => {
                          const isLocked = lockedTimesForSelectedDate.includes(slot);
                          const active = !isLocked && selectedTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isLocked}
                              aria-disabled={isLocked}
                              title={isLocked ? `${slot} is already booked` : `Select ${slot}`}
                              onClick={() => {
                                if (!isLocked) setSelectedTime(slot);
                              }}
                              className="btn btn-sm rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1"
                              style={
                                isLocked
                                  ? {
                                      backgroundColor: "#f1f4f3",
                                      color: "#829893",
                                      border: "1px dashed #cfdcd8",
                                      cursor: "not-allowed",
                                      opacity: 0.85,
                                    }
                                  : active
                                  ? {
                                      backgroundColor: "#0b3937",
                                      color: "#a9fa60",
                                      border: "1.5px solid #0b3937",
                                    }
                                  : {
                                      backgroundColor: "#ffffff",
                                      color: "#0b3937",
                                      border: "1px solid #cfdcd8",
                                    }
                              }
                            >
                              {isLocked && <Lock size={12} />}
                              <span
                                style={
                                  isLocked ? { textDecoration: "line-through" } : undefined
                                }
                              >
                                {slot}
                              </span>
                              {isLocked && (
                                <span style={{ fontSize: "10.5px", fontWeight: 700 }}>
                                  Booked
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {lockedTimesForSelectedDate.length >= LONDON_TIME_SLOTS.length && (
                        <div className="small text-danger mt-2 fw-semibold">
                          All time slots are booked on {selectedDateIso}. Please select another date.
                        </div>
                      )}
                    </div>

                    {/* Intake Fields */}
                    <div className="row g-3 mb-4">
                      <div className="col-sm-6">
                        <label className="form-label small fw-semibold mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="form-control"
                        />
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label small fw-semibold mb-1">Work Email</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@company.co.uk"
                          className="form-control"
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold mb-1">
                          Organisation &amp; Focus Topic
                        </label>
                        <input
                          type="text"
                          value={organisationTopic}
                          onChange={(e) => setOrganisationTopic(e.target.value)}
                          placeholder="e.g., UK FinTech, AI governance & HR team training"
                          className="form-control"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || !selectedTime}
                      className="btn w-100 fw-bold py-3 d-inline-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: "#a9fa60",
                        color: "#0b3937",
                        borderRadius: "10px",
                        fontSize: "15.5px",
                      }}
                    >
                      {submitting
                        ? "Processing..."
                        : selectedSession.priceGbp > 0
                        ? `Confirm Appointment & Pay £${selectedSession.priceGbp} Securely`
                        : "Confirm Free Discovery Call"}
                      <ArrowRight size={17} />
                    </button>

                    <div className="d-flex justify-content-between align-items-center mt-3 small text-muted">
                      <span>
                        <Calendar size={13} className="me-1" /> Instant Zoom link &amp; calendar invite
                      </span>
                      <Link href="/new-service" className="text-decoration-underline" style={{ color: "#0b3937" }}>
                        Custom multi-module RFP form &rarr;
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
