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
  GraduationCap,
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
        {/* Hero Section */}
        <section
          className="academy-hero"
          style={{
            background:
              "radial-gradient(circle at 82% 18%, rgba(169, 250, 96, 0.16), transparent 46%), radial-gradient(circle at 12% 85%, rgba(28, 122, 114, 0.25), transparent 42%), linear-gradient(135deg, #062220 0%, #0b3937 58%, #114b47 100%)",
            color: "#ffffff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-6">
                <div className="mb-3 mb-md-4">
                  <AcademyLogo variant="full" dark={true} height={74} priority={true} />
                </div>

                <h1
                  className="fw-bold mb-3"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(2rem, 3.8vw, 3.1rem)",
                    lineHeight: 1.12,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Practical AI Training.{" "}
                  <span style={{ color: "#a9fa60" }}>Certified Excellence.</span>
                </h1>

                <p
                  className="mb-4"
                  style={{
                    color: "#d4eae4",
                    fontSize: "clamp(15px, 1.4vw, 17px)",
                    lineHeight: 1.65,
                    maxWidth: "540px",
                  }}
                >
                  Role-based executive, HR, and operational AI courses delivered through
                  our dedicated online learning portal — featuring practical workplace
                  demos, progress tracking, live Zoom clinics, and completion certificates.
                </p>

                <div className="d-flex flex-column flex-sm-row flex-wrap gap-3 mb-4">
                  <a
                    href="#academy-catalog"
                    className="btn fw-bold rounded-pill d-inline-flex align-items-center justify-content-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #a9fa60 0%, #92ee3e 100%)",
                      color: "#0b3937",
                      fontSize: "15px",
                      height: "48px",
                      padding: "0 26px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 10px 24px rgba(169, 250, 96, 0.24)",
                    }}
                  >
                    Explore Courses <ArrowRight size={16} />
                  </a>
                  <Link
                    href="/book?session=strategy"
                    className="btn fw-bold rounded-pill d-inline-flex align-items-center justify-content-center"
                    style={{
                      border: "1px solid rgba(255,255,255,0.38)",
                      backgroundColor: "rgba(255,255,255,0.05)",
                      color: "#ffffff",
                      fontSize: "15px",
                      height: "48px",
                      padding: "0 26px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Corporate Teams
                  </Link>
                </div>

                <div
                  className="d-flex flex-wrap align-items-center"
                  style={{
                    color: "#b9d7d1",
                    fontSize: "13px",
                    columnGap: "18px",
                    rowGap: "8px",
                  }}
                >
                  <span className="d-inline-flex align-items-center gap-1">
                    <CheckCircle2 size={14} style={{ color: "#a9fa60" }} />
                    Trusted by 2,500+ professionals
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <Award size={14} style={{ color: "#a9fa60" }} />
                    CPD-style certificates
                  </span>
                  <a
                    href={buildThinkificUrl("/", "academy_hero_portal_link")}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#a9fa60",
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    academy.axonovaconsulting.co.uk
                  </a>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="position-relative pb-2 pb-md-3">
                  {/* Outer Studio Glass Bezel */}
                  <div
                    className="p-2 p-sm-3 rounded-4 position-relative"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)",
                      border: "1px solid rgba(169, 250, 96, 0.28)",
                      boxShadow: "0 28px 65px rgba(3, 18, 17, 0.48)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    {/* Inner Dark Learning Portal Chrome */}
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
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          <div className="d-flex align-items-center gap-1 flex-shrink-0" aria-hidden="true">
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
                            className="px-2 py-1 rounded-pill text-truncate"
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
                          className="px-2 py-1 rounded-pill fw-bold d-none d-sm-inline-flex align-items-center gap-1 flex-shrink-0"
                          style={{
                            backgroundColor: "rgba(169,250,96,0.16)",
                            color: "#a9fa60",
                            fontSize: "10.5px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          ACADEMY PORTAL
                        </span>
                      </div>

                      {/* Course Player Split Stage */}
                      <div className="p-2 p-sm-3">
                        <div className="row g-2 g-sm-3 align-items-stretch">
                          {/* Main Course Video Slide Canvas */}
                          <div className="col-sm-7">
                            <div
                              className="h-100 rounded-3 p-3 d-flex flex-column justify-content-between position-relative overflow-hidden"
                              style={{
                                background:
                                  "linear-gradient(145deg, #ffffff 0%, #ebf5f1 100%)",
                                color: "#0b3937",
                                minHeight: "215px",
                                boxShadow: "inset 0 0 0 1px rgba(11,57,55,0.08)",
                              }}
                            >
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
                                    fontSize: "16px",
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
                    className="d-inline-flex align-items-center gap-3 px-3 py-2 rounded-4 mx-2 mx-sm-3"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#0b3937",
                      position: "relative",
                      marginTop: "-18px",
                      border: "1px solid #d5e4df",
                      boxShadow: "0 18px 40px rgba(4, 22, 20, 0.34)",
                    }}
                  >
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "36px",
                        height: "36px",
                        backgroundColor: "#e8fad4",
                      }}
                    >
                      <Award size={19} style={{ color: "#5fa029" }} />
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
            <div className="row g-2 g-md-3 mt-4 mt-lg-5 pt-2">
              {ACADEMY_STATS.map((stat) => (
                <div key={stat.label} className="col-6 col-md-3">
                  <div
                    className="p-3 p-md-4 rounded-4 h-100"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(169,250,96,0.18)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <div
                      className="fw-bold mb-1"
                      style={{ color: "#a9fa60", fontSize: "clamp(1.2rem, 2vw, 1.55rem)" }}
                    >
                      {stat.value}
                    </div>
                    <div className="small" style={{ color: "#d4ebe6", lineHeight: 1.35 }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Course Catalog Section */}
        <section
          id="academy-catalog"
          className="py-5"
          style={{ backgroundColor: "#f6faf8", scrollMarginTop: "92px" }}
        >
          <div className="container py-2 py-md-4">
            <div className="text-center mb-4">
              <span
                className="text-uppercase fw-bold"
                style={{
                  color: "#4e706a",
                  letterSpacing: "1.5px",
                  fontSize: "11.5px",
                }}
              >
                Accredited Courses, Webinars &amp; Memberships
              </span>
              <h2
                className="fw-bold mt-2 mb-2"
                style={{
                  color: "#0b3937",
                  fontSize: "clamp(1.65rem, 3vw, 2.3rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Choose Your Learning Track
              </h2>
              <p className="text-muted small mx-auto mb-0" style={{ maxWidth: "560px" }}>
                Practical, UK-compliant AI training crafted for immediate application across HR, leadership, and operations.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="d-flex justify-content-center mb-4 mb-md-5">
              <div
                className="d-inline-flex flex-wrap justify-content-center gap-2 p-1 rounded-4"
                style={{
                  backgroundColor: "#e8efec",
                  border: "1px solid #d5e3de",
                }}
              >
                {ACADEMY_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className="btn btn-sm rounded-pill fw-semibold border-0"
                      style={{
                        height: "36px",
                        padding: "0 16px",
                        fontSize: "13px",
                        whiteSpace: "nowrap",
                        ...(isActive
                          ? {
                              backgroundColor: "#0b3937",
                              color: "#a9fa60",
                              boxShadow: "0 4px 12px rgba(11, 57, 55, 0.16)",
                            }
                          : {
                              backgroundColor: "transparent",
                              color: "#2c4c46",
                            }),
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Course Cards Grid */}
            <div className="row g-4">
              {filteredCourses.map((course) => {
                const targetUrl = buildThinkificUrl(course.thinkificPath, course.slug);
                return (
                  <div key={course.id} className="col-lg-4 col-md-6">
                    <div
                      className="card h-100 border-0 overflow-hidden d-flex flex-column justify-content-between"
                      style={{
                        borderRadius: "18px",
                        border: course.featured
                          ? "1.5px solid #80c944"
                          : "1px solid #dce7e3",
                        backgroundColor: "#ffffff",
                        boxShadow: course.featured
                          ? "0 16px 36px rgba(11, 57, 55, 0.09)"
                          : "0 8px 24px rgba(11, 57, 55, 0.04)",
                      }}
                    >
                      {/* Subtle top accent rule on featured courses */}
                      <div
                        style={{
                          height: "4px",
                          background: course.featured
                            ? "linear-gradient(90deg, #0b3937 0%, #8de83c 100%)"
                            : "linear-gradient(90deg, #dce8e4 0%, #edf4f2 100%)",
                        }}
                      />

                      <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                        <div>
                          <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                            <h4
                              className="fw-bold mb-0"
                              style={{
                                color: "#0b3937",
                                fontSize: "19px",
                                lineHeight: 1.28,
                              }}
                            >
                              {course.title}
                            </h4>
                            {course.featured && (
                              <span
                                className="flex-shrink-0 px-2 py-1 rounded-pill fw-bold"
                                style={{
                                  backgroundColor: "#0b3937",
                                  color: "#a9fa60",
                                  fontSize: "10px",
                                  letterSpacing: "0.4px",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                Popular
                              </span>
                            )}
                          </div>

                          <p
                            className="text-muted mb-3"
                            style={{ fontSize: "13.5px", lineHeight: 1.55 }}
                          >
                            {course.subtitle}
                          </p>

                          {/* Clean Structured Course Meta Strip */}
                          <div
                            className="d-flex flex-wrap align-items-center gap-3 px-3 py-2 rounded-3 mb-3"
                            style={{
                              backgroundColor: "#f6faf8",
                              border: "1px solid #e4eeea",
                              color: "#3e5d57",
                              fontSize: "12.5px",
                            }}
                          >
                            <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                              <Layers size={13} style={{ color: "#0b3937" }} />{" "}
                              {course.modulesCount}{" "}
                              {course.modulesCount === 1 ? "Session" : "Modules"}
                            </span>
                            <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                              <Clock size={13} style={{ color: "#0b3937" }} />{" "}
                              {course.duration}
                            </span>
                            {course.level && (
                              <span className="d-inline-flex align-items-center gap-1 text-muted">
                                <GraduationCap size={13} style={{ color: "#4e706a" }} />{" "}
                                {course.level}
                              </span>
                            )}
                          </div>

                          <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                            {course.outcomes.map((outcome, idx) => (
                              <li
                                key={idx}
                                className="d-flex align-items-start gap-2"
                                style={{ color: "#2d4340", fontSize: "13px", lineHeight: 1.48 }}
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

                        <div className="pt-3 border-top" style={{ borderColor: "#ebf2ef" }}>
                          <div className="d-flex align-items-baseline justify-content-between gap-2 mb-3">
                            <div className="d-flex align-items-baseline gap-1">
                              <span
                                className="fw-bold mb-0"
                                style={{
                                  color: "#0b3937",
                                  fontSize: "21px",
                                  lineHeight: 1.1,
                                  fontVariantNumeric: "tabular-nums",
                                }}
                              >
                                &pound;{course.priceGbp}
                              </span>
                              {course.priceSuffix && (
                                <span
                                  className="text-muted fw-semibold"
                                  style={{ fontSize: "12.5px" }}
                                >
                                  {course.priceSuffix}
                                </span>
                              )}
                            </div>
                            <span
                              className="fw-semibold"
                              style={{ fontSize: "11.5px", color: "#5d7a74" }}
                            >
                              GBP &bull; Instant Portal Access
                            </span>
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
                            className="btn w-100 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                            style={{
                              height: "44px",
                              borderRadius: "10px",
                              fontSize: "14px",
                              whiteSpace: "nowrap",
                              ...(course.featured
                                ? {
                                    backgroundColor: "#a9fa60",
                                    color: "#0b3937",
                                  }
                                : {
                                    backgroundColor: "#0b3937",
                                    color: "#ffffff",
                                  }),
                            }}
                          >
                            Enrol Now <ExternalLink size={15} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Learning Portal & Corporate B2B Band */}
        <section className="py-5 bg-white">
          <div className="container py-2 py-md-4">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-7">
                <div className="mb-3">
                  <AcademyLogo variant="full" dark={false} height={60} />
                </div>
                <h3
                  className="fw-bold mb-3"
                  style={{
                    color: "#0b3937",
                    fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)",
                    lineHeight: 1.25,
                  }}
                >
                  Built for Seamless Learner Progress, Live Webinars &amp; Team Rollouts
                </h3>
                <p className="text-muted mb-4" style={{ lineHeight: 1.65, fontSize: "15.5px" }}>
                  Every course connects directly to your Axonova AI Academy portal,
                  giving individual learners and corporate cohorts instant registration,
                  secure GBP checkout, live Zoom webinars, community discussions, and
                  verifiable completion certificates.
                </p>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div
                      className="p-3 rounded-4 h-100"
                      style={{
                        backgroundColor: "#f6faf8",
                        border: "1px solid #e1ece8",
                      }}
                    >
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-3 mb-2"
                        style={{
                          width: "36px",
                          height: "36px",
                          backgroundColor: "#0b3937",
                          color: "#a9fa60",
                        }}
                      >
                        <Video size={17} />
                      </span>
                      <h6 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
                        Live Zoom Webinars &amp; Cohorts
                      </h6>
                      <p className="small text-muted mb-0">
                        Interactive clinics with calendar reminders and HD replays.
                      </p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div
                      className="p-3 rounded-4 h-100"
                      style={{
                        backgroundColor: "#f6faf8",
                        border: "1px solid #e1ece8",
                      }}
                    >
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-3 mb-2"
                        style={{
                          width: "36px",
                          height: "36px",
                          backgroundColor: "#0b3937",
                          color: "#a9fa60",
                        }}
                      >
                        <ShieldCheck size={17} />
                      </span>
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
                  style={{
                    background: "linear-gradient(145deg, #072826 0%, #0b3937 100%)",
                    color: "#ffffff",
                    boxShadow: "0 20px 48px rgba(11, 57, 55, 0.16)",
                  }}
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
                  <p className="small mb-4" style={{ color: "#d4ebe6", lineHeight: 1.65 }}>
                    Combine self-paced Academy seats with bespoke live workshops
                    tailored to HR, Finance, Legal, and Operations.
                  </p>
                  <div className="d-flex flex-column gap-2">
                    <Link
                      href="/book?session=strategy"
                      className="btn fw-bold rounded-pill d-inline-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: "#a9fa60",
                        color: "#0b3937",
                        height: "46px",
                        fontSize: "14px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Request Cohort Quote <ArrowRight size={15} />
                    </Link>
                    <Link
                      href="/shop"
                      className="btn fw-semibold rounded-pill d-inline-flex align-items-center justify-content-center text-white"
                      style={{
                        border: "1px solid rgba(255,255,255,0.35)",
                        height: "44px",
                        fontSize: "13.5px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Browse Team Prompt Packs &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <style jsx>{`
          .academy-hero {
            padding-top: 108px;
            padding-bottom: 56px;
          }
          @media (min-width: 992px) {
            .academy-hero {
              padding-top: 132px;
              padding-bottom: 84px;
            }
          }
        `}</style>
      </main>
      <FooterThree />
    </>
  );
}
