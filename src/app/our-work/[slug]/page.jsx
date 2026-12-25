import Link from "next/link";
import { notFound } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/our-work-data";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    return { title: "Case Study Not Found | Axonova Consulting" };
  }
  return {
    title: `${cs.title} | Axonova Case Study`,
    description: cs.summary,
    alternates: {
      canonical: `https://axonovaconsulting.co.uk/our-work/${cs.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "115px", backgroundColor: "#f7faf9" }}>
        <div className="container py-5">
          <div className="mb-3 small text-muted">
            <Link href="/our-work" className="text-decoration-none fw-semibold" style={{ color: "#0b3937" }}>
              <ArrowLeft size={14} className="me-1" /> Our Work
            </Link>{" "}
            / <span>{cs.sector}</span>
          </div>

          {/* Dark Teal Hero Card matching 14-case-study-and-article-detail.jpg */}
          <div
            className="p-4 p-md-5 rounded-4 mb-5"
            style={{ backgroundColor: "#0b3937", color: "#ffffff" }}
          >
            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{ backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }}
            >
              {cs.badge}
            </span>
            <h1 className="fw-bold mb-3 text-white" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}>
              {cs.title}
            </h1>
            <p className="mb-4" style={{ color: "#d4ebe6", maxWidth: "740px", fontSize: "16.5px" }}>
              {cs.summary}
            </p>

            <div className="row g-3">
              {cs.metrics.map((m) => (
                <div key={m.label} className="col-md-4">
                  <div
                    className="p-3 rounded-3 bg-white"
                    style={{ borderTop: "4px solid #a9fa60", color: "#0b3937" }}
                  >
                    <div className="h3 fw-bold mb-1" style={{ color: "#0b3937" }}>
                      {m.value}
                    </div>
                    <div className="small text-muted fw-semibold">{m.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Body + Client Info Sidebar */}
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm">
                <h2 className="h4 fw-bold mb-3" style={{ color: "#0b3937" }}>
                  The Challenge
                </h2>
                <ul className="d-flex flex-column gap-2 mb-4 ps-3" style={{ color: "#344a47" }}>
                  {cs.challenge.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <h2 className="h4 fw-bold mb-3" style={{ color: "#0b3937" }}>
                  Axonova Solution
                </h2>
                <ul className="d-flex flex-column gap-2 mb-4 ps-3" style={{ color: "#344a47" }}>
                  {cs.solution.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <h2 className="h4 fw-bold mb-3" style={{ color: "#0b3937" }}>
                  Measurable Outcomes
                </h2>
                <div className="d-flex flex-column gap-2">
                  {cs.outcomes.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-3 d-flex align-items-start gap-2"
                      style={{ backgroundColor: "#f3f9f6", color: "#0b3937" }}
                    >
                      <CheckCircle2 size={18} style={{ color: "#6aa832", flexShrink: 0, marginTop: "2px" }} />
                      <span className="fw-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div
                className="bg-white p-4 rounded-4 shadow-sm border sticky-top"
                style={{ top: "96px", borderColor: "#dce6e3", zIndex: 10 }}
              >
                <h5 className="fw-bold mb-3 pb-2 border-bottom" style={{ color: "#0b3937" }}>
                  Client Info
                </h5>
                <dl className="row small mb-4">
                  <dt className="col-5 text-muted mb-2">Industry:</dt>
                  <dd className="col-7 fw-bold text-end mb-2" style={{ color: "#0b3937" }}>
                    {cs.clientMeta.industry}
                  </dd>
                  <dt className="col-5 text-muted mb-2">Team Size:</dt>
                  <dd className="col-7 fw-bold text-end mb-2" style={{ color: "#0b3937" }}>
                    {cs.clientMeta.teamSize}
                  </dd>
                  <dt className="col-5 text-muted mb-2">Region:</dt>
                  <dd className="col-7 fw-bold text-end mb-2" style={{ color: "#0b3937" }}>
                    {cs.clientMeta.region}
                  </dd>
                  <dt className="col-5 text-muted mb-2">Timeline:</dt>
                  <dd className="col-7 fw-bold text-end mb-2" style={{ color: "#0b3937" }}>
                    {cs.clientMeta.timeline}
                  </dd>
                  <dt className="col-5 text-muted">Status:</dt>
                  <dd className="col-7 text-end text-muted">{cs.clientMeta.ndaStatus}</dd>
                </dl>

                <Link
                  href={`/book?session=strategy&topic=${encodeURIComponent(cs.sector)}`}
                  className="btn w-100 fw-bold rounded-pill py-2 d-inline-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                >
                  Book a Similar Engagement <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
