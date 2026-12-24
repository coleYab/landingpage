export const BOOKING_SESSIONS = [
  {
    id: "discovery",
    title: "Free AI Discovery Call",
    durationMinutes: 20,
    subtitle: "20 Mins • Video Call • Free",
    description:
      "Clarify your AI priorities, review your AI Readiness score, and map the fastest safe wins for your team.",
    priceGbp: 0,
    pricePence: 0,
    calComPath: process.env.NEXT_PUBLIC_CALCOM_DISCOVERY_LINK || "",
    badge: "Complimentary",
  },
  {
    id: "strategy",
    title: "Executive AI Strategy Consultation",
    durationMinutes: 60,
    subtitle: "60 Mins • Roadmap & ROI Review • £250",
    description:
      "Deep-dive working session covering priority use cases, UK GDPR & AI governance guardrails, and a 90-day implementation roadmap.",
    priceGbp: 250,
    pricePence: 25000,
    calComPath: process.env.NEXT_PUBLIC_CALCOM_STRATEGY_LINK || "",
    badge: "Most Popular",
    featured: true,
  },
  {
    id: "coaching",
    title: "1:1 Personalised AI Coaching",
    durationMinutes: 45,
    subtitle: "45 Mins • Role-Specific Workflows • £195",
    description:
      "Tailored hands-on coaching for founders, directors, and HR leaders to build repeatable daily AI workflows and prompt habits.",
    priceGbp: 195,
    pricePence: 19500,
    calComPath: process.env.NEXT_PUBLIC_CALCOM_COACHING_LINK || "",
    badge: "1:1 Executive",
  },
];

export const LONDON_TIME_SLOTS = [
  "09:30",
  "11:00",
  "14:00",
  "15:30",
  "16:30",
];

export function getBookingSessionById(id) {
  return (
    BOOKING_SESSIONS.find((s) => s.id === id) || BOOKING_SESSIONS[1]
  );
}
