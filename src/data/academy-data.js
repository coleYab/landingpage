export const THINKIFIC_BASE_URL =
  process.env.NEXT_PUBLIC_THINKIFIC_URL ||
  "https://academy.axonovaconsulting.co.uk";

export function buildThinkificUrl(pathSegment, campaign = "academy_catalog") {
  const base = THINKIFIC_BASE_URL.replace(/\/$/, "");
  const raw = String(pathSegment || "/").trim();

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      if (parsed.origin === new URL(base).origin && !parsed.searchParams.has("utm_source")) {
        parsed.searchParams.set("utm_source", "axonovaconsulting.co.uk");
        parsed.searchParams.set("utm_medium", "website");
        parsed.searchParams.set("utm_campaign", campaign);
      }
      return parsed.toString();
    } catch {
      return base;
    }
  }

  const cleanPath = raw.startsWith("/") ? raw : `/${raw}`;
  const separator = cleanPath.includes("?") ? "&" : "?";
  return `${base}${cleanPath}${separator}utm_source=axonovaconsulting.co.uk&utm_medium=website&utm_campaign=${encodeURIComponent(
    campaign
  )}`;
}

export const ACADEMY_CATEGORIES = [
  { id: "all", label: "All Courses" },
  { id: "webinars", label: "Live Webinars" },
  { id: "membership", label: "Academy Membership" },
  { id: "corporate", label: "Leadership Tracks" },
];

export const ACADEMY_STATS = [
  { value: "2,500+", label: "Professionals Trained" },
  { value: "CPD Style", label: "Accredited Certificates" },
  { value: "2+ Hrs", label: "Daily Time Saved" },
  { value: "94%", label: "Post-Course Adoption" },
];

export const ACADEMY_COURSES = [
  {
    id: "ai-foundations-business",
    slug: "ai-foundations-for-business-teams",
    category: "all",
    tracks: ["all"],
    badge: "Self-Paced • Certificate",
    badgeTone: "neutral",
    title: "AI Foundations for Business Teams",
    subtitle: "Practical everyday AI productivity without technical jargon",
    modulesCount: 6,
    duration: "4 Hours",
    level: "Beginner to Intermediate",
    priceGbp: 249,
    thinkificPath: "/courses/ai-foundations-for-business-teams",
    outcomes: [
      "Master structured prompting for emails, briefings, and reports",
      "Understand UK data privacy boundaries when using ChatGPT & Copilot",
      "Save 2+ hours daily across routine operational tasks",
    ],
  },
  {
    id: "applied-ai-hr-people-ops",
    slug: "applied-ai-for-hr-people-ops",
    category: "all",
    tracks: ["all", "corporate"],
    badge: "Most Popular • Certificate",
    badgeTone: "accent",
    featured: true,
    title: "Applied AI for HR & People Ops",
    subtitle: "Role-specific workflows for HRBPs, Talent Acquisition, and L&D",
    modulesCount: 8,
    duration: "6 Hours",
    level: "HR & People Professionals",
    priceGbp: 349,
    thinkificPath: "/courses/applied-ai-for-hr-people-ops",
    outcomes: [
      "Automate policy drafting, candidate screening rubrics & L&D plans",
      "Embed UK GDPR and equality guardrails into HR AI workflows",
      "Includes downloadable HR prompt workbook & completion certificate",
    ],
  },
  {
    id: "executive-ai-strategy-governance",
    slug: "executive-ai-strategy-and-governance",
    category: "corporate",
    tracks: ["all", "corporate"],
    badge: "Live Cohort + On-Demand",
    badgeTone: "neutral",
    title: "Executive AI Strategy & Governance",
    subtitle: "Board-ready AI roadmaps, risk frameworks, and ROI measurement",
    modulesCount: 5,
    duration: "CPD Style • 5 Hours",
    level: "Directors, VPs & Executives",
    priceGbp: 495,
    thinkificPath: "/courses/executive-ai-strategy-governance",
    outcomes: [
      "Design an enterprise AI governance policy & human-in-the-loop controls",
      "Prioritise high-ROI AI initiatives with CFO-ready business cases",
      "Lead cultural change across multi-disciplinary teams",
    ],
  },
  {
    id: "ai-automations-no-code",
    slug: "no-code-ai-workflow-automations",
    category: "all",
    tracks: ["all", "corporate"],
    badge: "Hands-On Lab • Certificate",
    badgeTone: "neutral",
    title: "No-Code AI Workflow Automations",
    subtitle: "Connect Microsoft 365, CRM, and intake pipelines securely",
    modulesCount: 7,
    duration: "5.5 Hours",
    level: "Operations & HRIS Leads",
    priceGbp: 395,
    thinkificPath: "/courses/no-code-ai-workflow-automations",
    outcomes: [
      "Build auditable email triage, document summary & ticket routing flows",
      "Apply approval checkpoints so AI drafts and humans verify",
      "Measure error reduction and weekly hours saved across teams",
    ],
  },
  {
    id: "monthly-hr-ai-live-webinar",
    slug: "live-uk-hr-ai-clinic-webinar",
    category: "webinars",
    tracks: ["all", "webinars"],
    badge: "Live Zoom Webinar • Q&A",
    badgeTone: "accent",
    title: "Live Clinic: Safe AI in UK HR & Talent",
    subtitle: "Monthly interactive briefing with live workflow demos and Q&A",
    modulesCount: 1,
    duration: "90 Mins Live + Replay",
    level: "All Business Leaders",
    priceGbp: 45,
    thinkificPath: "/courses/live-hr-ai-clinic-webinar",
    outcomes: [
      "Live walkthrough of compliant UK HR & recruitment AI workflows",
      "Downloadable session slides, prompt sheet & full HD replay",
      "Direct Q&A with Axonova London lead practitioners",
    ],
  },
  {
    id: "axonova-academy-pro-membership",
    slug: "axonova-ai-academy-membership",
    category: "membership",
    tracks: ["all", "membership"],
    badge: "All-Access Membership",
    badgeTone: "accent",
    featured: true,
    title: "Axonova AI Academy Membership",
    subtitle: "Full access to all courses, monthly webinars & practitioner community",
    modulesCount: 25,
    duration: "Annual / Monthly Pass",
    level: "Individuals & Growing Teams",
    priceGbp: 79,
    priceSuffix: "/mo",
    thinkificPath: "/bundles/axonova-academy-membership",
    outcomes: [
      "Unlimited access to every self-paced course & completion certificate",
      "Priority seats for all monthly live Zoom clinics & roundtables",
      "Private peer community & quarterly prompt library updates",
    ],
  },
];
