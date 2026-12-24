export const IMPACT_KPIS = [
  {
    id: "time-saved",
    value: "2+ Hours",
    numeric: 2,
    suffix: "+ hrs",
    label: "Daily Time Saved Per Employee",
  },
  {
    id: "adoption",
    value: "94%",
    numeric: 94,
    suffix: "%",
    label: "Post-Training Team Adoption",
  },
  {
    id: "workshops",
    value: "45+",
    numeric: 45,
    suffix: "+",
    label: "Organisational Workshops Delivered",
  },
  {
    id: "sectors",
    value: "6+ Sectors",
    numeric: 6,
    suffix: "+",
    label: "HR, Finance, Public & Legal",
  },
];

export const WORK_SECTORS = [
  "All Sectors",
  "HR & People Ops",
  "Financial Services",
  "Professional Services",
  "Healthcare",
  "Public Sector",
];

export const CLIENT_TRUST_LOGOS = [
  { id: "uk-fintech", label: "Global UK FinTech (NDA)", sector: "Financial Services" },
  { id: "uk-advisory", label: "London Advisory Group", sector: "Professional Services" },
  { id: "nhs-trust", label: "Regional Care Network", sector: "Healthcare" },
  { id: "council-ops", label: "UK Public Authority", sector: "Public Sector" },
  { id: "people-scale", label: "Enterprise People Ops", sector: "HR & People Ops" },
];

export const CASE_STUDIES = [
  {
    slug: "fintech-hr-saves-2-5-hours-daily",
    sector: "HR & People Ops",
    badge: "HR & Talent Acquisition",
    title: "Global FinTech HR Team Saves 2.5 Hours/Day Using Custom AI Workflows",
    summary:
      "How a 45-person recruitment and people team automated candidate screening rubrics, policy drafting, and interview synthesis safely.",
    clientMeta: {
      industry: "Global FinTech (UK & Europe)",
      teamSize: "45 HR & Talent Staff",
      region: "London & EU",
      timeline: "6 Weeks",
      ndaStatus: "Anonymised under Client NDA",
    },
    metrics: [
      { value: "2.5 hrs/day", label: "Time Saved Per Recruiter" },
      { value: "62%", label: "Faster Candidate Screening" },
      { value: "94%", label: "Weekly Staff Adoption" },
    ],
    challenge: [
      "High-volume screening across 14 international offices overwhelmed a lean talent team.",
      "18+ hours weekly spent manually drafting interview feedback and policy variations.",
      "Fragmented prompt experiments without UK GDPR guardrails delayed hiring velocity.",
    ],
    solution: [
      "Delivered role-specific Applied AI workshops for HRBPs, Recruiters, and People Ops.",
      "Deployed a custom 250-prompt HR & Talent library vetted for equality & data safety.",
      "Built human-in-the-loop workflow templates inside existing Microsoft 365 Copilot tools.",
    ],
    outcomes: [
      "2.5 hours saved per recruiter every working day within 30 days of rollout.",
      "Time-to-shortlist reduced from 7 business days to 2.6 days (62% faster).",
      "100% UK GDPR & Equality Act data-handling compliance across all hiring desks.",
    ],
  },
  {
    slug: "uk-advisory-safe-ai-governance-copilot",
    sector: "Financial Services",
    badge: "Financial Services • Governance",
    title: "UK Advisory Firm Rolls Out Safe AI Governance & Copilot Training for 180 Staff",
    summary:
      "Replacing shadow AI usage with an FCA-aware governance framework and department-specific Microsoft Copilot labs.",
    clientMeta: {
      industry: "Financial & Risk Advisory",
      teamSize: "180 Consultants & Analysts",
      region: "London, UK",
      timeline: "8 Weeks",
      ndaStatus: "Anonymised Client Case",
    },
    metrics: [
      { value: "100%", label: "Policy Compliance Sign-Off" },
      { value: "3x", label: "Copilot Adoption in 60 Days" },
      { value: "2.1 hrs", label: "Daily Admin Reclaimed" },
    ],
    challenge: [
      "Inconsistent Copilot usage and compliance uncertainty stalled firm-wide rollout.",
      "Partners lacked clear risk guardrails for client confidentiality and data residency.",
      "Generic vendor webinars failed to connect AI tools to real advisory deliverables.",
    ],
    solution: [
      "Authored the firm's AI Acceptable Use Policy, DPIA screening matrix & risk controls.",
      "Ran 8 live hands-on Copilot labs tailored to Tax, Risk, Advisory, and Operations.",
      "Trained 14 internal AI Champions to sustain adoption and monitor ROI metrics.",
    ],
    outcomes: [
      "100% staff compliance attestation and 3x active weekly Copilot usage in 60 days.",
      "2.1 hours daily time saved per analyst on briefing synthesis and meeting actions.",
      "Zero data-leak incidents across external regulatory audits.",
    ],
  },
  {
    slug: "professional-services-automation-intake",
    sector: "Professional Services",
    badge: "Automations • Operations",
    title: "Mid-Market Legal & Ops Practice Cuts Proposal Turnaround by 58%",
    summary:
      "Streamlining client intake triage, document summaries, and proposal drafting with human-approved AI automations.",
    clientMeta: {
      industry: "Professional & Legal Services",
      teamSize: "95 Fee-Earners & Ops",
      region: "Manchester & London",
      timeline: "5 Weeks",
      ndaStatus: "Approved Case Summary",
    },
    metrics: [
      { value: "58%", label: "Faster Proposal Turnaround" },
      { value: "12 hrs/wk", label: "Saved Per Partner" },
      { value: "99.2%", label: "Human Review Accuracy" },
    ],
    challenge: [
      "Senior partners spent evenings manually summarising RFPs and scoping documents.",
      "Disconnected CRM and email intake led to inconsistent follow-ups and bottlenecks.",
    ],
    solution: [
      "Mapped end-to-end RFP intake and designed an automated briefing-drafting workflow.",
      "Embedded mandatory partner approval checkpoints before any external output.",
    ],
    outcomes: [
      "Proposal turnaround dropped by 58%, lifting client conversion speed.",
      "Partners reclaimed 12+ hours per week for high-value client advisory.",
    ],
  },
  {
    slug: "public-healthcare-ai-readiness-roadmap",
    sector: "Healthcare",
    badge: "Healthcare & Public Sector",
    title: "Regional Healthcare Network Aligns 6 Directorates on Safe Administrative AI",
    summary:
      "Establishing an executive AI readiness baseline and training non-clinical leaders to cut back-office admin.",
    clientMeta: {
      industry: "Healthcare & Public Services",
      teamSize: "320 Admin & Support Staff",
      region: "South East England",
      timeline: "6 Weeks",
      ndaStatus: "Anonymised Public Sector Case",
    },
    metrics: [
      { value: "2.3 hrs", label: "Daily Admin Reduction" },
      { value: "88%", label: "Leadership Confidence Lift" },
      { value: "4", label: "Quick-Win Pilots Launched" },
    ],
    challenge: [
      "Administrative teams faced rising documentation backlogs across HR, rostering, and compliance.",
      "Leadership needed clear assurance that patient data would never enter public AI models.",
    ],
    solution: [
      "Conducted Axonova's 5-pillar AI Readiness Assessment across all 6 directorates.",
      "Delivered zero-PII prompt playbooks and executive governance coaching.",
    ],
    outcomes: [
      "4 compliant back-office AI pilots launched in under 6 weeks.",
      "2.3 hours saved daily per participating coordinator on meeting minutes and SOP updates.",
    ],
  },
  {
    slug: "uk-public-authority-policy-service-desk",
    sector: "Public Sector",
    badge: "Public Sector • HR & Operations",
    title: "UK Local Authority Reduces Citizen & HR Service Desk Admin by 46%",
    summary:
      "Deploying UK GDPR-compliant response drafting templates and safe AI governance workshops across civic operations teams.",
    clientMeta: {
      industry: "UK Local Government & Public Services",
      teamSize: "120 Civic & HR Support Staff",
      region: "Greater London, UK",
      timeline: "6 Weeks",
      ndaStatus: "Anonymised Public Sector Case",
    },
    metrics: [
      { value: "46%", label: "Faster Enquiry Resolution" },
      { value: "2.1 hrs", label: "Daily Time Saved Per Officer" },
      { value: "100%", label: "DPIA & UK GDPR Audit Pass" },
    ],
    challenge: [
      "High volumes of repetitive freedom-of-information, policy, and internal HR queries created response backlogs.",
      "Strict statutory confidentiality rules prohibited unvetted consumer AI tools.",
    ],
    solution: [
      "Established a Zero-PII anonymisation workflow and DPIA-approved prompt library.",
      "Trained 120 staff through hands-on London Academy sessions with mandatory human sign-off.",
    ],
    outcomes: [
      "46% reduction in average drafting turnaround across civic and people support desks.",
      "2.1 hours reclaimed daily per officer with 100% governance audit compliance.",
    ],
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    id: 1,
    sector: "HR & People Ops",
    quote:
      "Axonova gave our people team practical workflows we used the very next morning — saving 2.5 hours daily with clear, measurable ROI.",
    author: "Sarah Jenkins",
    role: "Head of People — UK FinTech",
    rating: 5,
  },
  {
    id: 2,
    sector: "Financial Services",
    quote:
      "Their governance framework and role-specific Copilot labs unlocked confident, compliant AI adoption across all 180 staff in weeks.",
    author: "David Thorne",
    role: "Managing Partner — UK Advisory Firm",
    rating: 5,
  },
  {
    id: 3,
    sector: "Professional Services",
    quote:
      "No vague hype — just structured prompt libraries, safe human-in-the-loop automations, and clear executive coaching that stuck.",
    author: "Claire Whitaker",
    role: "Operations Director — London Legal Practice",
    rating: 5,
  },
  {
    id: 4,
    sector: "Healthcare",
    quote:
      "Axonova's readiness diagnostic and academy training helped our non-clinical leaders eliminate hours of weekly admin without risking data compliance.",
    author: "Dr. Amir Patel",
    role: "Transformation Lead — Regional Care Network",
    rating: 5,
  },
];

export function getCaseStudyBySlug(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug) || null;
}
