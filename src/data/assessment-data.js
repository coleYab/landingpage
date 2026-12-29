export const ASSESSMENT_PILLARS = [
  "Strategic Alignment",
  "Technology & Data",
  "Culture & Change",
  "Skills & Capability",
  "Process Readiness",
];

export const ASSESSMENT_QUESTIONS = [
  {
    id: "q1",
    section: "Strategic Alignment",
    tag: "STRATEGY",
    text: "Is AI part of your overall business or digital transformation strategy?",
  },
  {
    id: "q2",
    section: "Strategic Alignment",
    tag: "LEADERSHIP",
    text: "Do leaders understand AI's potential impact and ROI within your sector?",
  },
  {
    id: "q3",
    section: "Strategic Alignment",
    tag: "GOALS",
    text: "Are AI initiatives clearly linked to measurable business goals and use cases?",
  },
  {
    id: "q4",
    section: "Strategic Alignment",
    tag: "GOVERNANCE",
    text: "Is leadership actively championing safe AI adoption with clear UK compliance & governance accountability?",
  },
  {
    id: "q5",
    section: "Technology & Data",
    tag: "DATA QUALITY",
    text: "Do you collect and manage sufficient, accurate, and structured data?",
  },
  {
    id: "q6",
    section: "Technology & Data",
    tag: "DATA PRIVACY",
    text: "Is your data stored in secure, integrated systems with UK GDPR-compliant AI access boundaries?",
  },
  {
    id: "q7",
    section: "Technology & Data",
    tag: "INFRASTRUCTURE",
    text: "Is your IT infrastructure flexible enough to support AI integrations (e.g., cloud, Microsoft 365, APIs)?",
  },
  {
    id: "q8",
    section: "Technology & Data",
    tag: "EXISTING TOOLS",
    text: "Do you already use approved automations, analytics, or enterprise AI tools (e.g., Copilot, BI dashboards)?",
  },
  {
    id: "q9",
    section: "Culture & Change",
    tag: "ADOPTION",
    text: "Are employees open to learning and adopting practical new AI tools?",
  },
  {
    id: "q10",
    section: "Culture & Change",
    tag: "EXPERIMENTATION",
    text: "Is safe, policy-guided experimentation (test-and-learn) encouraged in your organisation?",
  },
  {
    id: "q11",
    section: "Culture & Change",
    tag: "CONFIDENCE",
    text: "Do employees feel confident and supported—rather than fearful or resistant—about adopting AI and automation tools?",
  },
  {
    id: "q12",
    section: "Culture & Change",
    tag: "RECOGNITION",
    text: "Do you share and celebrate practical AI wins and time-saving breakthroughs across teams?",
  },
  {
    id: "q13",
    section: "Skills & Capability",
    tag: "AWARENESS",
    text: "Do staff have a practical working understanding of vetted AI tools and safe prompting?",
  },
  {
    id: "q14",
    section: "Skills & Capability",
    tag: "TRAINING",
    text: "Have you provided structured, role-specific AI training or upskilling programmes?",
  },
  {
    id: "q15",
    section: "Skills & Capability",
    tag: "EXPERIMENTING",
    text: "Are core departments (HR, operations, finance, client services) actively applying AI to daily tasks?",
  },
  {
    id: "q16",
    section: "Skills & Capability",
    tag: "CHAMPIONS",
    text: "Do you have designated internal AI Champions or specialists supporting team adoption?",
  },
  {
    id: "q17",
    section: "Process Readiness",
    tag: "AUTOMATION",
    text: "Are repetitive administrative workflows already streamlined or partially automated?",
  },
  {
    id: "q18",
    section: "Process Readiness",
    tag: "DOCUMENTATION",
    text: "Are key processes documented with clear Standard Operating Procedures (SOPs) and human review steps?",
  },
  {
    id: "q19",
    section: "Process Readiness",
    tag: "EVALUATION",
    text: "Do you regularly measure time saved, efficiency gains, and output quality improvements?",
  },
  {
    id: "q20",
    section: "Process Readiness",
    tag: "PILOTING",
    text: "Have you successfully pilot-tested at least one scoped AI use case with measurable outcomes?",
  },
];

export const ASSESSMENT_SCORES = [
  { value: 0, text: "Not at all in place" },
  { value: 1, text: "Rarely in place" },
  { value: 2, text: "Partially in place" },
  { value: 3, text: "Moderately in place" },
  { value: 4, text: "Substantially in place" },
  { value: 5, text: "Fully in place" },
];

export const ASSESSMENT_RECOMMENDATIONS = {
  unprepared: {
    range: "0–39 points",
    level: "AI Unprepared",
    ratingTitle: "Very Low Readiness",
    title: "AI Unprepared (Very Low Readiness)",
    badgeTone: "danger",
    insight:
      "You are at the starting line of your AI journey. Focus first on leadership alignment, UK GDPR safety boundaries, and foundational employee AI literacy.",
    steps: [
      "Align senior leadership on strategic AI value and practical low-risk quick wins.",
      "Establish an Acceptable Use Policy and UK GDPR guardrails before wider tool rollout.",
      "Enrol core staff in AI Foundations training to build everyday confidence.",
      "Audit digital systems and select one non-technical team (e.g., HR or Ops) for a guided pilot.",
    ],
    recommendedAcademySlug: "ai-foundations-for-business-teams",
    recommendedShopSlug: "practical-ai-for-uk-people-leaders-book",
  },
  beginner: {
    range: "40–59 points",
    level: "AI Beginner",
    ratingTitle: "Low Readiness",
    title: "AI Beginner (Low Readiness)",
    badgeTone: "warning",
    insight:
      "Pockets of interest exist, but integrated governance, documented workflows, and role-specific team training are holding back measurable ROI.",
    steps: [
      "Formalise AI risk governance, DPIA checklists, and clear data classification rules.",
      "Equip HR and operational teams with vetted prompt libraries for immediate 2+ hrs/day savings.",
      "Train internal AI Champions in each department to model safe, practical usage.",
      "Document repeatable SOPs for 2–3 pilot workflows with human-in-the-loop sign-off.",
    ],
    recommendedAcademySlug: "applied-ai-for-hr-people-ops",
    recommendedShopSlug: "enterprise-ai-risk-management-framework",
  },
  explorer: {
    range: "60–79 points",
    level: "AI Explorer",
    ratingTitle: "Moderately Ready",
    title: "AI Explorer (Moderately Ready)",
    badgeTone: "info",
    insight:
      "You have solid cultural openness and foundational tooling to embed AI more deeply—now focus on governance consistency, role-level libraries, and scaling high-ROI pilots.",
    steps: [
      "Define SME/Enterprise AI governance guardrails across all functional desks.",
      "Deploy safe, role-specific Prompt Libraries across HR, Talent Acquisition, and Operations.",
      "Pilot 2–3 high-ROI workflow automations with tracked weekly time-saved KPIs.",
      "Upskill managers and HRBPs via structured Academy cohorts.",
    ],
    recommendedAcademySlug: "executive-ai-strategy-and-governance",
    recommendedShopSlug: "hr-hrbp-ai-prompt-library",
  },
  leader: {
    range: "80–100 points",
    level: "AI Leader",
    ratingTitle: "Highly Ready",
    title: "AI Leader (Highly Ready)",
    badgeTone: "success",
    insight:
      "Your organisation is primed to scale AI as a durable competitive capability. Focus on cross-functional automation, continuous upskilling, and board-level ROI governance.",
    steps: [
      "Scale proven no-code AI automations across HR, Finance, and Client Delivery.",
      "Institutionalise an enterprise-wide AI playbook and quarterly compliance audit cadence.",
      "Provide 1:1 executive coaching and advanced specialist Academy tracks for leaders.",
      "Track organisation-wide hours reclaimed and capability growth across every quarter.",
    ],
    recommendedAcademySlug: "no-code-ai-workflow-automations",
    recommendedShopSlug: "hrbp-strategic-ai-advisory-toolkit",
  },
};

export const PILLAR_RECOMMENDATIONS = {
  "Strategic Alignment": {
    recommendedAcademySlug: "executive-ai-strategy-and-governance",
    recommendedShopSlug: "hrbp-strategic-ai-advisory-toolkit",
  },
  "Technology & Data": {
    recommendedAcademySlug: "executive-ai-strategy-and-governance",
    recommendedShopSlug: "enterprise-ai-risk-management-framework",
  },
  "Culture & Change": {
    recommendedAcademySlug: "ai-foundations-for-business-teams",
    recommendedShopSlug: "practical-ai-for-uk-people-leaders-book",
  },
  "Skills & Capability": {
    recommendedAcademySlug: "applied-ai-for-hr-people-ops",
    recommendedShopSlug: "hr-hrbp-ai-prompt-library",
  },
  "Process Readiness": {
    recommendedAcademySlug: "no-code-ai-workflow-automations",
    recommendedShopSlug: "talent-acquisition-ai-playbook",
  },
};

export function computeAssessmentBreakdown(answers = {}) {
  const pillarScores = ASSESSMENT_PILLARS.map((pillarName) => {
    const qs = ASSESSMENT_QUESTIONS.filter((q) => q.section === pillarName);
    const maxScore = qs.length * 5;
    const score = qs.reduce((sum, q) => {
      const val = Number(answers[q.id]);
      return sum + (Number.isFinite(val) ? Math.min(5, Math.max(0, val)) : 0);
    }, 0);
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    return { name: pillarName, score, maxScore, percentage };
  });

  const totalScore = pillarScores.reduce((sum, p) => sum + p.score, 0);
  let recommendation = ASSESSMENT_RECOMMENDATIONS.unprepared;
  if (totalScore >= 80) recommendation = ASSESSMENT_RECOMMENDATIONS.leader;
  else if (totalScore >= 60) recommendation = ASSESSMENT_RECOMMENDATIONS.explorer;
  else if (totalScore >= 40) recommendation = ASSESSMENT_RECOMMENDATIONS.beginner;

  const weakestPillar = [...pillarScores].sort(
    (a, b) => a.percentage - b.percentage
  )[0];

  const pillarMatch = PILLAR_RECOMMENDATIONS[weakestPillar?.name] || {};
  const recommendedAcademySlug =
    pillarMatch.recommendedAcademySlug || recommendation.recommendedAcademySlug;
  const recommendedShopSlug =
    pillarMatch.recommendedShopSlug || recommendation.recommendedShopSlug;

  return {
    totalScore,
    pillarScores,
    recommendation,
    weakestPillar,
    recommendedAcademySlug,
    recommendedShopSlug,
  };
}
