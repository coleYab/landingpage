import AssessmentClient from "@/components/assessment/AssessmentClient";

export const metadata = {
  title: "AI Readiness Assessment | 5-Pillar Diagnostic | Axonova Consulting",
  description:
    "Assess your organisation's AI readiness across Strategy, Technology & Data, Culture, Skills, and Process. Receive a 5-pillar score, PDF summary, and tailored next steps.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/ai-readiness-assessment",
  },
  openGraph: {
    title: "Free Organisation AI Readiness Assessment | Axonova Consulting",
    description:
      "Measure your AI maturity in 3 minutes across 5 core pillars and book a free 20-minute debrief.",
    url: "https://axonovaconsulting.co.uk/ai-readiness-assessment",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default function AiReadinessAssessmentPage() {
  return <AssessmentClient />;
}
