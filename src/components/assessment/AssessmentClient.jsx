"use client";
import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import BreadcrumbTwo from "@/common/breadcrumbs/breadcrumb-2";
import {
  ASSESSMENT_QUESTIONS,
  ASSESSMENT_SCORES,
  computeAssessmentBreakdown,
} from "@/data/assessment-data";
import { ACADEMY_COURSES, buildThinkificUrl } from "@/data/academy-data";
import { getShopProductBySlug } from "@/data/shop-data";
import { trackAssessmentComplete } from "@/lib/analytics";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Download,
  ExternalLink,
  Info,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  User,
} from "lucide-react";
import { toast } from "react-toastify";

const BRAND_COLOR = "#0b3937";

function TabButton({
  isActive,
  onClick,
  label,
  count,
  completed,
  disabled,
  isResultTab,
  isStartTab,
  isIntroTab,
}) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className="btn btn-link text-decoration-none rounded-0 px-3 py-3 d-none d-md-flex align-items-center flex-shrink-0"
      style={{
        borderBottom: isActive ? `3px solid ${BRAND_COLOR}` : "3px solid transparent",
        color: disabled ? "#adb5bd" : isActive ? BRAND_COLOR : "#556c68",
        fontWeight: isActive ? 700 : 500,
        backgroundColor: isActive ? "rgba(11, 57, 55, 0.05)" : "transparent",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      <div
        className="rounded-circle d-flex align-items-center justify-content-center me-2"
        style={{
          width: "24px",
          height: "24px",
          fontSize: "0.75rem",
          backgroundColor:
            completed || isResultTab || isStartTab || isIntroTab
              ? BRAND_COLOR
              : "#e9ecef",
          color:
            completed || isResultTab || isStartTab || isIntroTab
              ? "#fff"
              : "#6c757d",
          opacity: disabled ? 0.5 : 1,
        }}
      >
        {isStartTab ? (
          <User size={13} />
        ) : isIntroTab ? (
          <Info size={13} />
        ) : isResultTab ? (
          <BarChart3 size={13} />
        ) : completed ? (
          <CheckCircle2 size={13} />
        ) : (
          count
        )}
      </div>
      <span className="text-nowrap">{label}</span>
    </button>
  );
}

function ScoreRing({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="position-relative d-inline-flex align-items-center justify-content-center" style={{ width: "136px", height: "136px" }}>
      <svg width="136" height="136" viewBox="0 0 136 136">
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="#e5efec"
          strokeWidth="12"
        />
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="#a9fa60"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 68 68)"
        />
        <circle
          cx="68"
          cy="68"
          r="46"
          fill="none"
          stroke="#0b3937"
          strokeWidth="2.5"
        />
      </svg>
      <div className="position-absolute text-center">
        <div className="h2 fw-bold mb-0" style={{ color: "#0b3937", lineHeight: 1 }}>
          {score}
        </div>
        <div className="small text-muted fw-semibold">/ 100</div>
      </div>
    </div>
  );
}

export default function AssessmentClient() {
  const [answers, setAnswers] = useState({});
  const [activeTab, setActiveTab] = useState(0);
  const [capturedData, setCapturedData] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    marketingOptIn: false,
  });
  const [validationError, setValidationError] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const contentTopRef = useRef(null);

  const goToTab = (tabIndex) => {
    setActiveTab(tabIndex);
    setTimeout(() => {
      contentTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  const sections = useMemo(
    () => [...new Set(ASSESSMENT_QUESTIONS.map((q) => q.section))],
    []
  );

  const TAB_INFO = 0;
  const TAB_INTRO = 1;
  const TAB_FIRST_QUESTION = 2;
  const TAB_RESULTS = sections.length + 2;

  const breakdown = useMemo(() => computeAssessmentBreakdown(answers), [answers]);
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const currentSectionIndex = activeTab - 2;
  const currentSectionName =
    currentSectionIndex >= 0 && currentSectionIndex < sections.length
      ? sections[currentSectionIndex]
      : null;

  const currentQuestions = currentSectionName
    ? ASSESSMENT_QUESTIONS.filter((q) => q.section === currentSectionName)
    : [];

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setValidationError("Full name and work email are required to start the assessment.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formState.email)) {
      setValidationError("Please enter a valid work email address.");
      return;
    }
    setValidationError(null);
    setCapturedData({ ...formState });
    setActiveTab(TAB_INTRO);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const isSectionComplete = (sectionName) =>
    ASSESSMENT_QUESTIONS.filter((q) => q.section === sectionName).every(
      (q) => answers[q.id] !== undefined
    );

  const finishAssessment = async () => {
    if (answeredCount < totalQuestions) {
      setErrorMsg(
        `You have answered ${answeredCount} of ${totalQuestions} questions. Please complete every pillar to generate your report.`
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userData: capturedData,
          answers,
          totalScore: breakdown.totalScore,
          pillarScores: breakdown.pillarScores,
          recommendationTitle: breakdown.recommendation.title,
        }),
      });
    } catch (err) {
      console.error("Assessment persistence error:", err);
    } finally {
      setSubmitting(false);
    }

    trackAssessmentComplete({
      totalScore: breakdown.totalScore,
      readinessLevel: breakdown.recommendation.level,
    });
    setShowResults(true);
    setActiveTab(TAB_RESULTS);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const res = await fetch("/api/assessment/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: capturedData?.name,
          company: capturedData?.company,
          answers,
        }),
      });
      if (!res.ok) throw new Error("PDF generation failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Axonova-AI-Readiness-Report.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Unable to download PDF report right now.");
    } finally {
      setDownloadingPdf(false);
    }
  };

  const recommendedAcademy =
    ACADEMY_COURSES.find(
      (c) => c.slug === breakdown.recommendation.recommendedAcademySlug
    ) || ACADEMY_COURSES[0];

  const recommendedShop =
    getShopProductBySlug(breakdown.recommendation.recommendedShopSlug) ||
    getShopProductBySlug("hr-hrbp-ai-prompt-library");

  const debriefHref = `/book?session=discovery&name=${encodeURIComponent(
    capturedData?.name || ""
  )}&email=${encodeURIComponent(capturedData?.email || "")}&score=${
    breakdown.totalScore
  }`;

  return (
    <>
      <HeaderThree />
      <main>
      <BreadcrumbTwo
        title="AI Readiness Assessment"
        innertitle="AI Readiness Assessment"
      />
      <div className="min-vh-100 pb-5" style={{ backgroundColor: "#f7faf9" }}>
        {/* Progress & Pillar Stepper */}
        <div className="bg-white border-bottom shadow-sm">
          <div className="container py-3">
            <div className="d-flex justify-content-between small fw-bold text-secondary mb-1">
              <span>Assessment Progress ({answeredCount}/{totalQuestions} questions)</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress" style={{ height: "8px" }}>
              <div
                className="progress-bar"
                role="progressbar"
                style={{
                  width: `${progress}%`,
                  backgroundColor: BRAND_COLOR,
                  transition: "width 0.4s ease",
                }}
              />
            </div>

            <div className="d-none d-md-flex flex-wrap justify-content-center gap-1 mt-2">
              <TabButton
                label="Your Details"
                isActive={activeTab === TAB_INFO}
                onClick={() => setActiveTab(TAB_INFO)}
                completed={capturedData !== null}
                isStartTab={true}
              />
              <TabButton
                label="Overview"
                isActive={activeTab === TAB_INTRO}
                onClick={() => capturedData && setActiveTab(TAB_INTRO)}
                completed={activeTab > TAB_INTRO}
                isIntroTab={true}
                disabled={!capturedData}
              />
              {sections.map((section, idx) => (
                <TabButton
                  key={section}
                  label={section}
                  isActive={activeTab === idx + 2}
                  onClick={() => capturedData && setActiveTab(idx + 2)}
                  count={idx + 1}
                  completed={isSectionComplete(section)}
                  disabled={!capturedData}
                />
              ))}
              <TabButton
                label="Results"
                isActive={activeTab === TAB_RESULTS}
                onClick={() => showResults && setActiveTab(TAB_RESULTS)}
                isResultTab={true}
                disabled={!showResults}
              />
            </div>
          </div>
        </div>

        <div
          ref={contentTopRef}
          className="container py-5"
          style={{ scrollMarginTop: "96px" }}
        >
          {errorMsg && (
            <div className="alert alert-danger d-flex align-items-center mb-4">
              <AlertCircle size={20} className="me-2 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === TAB_INFO ? (
            <div className="mx-auto card border-0 shadow-sm p-4 p-md-5 rounded-4" style={{ maxWidth: "680px" }}>
              <h2 className="fw-bold mb-2 text-center" style={{ color: BRAND_COLOR }}>
                Assess Your Organisation&rsquo;s AI Readiness
              </h2>
              <p className="text-muted text-center mb-4">
                Benchmark your organisation across 5 core pillars and receive a tailored
                5-pillar PDF scorecard and action plan.
              </p>

              {validationError && (
                <div className="alert alert-danger d-flex align-items-center mb-4">
                  <AlertCircle size={18} className="me-2 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <form onSubmit={handleInfoSubmit} className="d-flex flex-column gap-3">
                <div>
                  <label className="form-label fw-semibold small">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="form-control form-control-lg"
                  />
                </div>
                <div>
                  <label className="form-label fw-semibold small">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="jane@company.co.uk"
                    className="form-control form-control-lg"
                  />
                </div>
                <div>
                  <label className="form-label fw-semibold small">Company / Organisation (Optional)</label>
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="Organisation Ltd"
                    className="form-control form-control-lg"
                  />
                </div>

                <label className="d-flex align-items-start gap-2 mt-1 small text-muted" style={{ cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={formState.marketingOptIn}
                    onChange={(e) =>
                      setFormState({ ...formState, marketingOptIn: e.target.checked })
                    }
                    style={{ marginTop: "4px", accentColor: BRAND_COLOR }}
                  />
                  <span>
                    I would also like to receive monthly practical AI briefings &amp; prompt
                    resources from Axonova Consulting (optional, UK GDPR compliant).{" "}
                    <Link href="/privacy-policy" style={{ color: BRAND_COLOR }}>
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn btn-lg fw-bold rounded-pill mt-2 d-inline-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: "#a9fa60", color: BRAND_COLOR }}
                >
                  Next Step <ChevronRight size={18} />
                </button>
              </form>
            </div>
          ) : activeTab === TAB_INTRO ? (
            <div className="mx-auto card border-0 shadow-sm p-4 p-md-5 rounded-4" style={{ maxWidth: "760px" }}>
              <div className="text-center mb-4">
                <h2 className="fw-bold mb-2" style={{ color: BRAND_COLOR }}>
                  Welcome, {capturedData?.name}!
                </h2>
                <p className="text-muted">
                  Rate each statement honestly from &ldquo;Not at all in place&rdquo; to
                  &ldquo;Fully in place&rdquo;. Higher scores always reflect stronger AI readiness.
                </p>
              </div>
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-4 rounded-4 border bg-light h-100">
                    <div className="d-flex align-items-center gap-2 fw-bold mb-2" style={{ color: BRAND_COLOR }}>
                      <Target size={20} /> 5 Assessment Pillars
                    </div>
                    <p className="small text-muted mb-0">
                      Strategic Alignment, Technology &amp; Data (including UK GDPR), Culture
                      &amp; Change, Skills &amp; Capability, and Process Readiness.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-4 rounded-4 border bg-light h-100">
                    <div className="d-flex align-items-center gap-2 fw-bold mb-2" style={{ color: BRAND_COLOR }}>
                      <Sparkles size={20} /> Instant Executive Scorecard
                    </div>
                    <p className="small text-muted mb-0">
                      Includes your overall /100 score, 5-pillar chart, downloadable PDF
                      report, and priority Academy &amp; Shop recommendations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-center flex-wrap gap-4 small text-muted mb-4">
                <span><Clock size={15} className="me-1" /> 2&ndash;3 Minutes</span>
                <span><BookOpen size={15} className="me-1" /> 20 Questions</span>
                <span><ShieldCheck size={15} className="me-1" /> UK GDPR Protected</span>
              </div>
              <div className="d-flex justify-content-center gap-3 pt-3 border-top">
                <button
                  type="button"
                  onClick={() => goToTab(TAB_INFO)}
                  className="btn btn-outline-secondary rounded-pill px-4 fw-semibold"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => goToTab(TAB_FIRST_QUESTION)}
                  className="btn rounded-pill px-4 fw-bold"
                  style={{ backgroundColor: BRAND_COLOR, color: "#a9fa60" }}
                >
                  Start Assessment <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : activeTab === TAB_RESULTS ? (
            /* Results Dashboard matching 04-resources-and-assessment.jpg */
            <div className="mx-auto card border-0 shadow-lg rounded-4 p-4 p-md-5" style={{ maxWidth: "820px" }}>
              <div className="text-center mb-4">
                <div className="small text-uppercase fw-bold text-muted mb-2">
                  Assessment Report For {capturedData?.name}
                  {capturedData?.company ? ` — ${capturedData.company}` : ""}
                </div>
                <h2 className="fw-bold mb-4" style={{ color: BRAND_COLOR }}>
                  Your Organisation&rsquo;s AI Readiness Score
                </h2>

                <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4 mb-3">
                  <ScoreRing score={breakdown.totalScore} />
                  <div className="text-center text-sm-start">
                    <span
                      className="badge rounded-pill px-4 py-2 mb-2"
                      style={{ backgroundColor: "#a9fa60", color: BRAND_COLOR, fontSize: "14px", fontWeight: 700 }}
                    >
                      {breakdown.recommendation.level} &mdash;{" "}
                      {breakdown.recommendation.ratingTitle}
                    </span>
                    <p className="text-muted small mb-0" style={{ maxWidth: "400px" }}>
                      {breakdown.recommendation.insight}
                    </p>
                  </div>
                </div>
              </div>

              {/* 5-Pillar Visual Breakdown */}
              <div className="p-4 rounded-4 mb-4" style={{ backgroundColor: "#f7faf9", border: "1px solid #dde8e4" }}>
                <h5 className="fw-bold mb-3" style={{ color: BRAND_COLOR }}>
                  5-Pillar Breakdown
                </h5>
                <div className="d-flex flex-column gap-3">
                  {breakdown.pillarScores.map((pillar) => (
                    <div key={pillar.name}>
                      <div className="d-flex justify-content-between small fw-bold mb-1">
                        <span style={{ color: BRAND_COLOR }}>{pillar.name}</span>
                        <span style={{ color: BRAND_COLOR }}>{pillar.percentage}%</span>
                      </div>
                      <div
                        className="rounded-pill overflow-hidden d-flex"
                        style={{ height: "12px", backgroundColor: "#e4ecea" }}
                      >
                        <div
                          style={{
                            width: `${pillar.percentage}%`,
                            background:
                              "linear-gradient(90deg, #0b3937 0%, #0b3937 78%, #a9fa60 100%)",
                            borderRadius: "999px",
                            transition: "width 0.5s ease",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Next Steps */}
              <div className="mb-4">
                <h5 className="fw-bold mb-3" style={{ color: BRAND_COLOR }}>
                  Recommended Next Steps
                </h5>
                <div className="d-flex flex-column gap-2">
                  {breakdown.recommendation.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-3 d-flex align-items-start gap-2"
                      style={{ backgroundColor: "#f4f8f6" }}
                    >
                      <CheckCircle2 size={18} style={{ color: "#6aa832", flexShrink: 0, marginTop: "2px" }} />
                      <span className="small fw-semibold text-dark">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pillar-Specific Academy & Shop Recommendations */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-3 rounded-3 border h-100 bg-light">
                    <div className="small fw-bold text-muted mb-1">RECOMMENDED ACADEMY TRACK</div>
                    <div className="fw-bold mb-1" style={{ color: BRAND_COLOR }}>
                      {recommendedAcademy.title}
                    </div>
                    <p className="small text-muted mb-2">{recommendedAcademy.subtitle}</p>
                    <a
                      href={buildThinkificUrl(recommendedAcademy.thinkificPath, "assessment_result")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                      style={{ color: BRAND_COLOR }}
                    >
                      View on Thinkific (&pound;{recommendedAcademy.priceGbp}) <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
                {recommendedShop && (
                  <div className="col-md-6">
                    <div className="p-3 rounded-3 border h-100 bg-light">
                      <div className="small fw-bold text-muted mb-1">RECOMMENDED SHOP TOOLKIT</div>
                      <div className="fw-bold mb-1" style={{ color: BRAND_COLOR }}>
                        {recommendedShop.title}
                      </div>
                      <p className="small text-muted mb-2">
                        Instant download for your lowest pillar ({breakdown.weakestPillar?.name})
                      </p>
                      <Link
                        href={`/shop/${recommendedShop.slug}`}
                        className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: BRAND_COLOR }}
                      >
                        <ShoppingBag size={13} /> View Resource (&pound;{recommendedShop.individualPriceGbp}) <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions: PDF + Book Free 20-Min Debrief */}
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 pt-3 border-top">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloadingPdf}
                  className="btn btn-outline-dark btn-lg rounded-pill fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Download size={17} />
                  {downloadingPdf ? "Preparing PDF..." : "Download PDF Report"}
                </button>
                <Link
                  href={debriefHref}
                  className="btn btn-lg rounded-pill fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: "#a9fa60", color: BRAND_COLOR }}
                >
                  <Calendar size={17} /> Book Free 20-Min Debrief
                </Link>
              </div>
            </div>
          ) : (
            <div className="mx-auto" style={{ maxWidth: "820px" }}>
              <div className="d-flex align-items-center gap-2 mb-4">
                <span
                  className="badge rounded-circle d-inline-flex align-items-center justify-content-center"
                  style={{ width: "30px", height: "30px", backgroundColor: BRAND_COLOR, color: "#a9fa60" }}
                >
                  {activeTab - 1}
                </span>
                <h3 className="fw-bold mb-0" style={{ color: BRAND_COLOR }}>
                  {currentSectionName}
                </h3>
              </div>

              {currentQuestions.map((q) => (
                <div key={q.id} className="card border-0 shadow-sm mb-4 rounded-4">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                      <h5 className="fw-bold mb-0" style={{ color: "#1c3330" }}>
                        {q.text}
                      </h5>
                      <span
                        className="badge rounded-pill px-3 py-1"
                        style={{ backgroundColor: "#ebf4f2", color: BRAND_COLOR }}
                      >
                        {q.tag}
                      </span>
                    </div>

                    <div className="row g-2">
                      {ASSESSMENT_SCORES.map((score) => {
                        const isSelected = answers[q.id] === score.value;
                        return (
                          <div key={score.value} className="col-12 col-md-4">
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={() => handleAnswer(q.id, score.value)}
                              onKeyDown={(e) =>
                                e.key === "Enter" && handleAnswer(q.id, score.value)
                              }
                              className="p-3 rounded-3 border d-flex align-items-center h-100"
                              style={{
                                cursor: "pointer",
                                backgroundColor: isSelected ? "rgba(11,57,55,0.06)" : "#ffffff",
                                borderColor: isSelected ? BRAND_COLOR : "#dce5e2",
                                color: isSelected ? BRAND_COLOR : "#526663",
                                fontWeight: isSelected ? 700 : 500,
                              }}
                            >
                              {isSelected ? (
                                <CheckCircle2 size={18} color={BRAND_COLOR} className="me-2 flex-shrink-0" />
                              ) : (
                                <Circle size={18} className="me-2 text-muted flex-shrink-0" />
                              )}
                              <small>{score.text}</small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}

              <div className="d-flex justify-content-between pt-3 border-top">
                <button
                  type="button"
                  onClick={() => goToTab(Math.max(0, activeTab - 1))}
                  className="btn btn-outline-secondary btn-lg rounded-pill fw-bold"
                >
                  <ChevronLeft size={18} className="me-1" /> Previous
                </button>

                {activeTab < sections.length + 1 ? (
                  <button
                    type="button"
                    onClick={() => goToTab(activeTab + 1)}
                    className="btn btn-lg rounded-pill fw-bold"
                    style={{ backgroundColor: BRAND_COLOR, color: "#a9fa60" }}
                  >
                    Next Pillar <ChevronRight size={18} className="ms-1" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={finishAssessment}
                    className="btn btn-lg rounded-pill fw-bold"
                    style={{ backgroundColor: "#a9fa60", color: BRAND_COLOR }}
                  >
                    {submitting ? "Generating Scorecard..." : "View 5-Pillar Results →"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      </main>
      <FooterThree />
    </>
  );
}
