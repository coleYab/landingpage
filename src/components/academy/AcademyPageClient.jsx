"use client";
import React, { useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import AcademyLogo from "./AcademyLogo";
import {
  ACADEMY_CATEGORIES,
  ACADEMY_COURSES,
  ACADEMY_STATS,
  buildThinkificUrl,
} from "@/data/academy-data";
import { trackThinkificOutbound } from "@/lib/analytics";
import {
  Award,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Play,
  ShieldCheck,
  Users,
  Video,
  Volume2,
} from "lucide-react";

const HERO_PREVIEW_MODULES = [
  {
    id: 1,
    number: "Module 1",
    shortTitle: "AI Foundations",
    title: "Structured Prompting for Business Teams",
    duration: "09:40",
    totalDuration: "14:20",
    progress: 100,
    completed: true,
    steps: ["Role Context", "Guardrails", "Verified Draft"],
  },
  {
    id: 2,
    number: "Module 2",
    shortTitle: "HR & People Ops",
    title: "Role-Specific Workflows & Hiring Rubrics",
    duration: "14:10",
    totalDuration: "16:45",
    progress: 100,
    completed: true,
    steps: ["Briefing Input", "Bias Check", "Team Rubric"],
  },
  {
    id: 3,
    number: "Module 3",
    shortTitle: "UK GDPR & Governance",
    title: "AI Implementation & UK GDPR Framework",
    duration: "12:45",
    totalDuration: "18:20",
    progress: 68,
    completed: false,
    steps: ["Data Boundaries", "Policy Controls", "Audit Output"],
  },
];

export default function AcademyPageClient({ initialCourses = ACADEMY_COURSES }) {
  const courses = Array.isArray(initialCourses) ? initialCourses : ACADEMY_COURSES;
  const [activeCategory, setActiveCategory] = useState("all");
  const [activePreviewModuleId, setActivePreviewModuleId] = useState(3);
  const activePreviewModule =
    HERO_PREVIEW_MODULES.find((m) => m.id === activePreviewModuleId) ||
    HERO_PREVIEW_MODULES[2];

  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((c) => (c.tracks || []).includes(activeCategory));

  return (
    <>
      <HeaderThree />
      <main>
        {/* Hero Section matching 01-academy-london-page.jpg */}
        <section
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(169, 250, 96, 0.14), transparent 45%), linear-gradient(135deg, #072826 0%, #0b3937 60%, #104946 100%)",
            color: "#ffffff",
            paddingTop: "135px",
            paddingBottom: "88px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="container position-relative">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <AcademyLogo variant="crest" dark={true} size={62} />
                  <div>
                    <div
                      className="fw-bold"
                      style={{
                        fontSize: "15px",
                        letterSpacing: "1.2px",
                        color: "#ffffff",
                      }}
                    >
                      AXONOVA AI ACADEMY
                      <br />
                      OF LONDON
                    </div>
                    <div
                      className="d-flex align-items-center gap-2 mt-1"
                      style={{ fontSize: "12px", color: "#a9fa60", fontWeight: 700 }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          backgroundColor: "#a9fa60",
                        }}
                      />
                      LONDON, UK &bull; THINKIFIC PORTAL
                    </div>
                  </div>
                </div>

                <h1
                  className="fw-bold mb-3"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(2rem, 4vw, 3.15rem)",
                    lineHeight: 1.12,
                  }}
                >
                  Practical AI Training.{" "}
                  <span style={{ color: "#a9fa60" }}>Certified Excellence.</span>
                </h1>

                <p
                  className="mb-4"
                  style={{
                    color: "#d6eae5",
                    fontSize: "17px",
                    lineHeight: 1.65,
                    maxWidth: "540px",
                  }}
                >
                  Role-based executive, HR, and operational AI courses delivered through
                  our dedicated Thinkific learning portal — with real workplace demos,
                  progress monitoring, live Zoom clinics, and completion certificates.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4">
                  <a
                    href="#academy-catalog"
                    className="btn fw-bold rounded-pill px-4 py-3"
                    style={{
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                      fontSize: "15px",
                    }}
                  >
                    Explore Courses
                  </a>
                  <Link
                    href="/book?session=strategy"
                    className="btn fw-bold rounded-pill px-4 py-3"
                    style={{
                      border: "1px solid rgba(255,255,255,0.4)",
                      color: "#ffffff",
                      fontSize: "15px",
                    }}
                  >
                    Corporate Teams
                  </Link>
                </div>

                <div
                  className="d-flex flex-wrap align-items-center gap-3 small"
                  style={{ color: "#b9d7d1" }}
                >
                  <span>Trusted by 2,500+ professionals</span>
                  <span>&bull;</span>
                  <span>CPD-style certificates</span>
                  <span>&bull;</span>
                  <a
                    href={buildThinkificUrl("/", "academy_hero_portal_link")}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#a9fa60", textDecoration: "underline" }}
                  >
                    academy.axonovaconsulting.co.uk
                  </a>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="position-relative pb-3">
                  {/* Outer Studio Glass Bezel */}
                  <div
                    className="p-2 p-sm-3 rounded-4 position-relative"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)",
                      border: "1px solid rgba(169, 250, 96, 0.3)",
                      boxShadow: "0 32px 70px rgba(3, 18, 17, 0.48)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    {/* Inner Dark Thinkific Portal Chrome */}
                    <div
                      className="rounded-3 overflow-hidden"
                      style={{
                        background:
                          "linear-gradient(160deg, #0c2628 0%, #07191a 100%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {/* Portal Top Bar */}
                      <div
                        className="d-flex align-items-center justify-content-between px-3 py-2"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.04)",
                          borderBottom: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        <div className="d-flex align-items-center gap-2">
                          <div className="d-flex align-items-center gap-1" aria-hidden="true">
                            <span
                              style={{
                                width: "8px",
                                height: "8px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.28)",
                              }}
                            />
                            <span
                              style={{
                                width: "8px",
                                height: "8px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.28)",
                              }}
                            />
                            <span
                              style={{
                                width: "8px",
                                height: "8px",
                                borderRadius: "50%",
                                backgroundColor: "#a9fa60",
                              }}
                            />
                          </div>
                          <span
                            className="px-2 py-1 rounded-pill"
                            style={{
                              backgroundColor: "rgba(255,255,255,0.07)",
                              color: "#cfe7e2",
                              fontSize: "10.5px",
                              letterSpacing: "0.2px",
                            }}
                          >
                            academy.axonovaconsulting.co.uk
                          </span>
                        </div>

                        <span
                          className="px-2 py-1 rounded-pill fw-bold d-none d-sm-inline-flex align-items-center gap-1"
                          style={{
                            backgroundColor: "rgba(169,250,96,0.16)",
                            color: "#a9fa60",
                            fontSize: "10.5px",
                          }}
                        >
                          THINKIFIC PORTAL
                        </span>
                      </div>

                      {/* Course Player Split Stage */}
                      <div className="p-3">
                        <div className="row g-3 align-items-stretch">
                          {/* Main Course Video Slide Canvas */}
                          <div className="col-sm-7">
                            <div
                              className="h-100 rounded-3 p-3 d-flex flex-column justify-content-between position-relative overflow-hidden"
                              style={{
                                background:
                                  "linear-gradient(145deg, #ffffff 0%, #ebf5f1 100%)",
                                color: "#0b3937",
                                minHeight: "225px",
                                boxShadow: "inset 0 0 0 1px rgba(11,57,55,0.08)",
                              }}
                            >
                              {/* Subtle Geometric Chevron Watermark */}
                              <div
                                aria-hidden="true"
                                style={{
                                  position: "absolute",
                                  right: "-18px",
                                  bottom: "-18px",
                                  width: "110px",
                                  height: "110px",
                                  borderRadius: "20px",
                                  background:
                                    "linear-gradient(135deg, rgba(169,250,96,0.28), rgba(11,57,55,0.06))",
                                  transform: "rotate(22deg)",
                                }}
                              />

                              <div className="position-relative z-1">
                                <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                                  <span
                                    className="px-2 py-1 rounded-pill fw-bold text-uppercase"
                                    style={{
                                      backgroundColor: "#e4f6d6",
                                      color: "#0b3937",
                                      fontSize: "10px",
                                      letterSpacing: "0.7px",
                                    }}
                                  >
                                    {activePreviewModule.number} &bull; Video Lab
                                  </span>
                                  <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-circle"
                                    style={{
                                      width: "36px",
                                      height: "36px",
                                      backgroundColor: "#0b3937",
                                      color: "#a9fa60",
                                      boxShadow: "0 8px 18px rgba(11,57,55,0.28)",
                                    }}
                                    aria-hidden="true"
                                  >
                                    <Play size={15} fill="#a9fa60" />
                                  </span>
                                </div>

                                <h5
                                  className="fw-bold mb-2"
                                  style={{
                                    color: "#0b3937",
                                    fontSize: "16.5px",
                                    lineHeight: 1.25,
                                  }}
                                >
                                  {activePreviewModule.title}
                                </h5>
                                <div
                                  className="small mb-3"
                                  style={{ color: "#4e6a65", fontSize: "12px" }}
                                >
                                  Interactive demonstration &bull; Downloadable prompt workbook
                                </div>
                              </div>

                              {/* 3-Step Visual Workflow Graphic */}
                              <div className="position-relative z-1 d-flex align-items-center gap-1 flex-wrap">
                                {activePreviewModule.steps.map((step, sIdx) => (
                                  <React.Fragment key={step}>
                                    <span
                                      className="px-2 py-1 rounded-2 fw-semibold"
                                      style={{
                                        backgroundColor: "#ffffff",
                                        border: "1px solid #cfe0db",
                                        color: "#0b3937",
                                        fontSize: "10.5px",
                                        boxShadow: "0 2px 5px rgba(11,57,55,0.05)",
                                      }}
                                    >
                                      {sIdx + 1}. {step}
                                    </span>
                                    {sIdx < activePreviewModule.steps.length - 1 && (
                                      <span
                                        style={{ color: "#5e9e2b", fontSize: "11px", fontWeight: 700 }}
                                        aria-hidden="true"
                                      >
                                        &rarr;
                                      </span>
                                    )}
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Right Faculty & Curriculum Selector */}
                          <div className="col-sm-5 d-flex flex-column gap-2">
                            <div
                              className="p-2 px-3 rounded-3 d-flex align-items-center gap-2"
                              style={{
                                backgroundColor: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                              }}
                            >
                              <span
                                className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                style={{
                                  width: "34px",
                                  height: "34px",
                                  backgroundColor: "rgba(169,250,96,0.16)",
                                  color: "#a9fa60",
                                }}
                              >
                                <Users size={16} />
                              </span>
                              <div className="min-w-0">
                                <div
                                  className="fw-bold text-white"
                                  style={{ fontSize: "12.5px", lineHeight: 1.2 }}
                                >
                                  Axonova Faculty
                                </div>
                                <div style={{ fontSize: "10.5px", color: "#a8c9c2" }}>
                                  London Practitioners &bull; Live Clinics
                                </div>
                              </div>
                            </div>

                            <div className="d-flex flex-column gap-1 flex-grow-1 justify-content-between">
                              {HERO_PREVIEW_MODULES.map((mod) => {
                                const selected = mod.id === activePreviewModuleId;
                                return (
                                  <button
                                    key={mod.id}
                                    type="button"
                                    onClick={() => setActivePreviewModuleId(mod.id)}
                                    className="text-start px-2 py-2 rounded-3 d-flex align-items-center justify-content-between gap-2"
                                    style={{
                                      backgroundColor: selected
                                        ? "rgba(169, 250, 96, 0.14)"
                                        : "rgba(255, 255, 255, 0.04)",
                                      border: selected
                                        ? "1px solid rgba(169, 250, 96, 0.6)"
                                        : "1px solid rgba(255, 255, 255, 0.08)",
                                      color: "#ffffff",
                                      cursor: "pointer",
                                      transition: "all 0.18s ease",
                                    }}
                                  >
                                    <div className="min-w-0">
                                      <div
                                        className="fw-bold"
                                        style={{
                                          fontSize: "11.5px",
                                          color: selected ? "#a9fa60" : "#ffffff",
                                          lineHeight: 1.2,
                                        }}
                                      >
                                        {mod.number}: {mod.shortTitle}
                                      </div>
                                      <div style={{ fontSize: "10px", color: "#9ebfb8" }}>
                                        {mod.totalDuration} lab
                                      </div>
                                    </div>
                                    {mod.completed ? (
                                      <CheckCircle2
                                        size={14}
                                        style={{ color: "#a9fa60", flexShrink: 0 }}
                                      />
                                    ) : (
                                      <span
                                        className="rounded-pill px-2 py-0 fw-bold"
                                        style={{
                                          backgroundColor: "#a9fa60",
                                          color: "#0b3937",
                                          fontSize: "9.5px",
                                        }}
                                      >
                                        LIVE
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Player Scrubber Footer Bar */}
                        <div
                          className="mt-3 pt-2 d-flex align-items-center gap-3"
                          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
                        >
                          <div className="d-flex align-items-center gap-2" style={{ color: "#a9fa60" }}>
                            <Play size={13} fill="#a9fa60" />
                            <Volume2 size={14} style={{ color: "#b7d6d0" }} />
                          </div>
                          <div
                            className="flex-grow-1 rounded-pill position-relative"
                            style={{ height: "6px", backgroundColor: "rgba(255,255,255,0.14)" }}
                          >
                            <div
                              className="rounded-pill"
                              style={{
                                width: `${activePreviewModule.progress}%`,
                                height: "6px",
                                background:
                                  "linear-gradient(90deg, #86e63c 0%, #a9fa60 100%)",
                                transition: "width 0.25s ease",
                              }}
                            />
                          </div>
                          <div
                            className="d-flex align-items-center gap-2"
                            style={{ fontSize: "11px", color: "#cfe5df", whiteSpace: "nowrap" }}
                          >
                            <span>
                              {activePreviewModule.duration} / {activePreviewModule.totalDuration}
                            </span>
                            <span style={{ color: "#a9fa60", fontWeight: 700 }}>
                              {activePreviewModule.progress}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Verified AI Certificate Elevated Card */}
                  <div
                    className="d-inline-flex align-items-center gap-3 px-3 py-2 rounded-4"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#0b3937",
                      position: "relative",
                      marginTop: "-22px",
                      marginLeft: "20px",
                      border: "1px solid #d5e4df",
                      boxShadow: "0 18px 40px rgba(4, 22, 20, 0.34)",
                    }}
                  >
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "38px",
                        height: "38px",
                        backgroundColor: "#e8fad4",
                      }}
                    >
                      <Award size={20} style={{ color: "#5fa029" }} />
                    </span>
                    <div>
                      <div className="fw-bold" style={{ fontSize: "13px", lineHeight: 1.2 }}>
                        Verified AI Certificate
                      </div>
                      <div className="text-muted" style={{ fontSize: "11px" }}>
                        Axonova AI Academy of London &bull; Auto-issued
                      </div>
                    </div>
                    <span
                      className="badge rounded-pill ms-1 d-none d-sm-inline-block"
                      style={{
                        backgroundColor: "#0b3937",
                        color: "#a9fa60",
                        fontSize: "10px",
                        padding: "4px 8px",
                      }}
                    >
                      CPD Style
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="row g-3 mt-5 pt-2">
              {ACADEMY_STATS.map((stat) => (
                <div key={stat.label} className="col-6 col-md-3">
                  <div
                    className="p-3 rounded-3 h-100"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(169,250,96,0.18)",
                    }}
                  >
                    <div className="h4 fw-bold mb-1" style={{ color: "#a9fa60" }}>
                      {stat.value}
                    </div>
                    <div className="small" style={{ color: "#d4ebe6" }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Course Catalog Section */}
        <section id="academy-catalog" className="py-5" style={{ backgroundColor: "#f7faf9" }}>
          <div className="container py-4">
            <div className="text-center mb-4 pb-2">
              <span
                className="text-uppercase fw-bold small"
                style={{ color: "#4e706a", letterSpacing: "1.5px" }}
              >
                Accredited Courses, Webinars &amp; Memberships
              </span>
              <h2 className="fw-bold mt-2 mb-0" style={{ color: "#0b3937" }}>
                Choose Your Learning Track
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3 mb-5">
              {ACADEMY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className="btn rounded-pill px-4 py-2 fw-semibold"
                    style={
                      isActive
                        ? {
                            backgroundColor: "#0b3937",
                            color: "#ffffff",
                            border: "1px solid #0b3937",
                          }
                        : {
                            backgroundColor: "#ffffff",
                            color: "#0b3937",
                            border: "1px solid #cfe0db",
                          }
                    }
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Course Cards Grid */}
            <div className="row g-4">
              {filteredCourses.map((course) => {
                const targetUrl = buildThinkificUrl(course.thinkificPath, course.slug);
                return (
                  <div key={course.id} className="col-lg-4 col-md-6">
                    <div
                      className="card h-100 border-0 shadow-sm p-4 d-flex flex-column justify-content-between"
                      style={{
                        borderRadius: "18px",
                        border: course.featured
                          ? "2px solid #80bb4c"
                          : "1px solid #dfe8e5",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <div>
                        <span
                          className="badge rounded-pill px-3 py-2 mb-3"
                          style={
                            course.badgeTone === "accent"
                              ? { backgroundColor: "#e6fbcf", color: "#0b3937", fontWeight: 700 }
                              : { backgroundColor: "#eef3f2", color: "#3d5652", fontWeight: 600 }
                          }
                        >
                          {course.badge}
                        </span>

                        <h4 className="fw-bold mb-2" style={{ color: "#0b3937", lineHeight: 1.25 }}>
                          {course.title}
                        </h4>
                        <p className="text-muted small mb-3" style={{ lineHeight: 1.55 }}>
                          {course.subtitle}
                        </p>

                        <div
                          className="d-flex flex-wrap gap-3 small mb-3 pb-3 border-bottom"
                          style={{ color: "#4e6a65" }}
                        >
                          <span className="d-inline-flex align-items-center gap-1">
                            <Layers size={14} /> {course.modulesCount}{" "}
                            {course.modulesCount === 1 ? "Session" : "Modules"}
                          </span>
                          <span className="d-inline-flex align-items-center gap-1">
                            <Clock size={14} /> {course.duration}
                          </span>
                        </div>

                        <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                          {course.outcomes.map((outcome, idx) => (
                            <li
                              key={idx}
                              className="d-flex align-items-start gap-2 small"
                              style={{ color: "#2d4340" }}
                            >
                              <CheckCircle2
                                size={15}
                                style={{ color: "#68a832", flexShrink: 0, marginTop: "2px" }}
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="d-flex align-items-baseline gap-1 mb-3">
                          <span className="h3 fw-bold mb-0" style={{ color: "#0b3937" }}>
                            &pound;{course.priceGbp}
                          </span>
                          {course.priceSuffix && (
                            <span className="text-muted small">{course.priceSuffix}</span>
                          )}
                          <span className="ms-auto small text-muted">GBP on Thinkific</span>
                        </div>

                        <a
                          href={targetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackThinkificOutbound({
                              courseSlug: course.slug,
                              courseTitle: course.title,
                              priceGbp: course.priceGbp,
                            })
                          }
                          className="btn w-100 fw-bold d-inline-flex align-items-center justify-content-center gap-2 py-2"
                          style={
                            course.featured
                              ? {
                                  backgroundColor: "#a9fa60",
                                  color: "#0b3937",
                                  borderRadius: "10px",
                                }
                              : {
                                  backgroundColor: "#0b3937",
                                  color: "#ffffff",
                                  borderRadius: "10px",
                                }
                          }
                        >
                          Enrol on Thinkific <ExternalLink size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Thinkific Ecosystem & Corporate B2B Band */}
        <section className="py-5 bg-white">
          <div className="container py-3">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <div className="mb-3">
                  <AcademyLogo variant="horizontal" dark={false} />
                </div>
                <h3 className="fw-bold mb-3" style={{ color: "#0b3937" }}>
                  Built on Thinkific for Seamless Learner Progress, Webinars &amp; Team Rollouts
                </h3>
                <p className="text-muted mb-4" style={{ lineHeight: 1.65 }}>
                  Every course card connects straight to your Thinkific Academy portal,
                  giving individual learners and corporate cohorts instant registration,
                  GBP TCommerce checkout, live Zoom webinars, community discussions, and
                  verifiable completion certificates.
                </p>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 border bg-light h-100">
                      <Video size={18} style={{ color: "#0b3937" }} className="mb-2" />
                      <h6 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
                        Live Zoom Webinars &amp; Cohorts
                      </h6>
                      <p className="small text-muted mb-0">
                        Interactive clinics with calendar reminders and HD replays.
                      </p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 border bg-light h-100">
                      <ShieldCheck size={18} style={{ color: "#0b3937" }} className="mb-2" />
                      <h6 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
                        B2B Group Enrolments
                      </h6>
                      <p className="small text-muted mb-0">
                        Need multi-seat invoicing or tailored team workshops? Book a call.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div
                  className="p-4 p-md-5 rounded-4"
                  style={{ backgroundColor: "#0b3937", color: "#ffffff" }}
                >
                  <span
                    className="badge rounded-pill px-3 py-1 mb-3"
                    style={{ backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }}
                  >
                    Corporate Training &amp; Group Seats
                  </span>
                  <h4 className="fw-bold mb-3 text-white">
                    Upskilling 10 to 500+ Staff?
                  </h4>
                  <p className="small mb-4" style={{ color: "#d4ebe6", lineHeight: 1.6 }}>
                    Combine Thinkific self-paced Academy seats with bespoke live workshops
                    tailored to HR, Finance, Legal, and Operations.
                  </p>
                  <div className="d-flex flex-column gap-2">
                    <Link
                      href="/book?session=strategy"
                      className="btn fw-bold rounded-pill py-2 d-inline-flex align-items-center justify-content-center gap-2"
                      style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                    >
                      Request Corporate Cohort Quote <ArrowRight size={16} />
                    </Link>
                    <Link
                      href="/shop"
                      className="btn fw-semibold rounded-pill py-2 text-white"
                      style={{ border: "1px solid rgba(255,255,255,0.35)" }}
                    >
                      Or Browse Team Prompt Libraries &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterThree />
    </>
  );
}
