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

function toIsoDateLocal(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// England & Wales bank holidays (2027) so non-working days cannot be booked
const UK_BANK_HOLIDAYS = new Set([
  "2027-01-01", // New Year's Day
  "2027-03-26", // Good Friday
  "2027-03-29", // Easter Monday
  "2027-05-03", // Early May bank holiday
  "2027-05-31", // Spring bank holiday
  "2027-08-30", // Summer bank holiday
  "2027-12-27", // Christmas Day (substitute)
  "2027-12-28", // Boxing Day (substitute)
]);

function isNonWorkingDay(d) {
  const dow = d.getDay();
  return dow === 0 || dow === 6 || UK_BANK_HOLIDAYS.has(toIsoDateLocal(d));
}

function getFirstBookableDate() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 1); // Start from tomorrow
  while (isNonWorkingDay(d)) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

const WEEKDAY_HEADERS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function buildMonthGrid(year, month, minBookableIso) {
  const firstDay = new Date(year, month, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Monday-first leading offset (0 = Mon ... 6 = Sun)
  const leadingBlanks = (firstDay.getDay() + 6) % 7;
  const cells = [];

  for (let i = 0; i < leadingBlanks; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, month, day, 12, 0, 0, 0);
    const iso = toIsoDateLocal(dateObj);
    const dow = dateObj.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const isBankHoliday = UK_BANK_HOLIDAYS.has(iso);
    const isBeforeMin = iso < minBookableIso;
    cells.push({
      day,
      iso,
      isWeekend,
      isBankHoliday,
      isBeforeMin,
    });
  }

  return cells;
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
  const firstBookableDate = useMemo(() => getFirstBookableDate(), []);
  const minBookableIso = useMemo(
    () => toIsoDateLocal(firstBookableDate),
    [firstBookableDate]
  );
  const [viewMonth, setViewMonth] = useState(() => ({
    year: firstBookableDate.getFullYear(),
    month: firstBookableDate.getMonth(),
  }));
  const [selectedDateIso, setSelectedDateIso] = useState(minBookableIso);
  const [bookedSlots, setBookedSlots] = useState(initialBookedSlots);
  const [selectedTime, setSelectedTime] = useState(() => {
    const locked = initialBookedSlots[minBookableIso] || [];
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

  const calendarCells = useMemo(
    () => buildMonthGrid(viewMonth.year, viewMonth.month, minBookableIso),
    [viewMonth.year, viewMonth.month, minBookableIso]
  );

  const viewMonthLabel = useMemo(
    () =>
      new Date(viewMonth.year, viewMonth.month, 1, 12).toLocaleDateString(
        "en-GB",
        { month: "long", year: "numeric" }
      ),
    [viewMonth.year, viewMonth.month]
  );

  const minMonthIndex =
    firstBookableDate.getFullYear() * 12 + firstBookableDate.getMonth();
  const currentMonthIndex = viewMonth.year * 12 + viewMonth.month;
  const maxMonthIndex = minMonthIndex + 6;
  const canGoPrevMonth = currentMonthIndex > minMonthIndex;
  const canGoNextMonth = currentMonthIndex < maxMonthIndex;

  const shiftMonth = (delta) => {
    const nextIdx = currentMonthIndex + delta;
    if (nextIdx < minMonthIndex || nextIdx > maxMonthIndex) return;
    setViewMonth({
      year: Math.floor(nextIdx / 12),
      month: nextIdx % 12,
    });
  };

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
      <main style={{ paddingTop: "72px", backgroundColor: "#f7faf9", minHeight: "100vh" }}>
        <div className="container py-2 py-lg-3">
          {/* Split Booking Card */}
          <div
            className="mx-auto rounded-4 overflow-hidden shadow-lg bg-white"
            style={{ maxWidth: "960px", border: "1px solid #d9e4e1" }}
          >
            <div className="row g-0">
              {/* Left Dark Teal Column */}
              <div
                className="col-lg-5 p-3 p-md-4 d-flex flex-column justify-content-between"
                style={{ backgroundColor: "#0b3937", color: "#ffffff" }}
              >
                <div>
                  <span
                    className="badge rounded-pill px-3 py-1 mb-2"
                    style={{
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                      fontWeight: 700,
                      fontSize: "11px",
                    }}
                  >
                    CONSULTATION &amp; COACHING
                  </span>

                  <h1
                    className="fw-bold text-white mb-3"
                    style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.65rem)", lineHeight: 1.2 }}
                  >
                    Book Your AI Strategy or Coaching Session
                  </h1>

                  <div className="d-flex flex-column gap-2 mb-3">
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
                          className="text-start py-2 px-3 rounded-3 position-relative"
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
                              <div className="fw-bold" style={{ fontSize: "14.5px", lineHeight: 1.3 }}>
                                {session.title}
                              </div>
                              <div style={{ fontSize: "12px", color: "#cfe5df" }}>
                                {session.subtitle}
                              </div>
                            </div>
                            <CheckCircle2
                              size={16}
                              style={{
                                color: active ? "#a9fa60" : "rgba(255,255,255,0.28)",
                                flexShrink: 0,
                                marginTop: "2px",
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Session Details Panel */}
                  <div
                    className="rounded-3 p-3 mb-3"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                      <span
                        className="text-uppercase fw-bold"
                        style={{
                          fontSize: "11px",
                          letterSpacing: "0.06em",
                          color: "#a9fa60",
                        }}
                      >
                        What We Cover
                      </span>
                      <span
                        className="badge rounded-pill px-2 py-1"
                        style={{
                          backgroundColor: "rgba(169,250,96,0.14)",
                          color: "#d9f6c2",
                          fontSize: "11px",
                          fontWeight: 600,
                        }}
                      >
                        {selectedSession.badge}
                      </span>
                    </div>
                    <p
                      className="mb-2"
                      style={{ fontSize: "13px", lineHeight: 1.55, color: "#e3f2ee" }}
                    >
                      {selectedSession.description}
                    </p>
                    <div className="d-flex flex-column gap-1" style={{ fontSize: "12px", color: "#cfe5df" }}>
                      <div className="d-flex align-items-center gap-2">
                        <CheckCircle2 size={13} style={{ color: "#a9fa60", flexShrink: 0 }} />
                        <span>Live Q&amp;A around your team&apos;s workflows &amp; goals</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <CheckCircle2 size={13} style={{ color: "#a9fa60", flexShrink: 0 }} />
                        <span>Clear next steps &amp; practical recommendations</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="d-flex flex-column gap-1 pt-2 border-top"
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                >
                  <div className="d-flex align-items-center gap-2" style={{ color: "#d5ece6", fontSize: "12.5px" }}>
                    <CheckCircle2 size={14} style={{ color: "#a9fa60" }} /> Tailored to your sector &amp; team size
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ color: "#d5ece6", fontSize: "12.5px" }}>
                    <Video size={14} style={{ color: "#a9fa60" }} /> Instant calendar invite &amp; Zoom link
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ color: "#d5ece6", fontSize: "12.5px" }}>
                    <Globe size={14} style={{ color: "#a9fa60" }} /> Timezone: Europe/London (GMT/BST)
                  </div>
                </div>
              </div>

              {/* Right Interactive Calendar / Cal.com Embed Column */}
              <div className="col-lg-7 p-3 p-md-4 bg-white">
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
                    <div className="mb-2">
                      <div className="fw-bold mb-0" style={{ color: "#0b3937", fontSize: "1.1rem" }}>
                        Select Date &amp; Time
                      </div>
                      <div className="small text-muted" style={{ fontSize: "12.5px" }}>
                        {selectedSession.title} ({selectedSession.durationMinutes} mins &bull;{" "}
                        {selectedSession.priceGbp > 0 ? `£${selectedSession.priceGbp} GBP` : "Free"})
                      </div>
                    </div>

                    {/* Minimalist Monthly Calendar Grid */}
                    <div
                      className="rounded-3 px-3 py-2 mb-3"
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #e3ece9",
                      }}
                    >
                      <div className="d-flex align-items-center justify-content-between mb-2 px-1">
                        <div
                          className="fw-bold"
                          style={{
                            color: "#0b2537",
                            fontSize: "15.5px",
                            letterSpacing: "-0.01em",
                          }}
                        >
                          {viewMonthLabel}
                        </div>
                        <div className="d-flex align-items-center gap-1">
                          <button
                            type="button"
                            disabled={!canGoPrevMonth}
                            onClick={() => shiftMonth(-1)}
                            aria-label="Previous month"
                            className="btn btn-sm border-0 d-inline-flex align-items-center justify-content-center rounded-circle"
                            style={{
                              width: "28px",
                              height: "28px",
                              color: canGoPrevMonth ? "#35514b" : "#c7d3d0",
                              backgroundColor: "transparent",
                            }}
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            disabled={!canGoNextMonth}
                            onClick={() => shiftMonth(1)}
                            aria-label="Next month"
                            className="btn btn-sm border-0 d-inline-flex align-items-center justify-content-center rounded-circle"
                            style={{
                              width: "28px",
                              height: "28px",
                              color: canGoNextMonth ? "#35514b" : "#c7d3d0",
                              backgroundColor: "transparent",
                            }}
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                          gap: "2px 0",
                          textAlign: "center",
                        }}
                      >
                        {WEEKDAY_HEADERS.map((label) => (
                          <div
                            key={label}
                            style={{
                              fontSize: "10.5px",
                              fontWeight: 600,
                              letterSpacing: "0.06em",
                              color: "#5f706c",
                              paddingBottom: "4px",
                            }}
                          >
                            {label}
                          </div>
                        ))}

                        {calendarCells.map((cell, idx) => {
                          if (!cell) {
                            return <div key={`blank-${idx}`} />;
                          }

                          const lockedCount = (bookedSlots[cell.iso] || []).length;
                          const isDayFull = lockedCount >= LONDON_TIME_SLOTS.length;
                          const isDisabled =
                            cell.isWeekend || cell.isBankHoliday || cell.isBeforeMin || isDayFull;
                          const active = selectedDateIso === cell.iso && !isDisabled;

                          let textColor = "#13292b";
                          if (active) {
                            textColor = "#ffffff";
                          } else if (cell.isWeekend || cell.isBankHoliday || isDayFull) {
                            textColor = "#a3b1ae";
                          } else if (cell.isBeforeMin) {
                            textColor = "#89a896";
                          }

                          return (
                            <div
                              key={cell.iso}
                              className="d-flex align-items-center justify-content-center"
                            >
                              <button
                                type="button"
                                disabled={isDisabled}
                                aria-label={cell.isBankHoliday ? `${cell.iso} (UK Bank Holiday)` : cell.iso}
                                aria-pressed={active}
                                title={
                                  cell.isBankHoliday
                                    ? "UK Bank Holiday"
                                    : isDayFull
                                    ? "All slots booked"
                                    : cell.isWeekend
                                    ? "Weekend unavailable"
                                    : cell.isBeforeMin
                                    ? "Unavailable date"
                                    : cell.iso
                                }
                                onClick={() => setSelectedDateIso(cell.iso)}
                                className="book-cal-day d-inline-flex flex-column align-items-center justify-content-center border-0 position-relative"
                                style={{
                                  borderRadius: "50%",
                                  fontSize: "13px",
                                  fontWeight: active ? 700 : 500,
                                  ...(active ? { backgroundColor: "#0b3937" } : {}),
                                  color: textColor,
                                  cursor: isDisabled ? "default" : "pointer",
                                  textDecoration: isDayFull ? "line-through" : "none",
                                  transition: "background-color 0.15s ease",
                                }}
                              >
                                <span>{cell.day}</span>
                                {!active && !isDisabled && lockedCount > 0 && (
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: "3.5px",
                                      height: "3.5px",
                                      borderRadius: "50%",
                                      backgroundColor: "#63a329",
                                      position: "absolute",
                                      bottom: "4px",
                                    }}
                                  />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                      <div
                        className="mt-2 px-1"
                        style={{ fontSize: "11px", color: "#58706b" }}
                      >
                        Weekends &amp; UK bank holidays are unavailable.
                      </div>
                    </div>

                    {/* Time Slots (Europe/London) */}
                    <div className="mb-3">
                      <label
                        className="form-label fw-bold mb-2 d-block"
                        style={{ color: "#0b3937", fontSize: "12.5px" }}
                      >
                        <Clock size={13} className="me-1" /> Select Time &mdash;{" "}
                        {new Date(`${selectedDateIso}T12:00:00`).toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                        })}{" "}
                        <span className="d-none d-sm-inline">(GMT / BST &mdash; Europe/London)</span>
                        <span className="d-inline d-sm-none">(London)</span>
                      </label>
                      <div className="book-time-grid">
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
                              className="book-time-slot btn btn-sm rounded-pill px-3 py-1 fw-semibold d-inline-flex align-items-center justify-content-center gap-1"
                              style={{
                                fontSize: "13px",
                                ...(isLocked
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
                                    }),
                              }}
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
                    <div className="row g-2 mb-3">
                      <div className="col-sm-6">
                        <label className="form-label small fw-semibold mb-1" style={{ fontSize: "12px" }}>
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="form-control form-control-sm"
                          style={{ padding: "8px 11px", fontSize: "13.5px" }}
                        />
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label small fw-semibold mb-1" style={{ fontSize: "12px" }}>
                          Work Email
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@company.co.uk"
                          className="form-control form-control-sm"
                          style={{ padding: "8px 11px", fontSize: "13.5px" }}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold mb-1" style={{ fontSize: "12px" }}>
                          Organisation &amp; Focus Topic
                        </label>
                        <input
                          type="text"
                          value={organisationTopic}
                          onChange={(e) => setOrganisationTopic(e.target.value)}
                          placeholder="e.g., HR AI governance & training"
                          className="form-control form-control-sm"
                          style={{ padding: "8px 11px", fontSize: "13.5px" }}
                        />
                      </div>
                    </div>

                    <p className="text-muted mb-2" style={{ fontSize: "11.5px", lineHeight: 1.45 }}>
                      Used only to confirm your session.
                      {selectedSession.priceGbp > 0
                        ? " Paid sessions can be rescheduled once with 24h notice."
                        : ""}{" "}
                      <Link href="/privacy-policy" style={{ color: "#0b3937", textDecoration: "underline" }}>
                        Privacy Policy
                      </Link>{" "}
                      &bull;{" "}
                      <Link href="/terms" style={{ color: "#0b3937", textDecoration: "underline" }}>
                        Terms
                      </Link>
                    </p>

                    <button
                      type="submit"
                      disabled={submitting || !selectedTime}
                      className="btn w-100 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: "#a9fa60",
                        color: "#0b3937",
                        borderRadius: "10px",
                        height: "44px",
                        fontSize: "14.5px",
                      }}
                    >
                      {submitting
                        ? "Processing..."
                        : selectedSession.priceGbp > 0
                        ? `Confirm & Pay £${selectedSession.priceGbp}`
                        : "Confirm Free Discovery Call"}
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      <style jsx>{`
        .book-cal-day {
          width: 38px;
          height: 38px;
          background-color: transparent;
        }
        .book-cal-day:not(:disabled):hover {
          background-color: #eaf3f0;
        }
        .book-time-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .book-time-slot {
          min-height: 36px;
          flex: 0 0 auto;
        }
        @media (max-width: 575.98px) {
          .book-time-slot {
            flex: 1 1 30%;
            min-width: 0;
          }
        }
      `}</style>
      </main>
      <FooterThree />
    </>
  );
}
