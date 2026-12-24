export const SHOP_FORMATS = [
  "All",
  "Prompt Libraries",
  "Toolkits",
  "Playbooks",
  "Handbooks",
  "Books",
  "Frameworks",
];

export const SHOP_FUNCTIONS = [
  "All",
  "HR",
  "Talent Acquisition",
  "L&D",
  "Performance Management",
  "HRBP",
  "Risk Management",
];

export const SHOP_PRODUCTS = [
  {
    slug: "hr-hrbp-ai-prompt-library",
    sku: "AXN-PL-HR-01",
    title: "HR & HRBP AI Prompt Library (250+ Prompts)",
    shortDescription:
      "250+ UK-compliant, field-tested prompts for employee relations, policy drafting, flexible working responses, and HRBP advisory briefings.",
    format: "Prompt Libraries",
    functionArea: "HR",
    secondaryFunctions: ["HRBP"],
    badge: "Prompt Library • Instant Download",
    fileFormats: ["Instant PDF", "Notion Template", "DOCX Policy Guide"],
    individualPriceGbp: 49,
    teamPriceGbp: 199,
    rating: 4.9,
    reviewCount: 42,
    storageKey: "hr-hrbp-ai-prompt-library.pdf",
    coverTheme: "dark-lime",
    sampleTitle: "Prompt #42: UK-Compliant Flexible Working Response",
    sampleBody:
      "Act as a UK Chartered CIPD People Partner. Draft a balanced, empathetic flexible working review outcome letter referencing statutory business reasons under the Employment Relations (Flexible Working) Act, keeping all personal employee identifiers redacted as [EMPLOYEE_ID]...",
    highlights: [
      "250+ structured prompts grouped across 8 HR & HRBP workflows",
      "Built-in anonymisation & UK GDPR prompt hygiene checklists",
      "Editable Notion database + ready-to-print PDF & DOCX pack",
      "Copy-paste evaluation rubrics for HR leadership presentations",
    ],
  },
  {
    slug: "talent-acquisition-ai-playbook",
    sku: "AXN-PB-TA-02",
    title: "Talent Acquisition AI Playbook",
    shortDescription:
      "End-to-end hiring playbook covering bias-checked job adverts, structured interview scorecards, candidate outreach, and screening workflows.",
    format: "Playbooks",
    functionArea: "Talent Acquisition",
    secondaryFunctions: ["HR"],
    badge: "Playbook • PDF + Notion",
    fileFormats: ["Interactive PDF", "Notion Hub", "Scorecard XLSX"],
    individualPriceGbp: 69,
    teamPriceGbp: 249,
    rating: 4.8,
    reviewCount: 28,
    storageKey: "talent-acquisition-ai-playbook.pdf",
    coverTheme: "light-teal",
    sampleTitle: "Workflow #07: Bias-Checked Structured Interview Scorecard",
    sampleBody:
      "Analyse the attached role competencies [COMPETENCY_MATRIX] and generate 6 behavioural interview questions with 1-5 anchored scoring criteria. Flag any gendered or exclusionary phrasing and ensure UK Equality Act 2010 compliance...",
    highlights: [
      "Complete sourcing-to-offer AI recruitment workflow map",
      "Bias & Equality Act 2010 audit checklist for hiring managers",
      "45+ tested Talent Acquisition prompts & outreach templates",
      "Candidate communication transparency policy template",
    ],
  },
  {
    slug: "enterprise-ai-risk-management-framework",
    sku: "AXN-FW-RM-03",
    title: "Enterprise AI Risk Management Framework",
    shortDescription:
      "Board-ready UK GDPR, EU AI Act, and DPIA governance framework with Acceptable Use Policy templates, risk registers, and vendor due-diligence matrices.",
    format: "Frameworks",
    functionArea: "Risk Management",
    secondaryFunctions: ["HR", "HRBP"],
    badge: "Framework • Toolkit",
    fileFormats: ["Framework PDF", "Risk Register XLSX", "DPIA DOCX"],
    individualPriceGbp: 129,
    teamPriceGbp: 399,
    rating: 5.0,
    reviewCount: 19,
    storageKey: "enterprise-ai-risk-management-framework.pdf",
    coverTheme: "dark-lime",
    sampleTitle: "Control #12: AI Vendor Data-Processing Gate",
    sampleBody:
      "Before approving any generative AI tool for HR or client files, verify: (1) Zero model-training contractual opt-out, (2) UK/EEA data residency or adequacy safeguards, (3) Role-based access and audit logs, (4) Mandatory human sign-off...",
    highlights: [
      "Editable Enterprise AI Acceptable Use Policy (UK GDPR aligned)",
      "Pre-built AI Risk Register & DPIA screening workbook",
      "Vendor evaluation scorecard for Copilot, ChatGPT Enterprise & SaaS",
      "Traffic-light data classification poster for staff onboarding",
    ],
  },
  {
    slug: "ld-performance-ai-handbook",
    sku: "AXN-HB-LD-04",
    title: "L&D & Performance AI Handbook",
    shortDescription:
      "Practical field guide for Learning & Development and Performance Management teams building skills taxonomies, 360 feedback synthesis, and coaching plans.",
    format: "Handbooks",
    functionArea: "L&D",
    secondaryFunctions: ["Performance Management"],
    badge: "Handbook • E-Book",
    fileFormats: ["Handbook PDF", "EPUB", "Coaching Templates DOCX"],
    individualPriceGbp: 39,
    teamPriceGbp: 149,
    rating: 4.7,
    reviewCount: 31,
    storageKey: "ld-performance-ai-handbook.pdf",
    coverTheme: "light-teal",
    sampleTitle: "Chapter 4: Synthesising 360 Feedback Without Bias",
    sampleBody:
      "Summarise the anonymised peer feedback excerpts below into: (a) 3 recurring leadership strengths with behavioural evidence, (b) 2 priority growth areas, and (c) 3 90-day coaching actions. Avoid attributing quotes to individuals...",
    highlights: [
      "92-page illustrated handbook for L&D & People Capability leads",
      "AI curriculum design blueprint for internal academies",
      "Objective-setting (OKR) & calibration review prompt suite",
      "Manager coaching conversation scripts for AI-assisted appraisals",
    ],
  },
  {
    slug: "performance-management-ai-toolkit",
    sku: "AXN-TK-PM-05",
    title: "Performance Management & Review AI Toolkit",
    shortDescription:
      "Ready-to-deploy calibration checklists, quarterly check-in prompts, PIP drafting guardrails, and manager capability scorecards.",
    format: "Toolkits",
    functionArea: "Performance Management",
    secondaryFunctions: ["HRBP"],
    badge: "Toolkit • DOCX + XLSX",
    fileFormats: ["Toolkit PDF", "Manager Forms DOCX", "Calibration XLSX"],
    individualPriceGbp: 59,
    teamPriceGbp: 219,
    rating: 4.9,
    reviewCount: 24,
    storageKey: "performance-management-ai-toolkit.pdf",
    coverTheme: "dark-lime",
    sampleTitle: "Template #09: Evidence-Based Quarterly Check-In Brief",
    sampleBody:
      "Convert these bulleted project achievements and metric outcomes into a concise, objective quarterly review summary aligned to our 4 leadership pillars. Highlight measurable impact and clear next-quarter goals...",
    highlights: [
      "Calibration fairness & recency-bias prevention workflow",
      "Manager prompt cards for constructive development feedback",
      "UK-compliant performance improvement documentation guardrails",
      "Quarterly check-in & career progression discussion templates",
    ],
  },
  {
    slug: "hrbp-strategic-ai-advisory-toolkit",
    sku: "AXN-TK-HB-06",
    title: "Strategic HRBP AI Advisory Toolkit",
    shortDescription:
      "Equip HR Business Partners with workforce planning models, org-design scenario prompts, and executive change-readiness diagnostics.",
    format: "Toolkits",
    functionArea: "HRBP",
    secondaryFunctions: ["HR", "Risk Management"],
    badge: "Toolkit • Slides + Prompts",
    fileFormats: ["Advisory Guide PDF", "Workforce Model XLSX", "Deck PPTX"],
    individualPriceGbp: 79,
    teamPriceGbp: 269,
    rating: 4.8,
    reviewCount: 17,
    storageKey: "hrbp-strategic-ai-advisory-toolkit.pdf",
    coverTheme: "light-teal",
    sampleTitle: "Briefing Prompt: Department AI Impact & Upskilling Map",
    sampleBody:
      "Given this 12-role department structure [ROLE_TABLE], categorise repetitive administrative tasks vs high-judgement human responsibilities, estimate weekly hours reclaimable, and outline a 60-day reskilling plan...",
    highlights: [
      "Executive stakeholder workshop slide deck & facilitator notes",
      "Role-by-role AI task augmentation mapping spreadsheet",
      "Change communication email & town-hall script library",
      "Board-level people ROI metrics dashboard template",
    ],
  },
  {
    slug: "practical-ai-for-uk-people-leaders-book",
    sku: "AXN-BK-HR-07",
    title: "Practical AI for UK People Leaders (Digital Book)",
    shortDescription:
      "Axonova's flagship 180-page digital book explaining how HR, L&D, and executive teams move from AI curiosity to 2+ hours daily time savings.",
    format: "Books",
    functionArea: "HR",
    secondaryFunctions: ["L&D", "Risk Management"],
    badge: "Digital Book • PDF + EPUB",
    fileFormats: ["Illustrated PDF", "EPUB", "Executive Summary PDF"],
    individualPriceGbp: 29,
    teamPriceGbp: 119,
    rating: 4.9,
    reviewCount: 54,
    storageKey: "practical-ai-for-uk-people-leaders-book.pdf",
    coverTheme: "dark-lime",
    sampleTitle: "Excerpt — Chapter 2: The 2-Hour Daily Dividend",
    sampleBody:
      "Organisations rarely fail at AI because the technology lacks capability; they stall because employees lack safe, role-specific workflows. When an HRBP or Talent Lead shifts from ad-hoc chatting to vetted prompt libraries, weekly admin drops by 10+ hours...",
    highlights: [
      "10 structured chapters based on 45+ UK organisational engagements",
      "Real-world sector mini-case studies (FinTech, Advisory, Healthcare)",
      "90-day rollout blueprint from pilot champions to full adoption",
      "Bonus appendix: 25 high-impact executive & HR starter prompts",
    ],
  },
];

export function getShopProductBySlug(slug) {
  return SHOP_PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getUnitPricePence(product, license = "individual") {
  const gbp =
    license === "team" ? product.teamPriceGbp : product.individualPriceGbp;
  return Math.round(gbp * 100);
}
