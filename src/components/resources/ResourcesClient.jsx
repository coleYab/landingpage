"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import NewsletterCapture from "@/components/common/NewsletterCapture";
import { RESOURCE_TOPICS } from "@/data/resources-data";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";

export default function ResourcesClient({ articles }) {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const topicOk = selectedTopic === "All" || a.topic === selectedTopic;
      const searchOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q);
      return topicOk && searchOk;
    });
  }, [articles, selectedTopic, searchQuery]);

  const featured = articles.find((a) => a.featured) || articles[0];

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#f7faf9", minHeight: "100vh" }}>
        <div className="container pt-3 pb-5">
          {/* Header & Topic Filters matching 04-resources-and-assessment.jpg */}
          <div className="row align-items-end g-3 mb-4">
            <div className="col-lg-8">
              <span
                className="text-uppercase fw-bold small"
                style={{ color: "#4e706a", letterSpacing: "1.5px" }}
              >
                Thought Leadership &amp; Executive Briefings
              </span>
              <h1 className="fw-bold mt-1 mb-2" style={{ color: "#0b3937" }}>
                Axonova Insights &amp; Thought Leadership
              </h1>
              <p className="text-muted mb-0">
                Practical briefings on AI Strategy, UK GDPR Governance, HR &amp; L&amp;D
                workflows, and safe prompt engineering.
              </p>
            </div>
            <div className="col-lg-4">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Search size={16} style={{ color: "#54726d" }} />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search thought leadership articles"
                  className="form-control border-start-0"
                />
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-5">
            {RESOURCE_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className="btn btn-sm rounded-pill px-4 py-2 fw-semibold"
                  style={
                    active
                      ? { backgroundColor: "#0b3937", color: "#ffffff", border: "1px solid #0b3937" }
                      : { backgroundColor: "#ffffff", color: "#0b3937", border: "1px solid #cfdcd8" }
                  }
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {/* Featured Briefing */}
          {featured && selectedTopic === "All" && !searchQuery && (
            <Link href={`/resources/${featured.slug}`} className="text-decoration-none d-block mb-5">
              <div
                className="p-4 p-md-5 rounded-4 shadow-sm"
                style={{
                  background: "linear-gradient(135deg, #0b3937 0%, #144d49 100%)",
                  color: "#ffffff",
                }}
              >
                <div className="row align-items-center g-4">
                  <div className="col-lg-8">
                    <span
                      className="badge rounded-pill px-3 py-1 mb-3"
                      style={{ backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }}
                    >
                      Featured Briefing &bull; {featured.topic}
                    </span>
                    <h2 className="fw-bold text-white mb-2">{featured.title}</h2>
                    <p className="mb-3" style={{ color: "#d4ebe6", lineHeight: 1.6 }}>
                      {featured.summary}
                    </p>
                    <div className="d-flex align-items-center gap-3 small" style={{ color: "#a9fa60" }}>
                      <span>{featured.readTime}</span>
                      <span>&bull;</span>
                      <span>{featured.publishedAt}</span>
                      <span>&bull;</span>
                      <span className="fw-bold">Read Full Article &rarr;</span>
                    </div>
                  </div>
                  <div className="col-lg-4 text-lg-end d-none d-lg-block">
                    <BookOpen size={86} style={{ color: "rgba(169,250,96,0.3)" }} />
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Articles Grid */}
          <div className="row g-4 mb-5">
            {(selectedTopic === "All" && !searchQuery && featured
              ? filtered.filter((a) => a.slug !== featured.slug)
              : filtered
            ).map((article) => (
              <div key={article.slug} className="col-md-6 col-lg-4">
                <Link href={`/resources/${article.slug}`} className="text-decoration-none d-block h-100">
                  <article
                    className="card h-100 border-0 shadow-sm overflow-hidden"
                    style={{ borderRadius: "18px", backgroundColor: "#ffffff" }}
                  >
                    <div
                      className="p-4 d-flex justify-content-between align-items-end"
                      style={{
                        height: "150px",
                        background:
                          article.coverVariant === "lime-accent"
                            ? "linear-gradient(135deg, #d7eef0 0%, #86b6ae 55%, #0b3937 100%)"
                            : "linear-gradient(135deg, #0b3937 0%, #1d645c 60%, #a9fa60 100%)",
                      }}
                    >
                      <span
                        className="badge rounded-pill px-3 py-1"
                        style={{ backgroundColor: "#ffffff", color: "#0b3937", fontWeight: 700 }}
                      >
                        {article.topic}
                      </span>
                      <span
                        className="badge rounded-pill px-2 py-1"
                        style={{ backgroundColor: "rgba(11,57,55,0.78)", color: "#a9fa60" }}
                      >
                        <Clock size={11} className="me-1" />
                        {article.readTime}
                      </span>
                    </div>
                    <div className="card-body p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="small text-muted mb-2">
                          {article.authorName} &bull; {article.publishedAt}
                        </div>
                        <h3 className="h5 fw-bold mb-2" style={{ color: "#0b3937" }}>
                          {article.title}
                        </h3>
                        <p className="small text-muted mb-3" style={{ lineHeight: 1.6 }}>
                          {article.summary}
                        </p>
                      </div>
                      <div className="fw-bold small d-inline-flex align-items-center gap-1" style={{ color: "#0b3937" }}>
                        Read Article <ArrowRight size={14} />
                      </div>
                    </div>
                  </article>
                </Link>
              </div>
            ))}
          </div>

          {/* Newsletter + Free Prompt Starter Pack Capture */}
          <NewsletterCapture source="resources_hub" variant="banner" />
        </div>
      </main>
      <FooterThree />
    </>
  );
}
