import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

const fallbackArticles = [
  {
    slug: "how-hr-leaders-save-2-hours-daily-safe-prompts",
    topic: "HR & L&D",
    readTime: "4 min read",
    publishedAt: "2026-12-12",
    title: "How HR Leaders Save 2+ Hours Daily with Safe Prompt Libraries",
    summary:
      "Practical frameworks for deploying vetted, UK GDPR-compliant prompt libraries across HRBPs, talent acquisition, and policy drafting.",
  },
  {
    slug: "building-ai-governance-policy-uk-smes",
    topic: "Risk & Governance",
    readTime: "3 min read",
    publishedAt: "2026-12-08",
    title: "Building an AI Governance Policy for UK SMEs & Mid-Market Teams",
    summary:
      "A practical, step-by-step guide to AI risk guardrails, UK GDPR compliance, and staff acceptable-use policies without bureaucracy.",
  },
  {
    slug: "structured-talent-acquisition-ai-without-bias",
    topic: "Prompt Engineering",
    readTime: "3 min read",
    publishedAt: "2026-12-02",
    title: "Structured Talent Acquisition with AI: Faster Screening Without Bias",
    summary:
      "How UK recruitment and HR teams cut screening cycles by up to 62% while strengthening Equality Act 2010 consistency.",
  },
];

const BlogArea = ({ articles = fallbackArticles }) => {
  const displayArticles = (articles?.length ? articles : fallbackArticles).slice(0, 3);

  return (
    <section className="py-5 bg-white">
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span
              className="text-uppercase fw-bold small"
              style={{ color: "#4e706a", letterSpacing: "1.5px" }}
            >
              Thought Leadership
            </span>
            <h3 className="tp-section-title-3 mt-1 mb-0" style={{ color: "#0b3937" }}>
              Latest Insights &amp; Briefings
            </h3>
          </div>
          <Link
            href="/resources"
            className="fw-bold text-decoration-none d-inline-flex align-items-center gap-2"
            style={{ color: "#0b3937" }}
          >
            Browse All Resources <ArrowRight size={16} />
          </Link>
        </div>

        <div className="row g-4">
          {displayArticles.map((item) => (
            <div key={item.slug} className="col-lg-4 col-md-6">
              <Link href={`/resources/${item.slug}`} className="text-decoration-none d-block h-100">
                <article
                  className="card h-100 border-0 shadow-sm overflow-hidden"
                  style={{ borderRadius: "18px", border: "1px solid #dfe8e5" }}
                >
                  <div
                    className="p-4"
                    style={{
                      height: "130px",
                      background:
                        "linear-gradient(135deg, #0b3937 0%, #15534f 65%, #80bb4c 100%)",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      className="badge rounded-pill px-3 py-1"
                      style={{ backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }}
                    >
                      {item.topic}
                    </span>
                    <BookOpen size={24} style={{ color: "rgba(255,255,255,0.7)" }} />
                  </div>
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center gap-2 small text-muted mb-2">
                        <Clock size={13} />
                        <span>{item.readTime}</span>
                        <span>&bull;</span>
                        <span>{item.publishedAt}</span>
                      </div>
                      <h4 className="h5 fw-bold mb-2" style={{ color: "#0b3937" }}>
                        {item.title}
                      </h4>
                      <p className="small text-muted mb-3" style={{ lineHeight: 1.6 }}>
                        {item.summary}
                      </p>
                    </div>
                    <div
                      className="fw-bold small d-inline-flex align-items-center gap-1"
                      style={{ color: "#0b3937" }}
                    >
                      Read Briefing <ArrowRight size={14} />
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogArea;
