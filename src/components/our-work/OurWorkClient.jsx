"use client";
import React, { useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import {
  CASE_STUDIES,
  CLIENT_TESTIMONIALS,
  CLIENT_TRUST_LOGOS,
  IMPACT_KPIS,
  WORK_SECTORS,
} from "@/data/our-work-data";
import { ArrowRight, Building2, Shield, Star } from "lucide-react";

export default function OurWorkClient() {
  const [selectedSector, setSelectedSector] = useState("All Sectors");

  const filteredCases =
    selectedSector === "All Sectors"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sector === selectedSector);

  return (
    <>
      <HeaderThree />
      <main>
        {/* KPI Hero Banner matching 03-our-work-impact-page.jpg */}
        <section
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(169,250,96,0.12), transparent 45%), #0b3937",
            color: "#ffffff",
            paddingTop: "135px",
            paddingBottom: "80px",
          }}
        >
          <div className="container">
            <div className="text-center mb-5">
              <span
                className="badge rounded-pill px-3 py-2 mb-3"
                style={{
                  backgroundColor: "rgba(169,250,96,0.15)",
                  color: "#a9fa60",
                  fontWeight: 700,
                }}
              >
                OUR WORK &amp; CLIENT IMPACT
              </span>
              <h1
                className="fw-bold mb-3"
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  textWrap: "balance",
                }}
              >
                Measurable AI Transformation. Real Client Outcomes.
              </h1>
              <p
                className="mx-auto mb-0"
                style={{ color: "#d2e9e3", maxWidth: "660px", fontSize: "17px" }}
              >
                Every training cohort, prompt library, and automation engagement is
                benchmarked around reclaimed employee time, governance compliance, and adoption.
              </p>
            </div>

            <div className="row g-3">
              {IMPACT_KPIS.map((kpi) => (
                <div key={kpi.id} className="col-6 col-lg-3">
                  <div
                    className="p-4 rounded-4 h-100"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      borderTop: "3px solid #a9fa60",
                      borderRight: "1px solid rgba(255,255,255,0.1)",
                      borderBottom: "1px solid rgba(255,255,255,0.1)",
                      borderLeft: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <div
                      className="h2 fw-bold mb-1"
                      style={{ color: "#a9fa60" }}
                    >
                      {kpi.value}
                    </div>
                    <div className="small" style={{ color: "#e4f2ef" }}>
                      {kpi.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sector Filter Pills & NDA Client Trust Bar */}
        <section className="py-4 bg-white border-bottom">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {WORK_SECTORS.map((sector) => {
                const active = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className="btn rounded-pill px-4 py-2 fw-semibold"
                    style={
                      active
                        ? {
                            backgroundColor: "#0b3937",
                            color: "#ffffff",
                            border: "1px solid #0b3937",
                          }
                        : {
                            backgroundColor: "#ffffff",
                            color: "#0b3937",
                            border: "1px solid #d2dfdc",
                          }
                    }
                  >
                    {sector}
                  </button>
                );
              })}
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-center gap-4 text-muted small pt-2">
              <span className="fw-semibold d-inline-flex align-items-center gap-1">
                <Shield size={15} style={{ color: "#0b3937" }} /> Trusted by UK &amp; Global Teams (NDA-Protected):
              </span>
              {CLIENT_TRUST_LOGOS.map((client) => (
                <span
                  key={client.id}
                  className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                  style={{ backgroundColor: "#f3f7f6", color: "#36504b", fontWeight: 600 }}
                >
                  <Building2 size={14} /> {client.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-5" style={{ backgroundColor: "#f7faf9" }}>
          <div className="container py-3">
            <div className="row g-4">
              {filteredCases.map((cs, idx) => (
                <div
                  key={cs.slug}
                  className={
                    selectedSector === "All Sectors" &&
                    filteredCases.length === 5 &&
                    idx === 0
                      ? "col-12"
                      : "col-lg-6"
                  }
                >
                  <div
                    className="card h-100 border-0 shadow-sm p-4 d-flex flex-column justify-content-between"
                    style={{ borderRadius: "18px", backgroundColor: "#ffffff" }}
                  >
                    <div>
                      <span
                        className="badge rounded-pill px-3 py-2 mb-3"
                        style={{
                          backgroundColor: "#e8fcdb",
                          color: "#0b3937",
                          fontWeight: 700,
                        }}
                      >
                        {cs.badge}
                      </span>

                      <h3 className="h4 fw-bold mb-3" style={{ color: "#0b3937" }}>
                        {cs.title}
                      </h3>

                      <div className="mb-3">
                        <div className="fw-bold small text-uppercase text-muted mb-1">
                          Challenge
                        </div>
                        <p className="small text-secondary mb-0">{cs.challenge[0]}</p>
                      </div>

                      <div className="mb-3">
                        <div className="fw-bold small text-uppercase text-muted mb-1">
                          Axonova Solution
                        </div>
                        <p className="small text-secondary mb-0">{cs.solution[0]}</p>
                      </div>

                      <div
                        className="p-3 rounded-3 mb-4"
                        style={{
                          backgroundColor: "#f2fce9",
                          border: "1px solid #b5ee82",
                          color: "#0b3937",
                          fontWeight: 700,
                          fontSize: "14px",
                        }}
                      >
                        Outcome: {cs.outcomes[0]}
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between pt-3 border-top">
                      <span className="small text-muted">{cs.clientMeta.timeline} engagement</span>
                      <Link
                        href={`/our-work/${cs.slug}`}
                        className="fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: "#0b3937" }}
                      >
                        Read Full Case Study <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Testimonials */}
        <section className="py-5 bg-white">
          <div className="container py-3">
            <div className="text-center mb-4">
              <h2 className="fw-bold" style={{ color: "#0b3937" }}>
                What Client Leaders Say
              </h2>
              <p className="text-muted">
                Verified outcomes from HR, Advisory, Legal, and Operations teams.
              </p>
            </div>
            <div className="row g-4">
              {CLIENT_TESTIMONIALS.map((t) => (
                <div key={t.id} className="col-md-6">
                  <div
                    className="p-4 rounded-4 h-100 border"
                    style={{ borderColor: "#dce6e3", backgroundColor: "#fbfdfc" }}
                  >
                    <div className="d-flex gap-1 mb-3">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={16}
                          fill="#a9fa60"
                          color="#3f7a18"
                        />
                      ))}
                    </div>
                    <p
                      className="mb-3"
                      style={{ color: "#1c3330", fontSize: "15.5px", fontStyle: "italic", lineHeight: 1.6 }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="fw-bold" style={{ color: "#0b3937", fontSize: "14px" }}>
                      {t.author}
                    </div>
                    <div className="small text-muted">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-5 p-4 p-md-5 rounded-4 text-center"
              style={{ backgroundColor: "#0b3937", color: "#ffffff" }}
            >
              <h3 className="fw-bold mb-2 text-white">
                Ready to Benchmark 2+ Hours Saved Daily Across Your Team?
              </h3>
              <p className="mb-4" style={{ color: "#cfe5df" }}>
                Start with a free AI Readiness Assessment or book a 20-minute Discovery Call.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link
                  href="/book"
                  className="btn fw-bold rounded-pill px-4 py-2"
                  style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                >
                  Book Consultation &rarr;
                </Link>
                <Link
                  href="/ai-readiness-assessment"
                  className="btn fw-semibold rounded-pill px-4 py-2 text-white"
                  style={{ border: "1px solid rgba(255,255,255,0.4)" }}
                >
                  Take AI Readiness Assessment
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterThree />
    </>
  );
}
