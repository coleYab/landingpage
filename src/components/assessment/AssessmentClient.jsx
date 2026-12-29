"use client";
import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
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
  AlertTriangle,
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
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  User,
} from "lucide-react";
import { toast } from "react-toastify";

const BRAND_COLOR = "#0b3937";
const LIME = "#a9fa60";

const SHORT_PILLAR_LABELS = {
  "Strategic Alignment": "Strategy",
  "Technology & Data": "Tech & Data",
  "Culture & Change": "Culture",
  "Skills & Capability": "Skills",
  "Process Readiness": "Process",
};

function TabButton({
  isActive,
  onClick,
  label,
  count,
  completed,
  hasWarning,
  disabled,
  isResultTab,
  isStartTab,
  isIntroTab,
}) {
  const showDarkCircle = completed || isActive || isResultTab && !disabled;

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      aria-current={isActive ? "step" : undefined}
      className="btn btn-link text-decoration-none rounded-3 px-2 py-2 d-flex align-items-center justify-content-center gap-2 flex-shrink-0"
      style={{
        border: isActive
          ? `1.5px solid ${BRAND_COLOR}`
          : hasWarning
          ? "1.5px solid #d97706"
          : "1.5px solid transparent",
        color: disabled
          ? "#9aa9a6"
          : isActive
          ? BRAND_COLOR
          : hasWarning
          ? "#92400e"
          : "#4d6460",
        fontWeight: isActive ? 700 : 600,
        fontSize: "13px",
        backgroundColor: isActive
          ? "#eef6f3"
          : hasWarning
          ? "#fffbeb"
          : "transparent",
        cursor: disabled ? "not-allowed" : "pointer",
        whiteSpace: "nowrap",
        transition: "background-color 0.15s ease, border-color 0.15s ease",
      }}
    >
      <span
        className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: "22px",
          height: "22px",
          fontSize: "11px",
          fontWeight: 700,
          backgroundColor: hasWarning
            ? "#d97706"
            : completed
            ? "#5fa029"
            : showDarkCircle && !disabled
            ? BRAND_COLOR
            : "#e4ecea",
          color:
            hasWarning || completed || (showDarkCircle && !disabled)
              ? "#ffffff"
              : "#6b7f7b",
          opacity: disabled ? 0.55 : 1,
        }}
      >
        {isStartTab ? (
          completed ? <CheckCircle2 size={12} /> : <User size={12} />
        ) : isIntroTab ? (
          completed ? <CheckCircle2 size={12} /> : <Info size={12} />
        ) : isResultTab ? (
          <BarChart3 size={12} />
        ) : hasWarning ? (
          "!"
        ) : completed ? (
          <CheckCircle2 size={12} />
        ) : (
          count
        )}
      </span>
      <span>{label}</span>
    </button>
  );
}

function ScoreRing({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="position-relative d-inline-flex align-items-center justify-content-center flex-shrink-0"
      style={{ width: "136px", height: "136px" }}
    >
      <svg width="136" height="136" viewBox="0 0 136 136" aria-hidden="true">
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
          stroke={LIME}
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
          stroke={BRAND_COLOR}
          strokeWidth="2.5"
        />
      </svg>
      <div className="position-absolute text-center">
        <div
          className="h2 fw-bold mb-0"
          style={{ color: BRAND_COLOR, lineHeight: 1 }}
        >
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
  const [highlightedIds, setHighlightedIds] = useState([]);
  const [saveStatus, setSaveStatus] = useState(null); // { type: "saved" | "error", message: string }
  const [submitting, setSubmitting] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const contentTopRef = useRef(null);

  const sections = useMemo(
    () => [...new Set(ASSESSMENT_QUESTIONS.map((q) => q.section))],
    []
  );

  const TAB_INFO = 0;
  const TAB_INTRO = 1;
  const TAB_FIRST_QUESTION = 2;
  const TAB_RESULTS = sections.length + 2;
  const TOTAL_STEPS = sections.length + 3;

  const breakdown = useMemo(() => computeAssessmentBreakdown(answers), [answers]);
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const currentSectionIndex = activeTab - TAB_FIRST_QUESTION;
  const currentSectionName =
    currentSectionIndex >= 0 && currentSectionIndex < sections.length
      ? sections[currentSectionIndex]
      : null;

  const currentQuestions = currentSectionName
    ? ASSESSMENT_QUESTIONS.filter((q) => q.section === currentSectionName)
    : [];

  const currentAnsweredCount = currentQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;

  const scrollToContent = () => {
    setTimeout(() => {
      contentTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  const goToTab = (tabIndex) => {
    setActiveTab(tabIndex);
    setErrorMsg(null);
    setHighlightedIds([]);
    scrollToContent();
  };

  const isSectionComplete = (sectionName) =>
    ASSESSMENT_QUESTIONS.filter((q) => q.section === sectionName).every(
      (q) => answers[q.id] !== undefined
    );

  const incompleteSections = useMemo(
    () =>
      sections
        .map((sectionName, idx) => ({
          name: sectionName,
          tabIndex: idx + TAB_FIRST_QUESTION,
          missing: ASSESSMENT_QUESTIONS.filter(
            (q) => q.section === sectionName && answers[q.id] === undefined
          ).length,
        }))
        .filter((s) => s.missing > 0),
    [sections, answers]
  );

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setValidationError(
        "Full name and work email are required to start the assessment."
      );
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formState.email.trim())) {
      setValidationError("Please enter a valid work email address.");
      return;
    }
    setValidationError(null);
    setCapturedData({
      ...formState,
      name: formState.name.trim(),
      email: formState.email.trim(),
      company: formState.company.trim(),
    });
    goToTab(TAB_INTRO);
  };

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setHighlightedIds((prev) => prev.filter((id) => id !== questionId));
    if (errorMsg) setErrorMsg(null);
  };

  const handleNextPillar = () => {
    if (!currentSectionName) {
      goToTab(activeTab + 1);
      return;
    }
    const missing = currentQuestions.filter((q) => answers[q.id] === undefined);
    if (missing.length > 0) {
      setHighlightedIds(missing.map((q) => q.id));
      setErrorMsg(
        `Please answer the remaining ${missing.length} question${
          missing.length === 1 ? "" : "s"
        } in ${currentSectionName} before continuing.`
      );
      setTimeout(() => {
        const el = document.getElementById(`assessment-q-${missing[0].id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          scrollToContent();
        }
      }, 30);
      return;
    }
    goToTab(activeTab + 1);
  };

  const finishAssessment = async () => {
    if (answeredCount < totalQuestions) {
      if (currentSectionName) {
        const missingHere = currentQuestions
          .filter((q) => answers[q.id] === undefined)
          .map((q) => q.id);
        setHighlightedIds(missingHere);
      }
      setErrorMsg(
        `You have answered ${answeredCount} of ${totalQuestions} questions. Complete the remaining pillar${
          incompleteSections.length === 1 ? "" : "s"
        } below to view your report.`
      );
      scrollToContent();
      return;
    }

    setErrorMsg(null);
    setHighlightedIds([]);
    setSubmitting(true);
    let savedOk = false;
    try {
      const res = await fetch("/api/assessment", {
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
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        savedOk = true;
        setSaveStatus({
          type: "saved",
          message: `Your scorecard has been saved and emailed to ${capturedData?.email}.`,
        });
      } else {
        const msg =
          data?.error ||
          "We calculated your results below, but we couldn't save your report or send the email copy right now. You can still download your PDF below.";
        setSaveStatus({ type: "error", message: msg });
        toast.warning("Results ready — email copy could not be sent right now.");
      }
    } catch (err) {
      console.error("Assessment persistence error:", err);
      setSaveStatus({
        type: "error",
        message:
          "We calculated your results below, but a network error prevented saving or emailing a copy. You can still download your PDF below.",
      });
      toast.warning("Results ready — unable to email a copy right now.");
    } finally {
      setSubmitting(false);
    }

    trackAssessmentComplete({
      totalScore: breakdown.totalScore,
      readinessLevel: breakdown.recommendation.level,
      saved: savedOk,
    });
    setShowResults(true);
    setActiveTab(TAB_RESULTS);
    scrollToContent();
  };

  const handleRetake = () => {
    setAnswers({});
    setErrorMsg(null);
    setHighlightedIds([]);
    setSaveStatus(null);
    setShowResults(false);
    setActiveTab(TAB_FIRST_QUESTION);
    scrollToContent();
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
    ACADEMY_COURSES.find((c) => c.slug === breakdown.recommendedAcademySlug) ||
    ACADEMY_COURSES[0];

  const recommendedShop =
    getShopProductBySlug(breakdown.recommendedShopSlug) ||
    getShopProductBySlug("hr-hrbp-ai-prompt-library");

  const debriefHref = `/book?session=discovery&name=${encodeURIComponent(
    capturedData?.name || ""
  )}&email=${encodeURIComponent(capturedData?.email || "")}&score=${
    breakdown.totalScore
  }`;

  const currentStepTitle =
    activeTab === TAB_INFO
      ? "Your Details"
      : activeTab === TAB_INTRO
      ? "Overview"
      : activeTab === TAB_RESULTS
      ? "Your Results"
      : currentSectionName || "Assessment";

  const getPillarBarColor = (pct) => {
    if (pct < 40) return "linear-gradient(90deg, #b45309 0%, #f59e0b 100%)";
    if (pct < 70) return `linear-gradient(90deg, ${BRAND_COLOR} 0%, #1d6f6a 100%)`;
    return `linear-gradient(90deg, ${BRAND_COLOR} 0%, #165550 72%, ${LIME} 100%)`;
  };

  return (
    <>
      <HeaderThree />
      <main>
        {/* Compact High-Contrast Header so progress & form appear above the fold */}
        <section
          style={{
            background:
              "radial-gradient(circle at 88% 20%, rgba(169,250,96,0.14), transparent 40%), linear-gradient(135deg, #072624 0%, #0b3937 68%, #104945 100%)",
            paddingTop: "100px",
            paddingBottom: "28px",
            color: "#ffffff",
          }}
        >
          <div className="container">
            <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3">
              <div>
                <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                  <Link
                    href="/"
                    className="small text-decoration-none"
                    style={{ color: "#bfe0d9" }}
                  >
                    Home
                  </Link>
                  <span style={{ color: "#6e9990", fontSize: "12px" }}>/</span>
                  <span
                    className="badge rounded-pill px-3 py-1"
                    style={{
                      backgroundColor: LIME,
                      color: BRAND_COLOR,
                      fontWeight: 700,
                      fontSize: "10.5px",
                      letterSpacing: "0.4px",
                    }}
                  >
                    5-PILLAR DIAGNOSTIC &bull; 2&ndash;3 MINS
                  </span>
                </div>
                <h1
                  className="fw-bold mb-1"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(1.65rem, 3vw, 2.25rem)",
                    lineHeight: 1.15,
                  }}
                >
                  AI Readiness <span style={{ color: LIME }}>Assessment</span>
                </h1>
                <p
                  className="mb-0"
                  style={{
                    color: "#d4ebe5",
                    fontSize: "14.5px",
                    maxWidth: "620px",
                  }}
                >
                  Benchmark Strategy, Tech &amp; Data, Culture, Skills, and Process
                  for an instant /100 scorecard and PDF report.
                </p>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {[
                  { icon: BookOpen, label: "20 Questions" },
                  { icon: Download, label: "PDF Report" },
                  { icon: ShieldCheck, label: "UK & EU GDPR" },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="d-inline-flex align-items-center gap-1 px-3 py-1 rounded-pill"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.09)",
                      border: "1px solid rgba(169,250,96,0.28)",
                      color: "#eef8f5",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    <Icon size={13} style={{ color: LIME }} />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="pb-5" style={{ backgroundColor: "#f7faf9", minHeight: "70vh" }}>
          {/* Progress & Responsive Stepper Bar */}
          <div className="bg-white border-bottom shadow-sm">
            <div className="container py-3">
              <div className="d-flex justify-content-between align-items-center small fw-bold mb-2">
                <span style={{ color: BRAND_COLOR }}>
                  Assessment Progress ({answeredCount}/{totalQuestions} questions)
                </span>
                <span style={{ color: BRAND_COLOR }}>{Math.round(progress)}%</span>
              </div>
              <div
                className="progress rounded-pill"
                style={{ height: "7px", backgroundColor: "#e6efec" }}
              >
                <div
                  className="progress-bar rounded-pill"
                  role="progressbar"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Assessment completion progress"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${BRAND_COLOR} 0%, #19615b 75%, #5fa029 100%)`,
                    transition: "width 0.35s ease",
                  }}
                />
              </div>

              {/* Single-row Desktop Stepper */}
              <nav
                aria-label="Assessment steps"
                className="d-none d-lg-flex align-items-center justify-content-between gap-1 mt-3 overflow-auto"
              >
                <TabButton
                  label="Details"
                  isActive={activeTab === TAB_INFO}
                  onClick={() => goToTab(TAB_INFO)}
                  completed={capturedData !== null}
                  isStartTab={true}
                />
                <TabButton
                  label="Overview"
                  isActive={activeTab === TAB_INTRO}
                  onClick={() => capturedData && goToTab(TAB_INTRO)}
                  completed={activeTab > TAB_INTRO}
                  isIntroTab={true}
                  disabled={!capturedData}
                />
                {sections.map((section, idx) => {
                  const tabIdx = idx + TAB_FIRST_QUESTION;
                  const complete = isSectionComplete(section);
                  const hasWarn =
                    errorMsg !== null &&
                    !complete &&
                    (activeTab === tabIdx || activeTab === sections.length + 1);
                  return (
                    <TabButton
                      key={section}
                      label={SHORT_PILLAR_LABELS[section] || section}
                      isActive={activeTab === tabIdx}
                      onClick={() => capturedData && goToTab(tabIdx)}
                      count={idx + 1}
                      completed={complete}
                      hasWarning={hasWarn}
                      disabled={!capturedData}
                    />
                  );
                })}
                <TabButton
                  label="Results"
                  isActive={activeTab === TAB_RESULTS}
                  onClick={() => showResults && goToTab(TAB_RESULTS)}
                  isResultTab={true}
                  disabled={!showResults}
                />
              </nav>

              {/* Mobile & Tablet Stepper */}
              <div className="d-flex d-lg-none flex-column gap-2 mt-3 pt-2 border-top">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="small fw-bold" style={{ color: BRAND_COLOR }}>
                    Step {activeTab + 1} of {TOTAL_STEPS} &bull; {currentStepTitle}
                  </div>
                  {currentSectionName && (
                    <span
                      className="badge rounded-pill px-2 py-1"
                      style={{
                        backgroundColor:
                          currentAnsweredCount === currentQuestions.length
                            ? "#dcfce7"
                            : "#eef4f2",
                        color:
                          currentAnsweredCount === currentQuestions.length
                            ? "#166534"
                            : BRAND_COLOR,
                        fontSize: "11px",
                        fontWeight: 700,
                      }}
                    >
                      {currentAnsweredCount}/{currentQuestions.length} answered
                    </span>
                  )}
                </div>
                <div className="d-flex gap-1" aria-hidden="true">
                  {Array.from({ length: TOTAL_STEPS }).map((_, idx) => {
                    const isDone =
                      idx === TAB_INFO
                        ? capturedData !== null
                        : idx === TAB_INTRO
                        ? activeTab > TAB_INTRO
                        : idx === TAB_RESULTS
                        ? showResults
                        : isSectionComplete(sections[idx - TAB_FIRST_QUESTION]);
                    const isCurr = idx === activeTab;
                    return (
                      <div
                        key={idx}
                        style={{
                          flex: 1,
                          height: "4px",
                          borderRadius: "999px",
                          backgroundColor: isCurr
                            ? BRAND_COLOR
                            : isDone
                            ? "#5fa029"
                            : "#dce7e4",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div
            ref={contentTopRef}
            className="container py-4 py-md-5"
            style={{ scrollMarginTop: "88px" }}
          >
            {errorMsg && (
              <div
                role="alert"
                className="alert alert-warning d-flex flex-column gap-2 mx-auto mb-4 rounded-3 border"
                style={{
                  maxWidth: "820px",
                  backgroundColor: "#fffbeb",
                  borderColor: "#f59e0b",
                  color: "#78350f",
                }}
              >
                <div className="d-flex align-items-start gap-2">
                  <AlertCircle size={19} className="flex-shrink-0 mt-1" />
                  <span className="small fw-semibold">{errorMsg}</span>
                </div>
                {incompleteSections.length > 0 &&
                  activeTab === sections.length + 1 &&
                  answeredCount < totalQuestions && (
                    <div className="d-flex flex-wrap gap-2 ps-4">
                      {incompleteSections.map((sec) => (
                        <button
                          key={sec.name}
                          type="button"
                          onClick={() => goToTab(sec.tabIndex)}
                          className="btn btn-sm rounded-pill fw-semibold px-3"
                          style={{
                            backgroundColor: "#ffffff",
                            border: "1px solid #d97706",
                            color: "#92400e",
                            fontSize: "12px",
                          }}
                        >
                          {SHORT_PILLAR_LABELS[sec.name] || sec.name} ({sec.missing} left)
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            )}

            {activeTab === TAB_INFO ? (
              <div
                className="mx-auto card border-0 shadow-sm p-4 p-md-5 rounded-4"
                style={{ maxWidth: "660px", border: "1px solid #e1ebe8" }}
              >
                <h2
                  className="h4 fw-bold mb-2 text-center"
                  style={{ color: BRAND_COLOR }}
                >
                  Enter Your Details to Start
                </h2>
                <p className="text-muted text-center small mb-4">
                  Complete 20 short statements across 5 pillars to unlock your
                  tailored scorecard, PDF download, and email copy.
                </p>

                {validationError && (
                  <div
                    role="alert"
                    className="alert alert-danger d-flex align-items-center mb-4 small"
                  >
                    <AlertCircle size={18} className="me-2 flex-shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}

                <form onSubmit={handleInfoSubmit} className="d-flex flex-column gap-3">
                  <div>
                    <label
                      htmlFor="assessment-name"
                      className="form-label fw-semibold small mb-1"
                      style={{ color: BRAND_COLOR }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="assessment-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="form-control"
                      style={{
                        borderRadius: "10px",
                        padding: "11px 14px",
                        borderColor: "#cfe0db",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="assessment-email"
                      className="form-label fw-semibold small mb-1"
                      style={{ color: BRAND_COLOR }}
                    >
                      Work Email *
                    </label>
                    <input
                      id="assessment-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="jane@company.co.uk"
                      className="form-control"
                      style={{
                        borderRadius: "10px",
                        padding: "11px 14px",
                        borderColor: "#cfe0db",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="assessment-company"
                      className="form-label fw-semibold small mb-1"
                      style={{ color: BRAND_COLOR }}
                    >
                      Company / Organisation (Optional)
                    </label>
                    <input
                      id="assessment-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState({ ...formState, company: e.target.value })
                      }
                      placeholder="Organisation Ltd"
                      className="form-control"
                      style={{
                        borderRadius: "10px",
                        padding: "11px 14px",
                        borderColor: "#cfe0db",
                      }}
                    />
                  </div>

                  <label
                    className="d-flex align-items-start gap-2 mt-1 small text-muted"
                    style={{ cursor: "pointer" }}
                  >
                    <input
                      type="checkbox"
                      checked={formState.marketingOptIn}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          marketingOptIn: e.target.checked,
                        })
                      }
                      style={{ marginTop: "4px", accentColor: BRAND_COLOR }}
                    />
                    <span>
                      Send me monthly AI briefings &amp; free prompt packs (optional).{" "}
                      <Link
                        href="/privacy-policy"
                        style={{ color: BRAND_COLOR, textDecoration: "underline" }}
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn btn-lg fw-bold rounded-pill mt-2 d-inline-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: LIME, color: BRAND_COLOR }}
                  >
                    Continue to Overview <ChevronRight size={18} />
                  </button>
                </form>
              </div>
            ) : activeTab === TAB_INTRO ? (
              <div
                className="mx-auto card border-0 shadow-sm p-4 p-md-5 rounded-4"
                style={{ maxWidth: "740px" }}
              >
                <div className="text-center mb-4">
                  <h2 className="h3 fw-bold mb-2" style={{ color: BRAND_COLOR }}>
                    Welcome, {capturedData?.name}!
                  </h2>
                  <p className="text-muted mb-0">
                    Rate each statement honestly from &ldquo;Not at all in
                    place&rdquo; to &ldquo;Fully in place&rdquo;. Higher scores
                    always reflect stronger AI readiness.
                  </p>
                </div>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div
                      className="p-4 rounded-4 h-100"
                      style={{
                        backgroundColor: "#f5f9f7",
                        border: "1px solid #dde9e5",
                      }}
                    >
                      <div
                        className="d-flex align-items-center gap-2 fw-bold mb-2"
                        style={{ color: BRAND_COLOR }}
                      >
                        <Target size={19} /> 5 Assessment Pillars
                      </div>
                      <p className="small text-muted mb-0">
                        Strategic Alignment, Technology &amp; Data (including UK
                        GDPR), Culture &amp; Change, Skills &amp; Capability, and
                        Process Readiness.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="p-4 rounded-4 h-100"
                      style={{
                        backgroundColor: "#f5f9f7",
                        border: "1px solid #dde9e5",
                      }}
                    >
                      <div
                        className="d-flex align-items-center gap-2 fw-bold mb-2"
                        style={{ color: BRAND_COLOR }}
                      >
                        <Sparkles size={19} /> Instant Executive Scorecard
                      </div>
                      <p className="small text-muted mb-0">
                        Includes your overall /100 score, 5-pillar chart,
                        downloadable PDF report, and recommendations matched to
                        your lowest pillar.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-center flex-wrap gap-4 small text-muted mb-4">
                  <span>
                    <Clock size={15} className="me-1" /> 2&ndash;3 Minutes
                  </span>
                  <span>
                    <BookOpen size={15} className="me-1" /> 20 Questions
                  </span>
                  <span>
                    <ShieldCheck size={15} className="me-1" /> UK &amp; EU GDPR
                    Protected
                  </span>
                </div>
                <div className="d-flex justify-content-center flex-wrap gap-3 pt-3 border-top">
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
                    className="btn rounded-pill px-4 fw-bold d-inline-flex align-items-center gap-1"
                    style={{ backgroundColor: BRAND_COLOR, color: LIME }}
                  >
                    Start Assessment <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ) : activeTab === TAB_RESULTS ? (
              <div
                className="mx-auto card border-0 shadow-lg rounded-4 p-4 p-md-5"
                style={{ maxWidth: "820px" }}
              >
                {saveStatus && (
                  <div
                    role="status"
                    className="rounded-3 px-3 py-2 mb-4 small d-flex align-items-start gap-2"
                    style={
                      saveStatus.type === "saved"
                        ? {
                            backgroundColor: "#eefaf0",
                            border: "1px solid #bbf7d0",
                            color: "#166534",
                          }
                        : {
                            backgroundColor: "#fffbeb",
                            border: "1px solid #fde68a",
                            color: "#92400e",
                          }
                    }
                  >
                    {saveStatus.type === "saved" ? (
                      <CheckCircle2 size={16} className="flex-shrink-0 mt-1" />
                    ) : (
                      <AlertTriangle size={16} className="flex-shrink-0 mt-1" />
                    )}
                    <span>{saveStatus.message}</span>
                  </div>
                )}

                <div className="text-center mb-4">
                  <div className="small text-uppercase fw-bold text-muted mb-2">
                    Assessment Report For {capturedData?.name}
                    {capturedData?.company ? ` — ${capturedData.company}` : ""}
                  </div>
                  <h2 className="h3 fw-bold mb-4" style={{ color: BRAND_COLOR }}>
                    Your Organisation&rsquo;s AI Readiness Score
                  </h2>

                  <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4 mb-3">
                    <ScoreRing score={breakdown.totalScore} />
                    <div className="text-center text-sm-start">
                      <span
                        className="badge rounded-pill px-4 py-2 mb-2"
                        style={{
                          backgroundColor: LIME,
                          color: BRAND_COLOR,
                          fontSize: "13.5px",
                          fontWeight: 700,
                        }}
                      >
                        {breakdown.recommendation.level} &mdash;{" "}
                        {breakdown.recommendation.ratingTitle}
                      </span>
                      <p
                        className="text-muted small mb-0"
                        style={{ maxWidth: "420px", lineHeight: 1.6 }}
                      >
                        {breakdown.recommendation.insight}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 5-Pillar Visual Breakdown */}
                <div
                  className="p-4 rounded-4 mb-4"
                  style={{
                    backgroundColor: "#f7faf9",
                    border: "1px solid #dde8e4",
                  }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <h3 className="h6 fw-bold mb-0" style={{ color: BRAND_COLOR }}>
                      5-Pillar Breakdown
                    </h3>
                    {breakdown.weakestPillar && (
                      <span
                        className="badge rounded-pill px-3 py-1"
                        style={{
                          backgroundColor: "#fffbeb",
                          color: "#92400e",
                          border: "1px solid #fde68a",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      >
                        Priority Focus: {breakdown.weakestPillar.name}
                      </span>
                    )}
                  </div>
                  <div className="d-flex flex-column gap-3">
                    {breakdown.pillarScores.map((pillar) => {
                      const isWeakest =
                        pillar.name === breakdown.weakestPillar?.name;
                      return (
                        <div key={pillar.name}>
                          <div className="d-flex justify-content-between align-items-center small fw-bold mb-1">
                            <span style={{ color: BRAND_COLOR }}>
                              {pillar.name}
                              {isWeakest && (
                                <span
                                  className="ms-2 fw-semibold"
                                  style={{
                                    color: "#b45309",
                                    fontSize: "11px",
                                  }}
                                >
                                  (Lowest)
                                </span>
                              )}
                            </span>
                            <span style={{ color: BRAND_COLOR }}>
                              {pillar.score}/{pillar.maxScore}{" "}
                              <span className="text-muted fw-semibold">
                                ({pillar.percentage}%)
                              </span>
                            </span>
                          </div>
                          <div
                            className="rounded-pill overflow-hidden d-flex"
                            style={{ height: "12px", backgroundColor: "#e4ecea" }}
                          >
                            <div
                              style={{
                                width: `${pillar.percentage}%`,
                                background: getPillarBarColor(pillar.percentage),
                                borderRadius: "999px",
                                transition: "width 0.5s ease",
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommended Next Steps */}
                <div className="mb-4">
                  <h3 className="h6 fw-bold mb-3" style={{ color: BRAND_COLOR }}>
                    Recommended Next Steps
                  </h3>
                  <div className="d-flex flex-column gap-2">
                    {breakdown.recommendation.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-3 d-flex align-items-start gap-2"
                        style={{ backgroundColor: "#f4f8f6" }}
                      >
                        <CheckCircle2
                          size={18}
                          style={{
                            color: "#5fa029",
                            flexShrink: 0,
                            marginTop: "2px",
                          }}
                        />
                        <span className="small fw-semibold text-dark">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pillar-Matched Academy & Shop Recommendations */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div
                      className="p-3 rounded-4 h-100 d-flex flex-column justify-content-between"
                      style={{
                        backgroundColor: "#f7faf9",
                        border: "1px solid #dce8e4",
                      }}
                    >
                      <div>
                        <div className="small fw-bold text-muted mb-1">
                          ACADEMY TRACK &bull; FOR {breakdown.weakestPillar?.name?.toUpperCase()}
                        </div>
                        <div className="fw-bold mb-1" style={{ color: BRAND_COLOR }}>
                          {recommendedAcademy.title}
                        </div>
                        <p className="small text-muted mb-3">
                          {recommendedAcademy.subtitle}
                        </p>
                      </div>
                      <a
                        href={buildThinkificUrl(
                          recommendedAcademy.thinkificPath,
                          "assessment_result"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: BRAND_COLOR }}
                      >
                        Explore Course (&pound;{recommendedAcademy.priceGbp}){" "}
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                  {recommendedShop && (
                    <div className="col-md-6">
                      <div
                        className="p-3 rounded-4 h-100 d-flex flex-column justify-content-between"
                        style={{
                          backgroundColor: "#f7faf9",
                          border: "1px solid #dce8e4",
                        }}
                      >
                        <div>
                          <div className="small fw-bold text-muted mb-1">
                            SHOP TOOLKIT &bull; FOR{" "}
                            {breakdown.weakestPillar?.name?.toUpperCase()}
                          </div>
                          <div className="fw-bold mb-1" style={{ color: BRAND_COLOR }}>
                            {recommendedShop.title}
                          </div>
                          <p className="small text-muted mb-3">
                            Matched to your lowest pillar (
                            {breakdown.weakestPillar?.name} &mdash;{" "}
                            {breakdown.weakestPillar?.percentage}%)
                          </p>
                        </div>
                        <Link
                          href={`/shop/${recommendedShop.slug}`}
                          className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                          style={{ color: BRAND_COLOR }}
                        >
                          <ShoppingBag size={13} /> View Resource (&pound;
                          {recommendedShop.individualPriceGbp}){" "}
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions: PDF + Book Free 20-Min Debrief + Retake */}
                <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center gap-3 pt-3 border-top">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    className="btn btn-outline-dark btn-lg rounded-pill fw-bold d-inline-flex align-items-center justify-content-center gap-2 px-4"
                  >
                    <Download size={17} />
                    {downloadingPdf ? "Preparing PDF..." : "Download PDF Report"}
                  </button>
                  <Link
                    href={debriefHref}
                    className="btn btn-lg rounded-pill fw-bold d-inline-flex align-items-center justify-content-center gap-2 px-4"
                    style={{ backgroundColor: LIME, color: BRAND_COLOR }}
                  >
                    <Calendar size={17} /> Book Free 20-Min Debrief
                  </Link>
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="btn btn-link text-decoration-none fw-semibold d-inline-flex align-items-center justify-content-center gap-1"
                    style={{ color: "#4d6460" }}
                  >
                    <RotateCcw size={15} /> Retake Assessment
                  </button>
                </div>
              </div>
            ) : (
              <div className="mx-auto" style={{ maxWidth: "820px" }}>
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="badge rounded-circle d-inline-flex align-items-center justify-content-center"
                      style={{
                        width: "30px",
                        height: "30px",
                        backgroundColor: BRAND_COLOR,
                        color: LIME,
                      }}
                    >
                      {currentSectionIndex + 1}
                    </span>
                    <h2 className="h4 fw-bold mb-0" style={{ color: BRAND_COLOR }}>
                      {currentSectionName}
                    </h2>
                  </div>
                  <span
                    className="badge rounded-pill px-3 py-2 d-none d-lg-inline-flex"
                    style={{
                      backgroundColor:
                        currentAnsweredCount === currentQuestions.length
                          ? "#dcfce7"
                          : "#eef4f2",
                      color:
                        currentAnsweredCount === currentQuestions.length
                          ? "#166534"
                          : BRAND_COLOR,
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {currentAnsweredCount} of {currentQuestions.length} answered
                  </span>
                </div>

                {currentQuestions.map((q) => {
                  const isMissing = highlightedIds.includes(q.id);
                  const isAnswered = answers[q.id] !== undefined;
                  return (
                    <div
                      key={q.id}
                      id={`assessment-q-${q.id}`}
                      className="card shadow-sm mb-4 rounded-4"
                      style={{
                        border: isMissing
                          ? "1.5px solid #d97706"
                          : isAnswered
                          ? "1px solid #cce3da"
                          : "1px solid #e4ecea",
                        scrollMarginTop: "110px",
                      }}
                    >
                      <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                          <h3
                            id={`assessment-q-label-${q.id}`}
                            className="h6 fw-bold mb-0"
                            style={{ color: "#1c3330", lineHeight: 1.45 }}
                          >
                            {q.text}
                          </h3>
                          <div className="d-flex flex-column align-items-end gap-1 flex-shrink-0">
                            <span
                              className="badge rounded-pill px-3 py-1"
                              style={{
                                backgroundColor: "#ebf4f2",
                                color: BRAND_COLOR,
                                fontSize: "10.5px",
                              }}
                            >
                              {q.tag}
                            </span>
                            {isMissing && (
                              <span
                                className="badge rounded-pill px-2 py-1"
                                style={{
                                  backgroundColor: "#fef3c7",
                                  color: "#92400e",
                                  fontSize: "10px",
                                }}
                              >
                                Required
                              </span>
                            )}
                          </div>
                        </div>

                        <div
                          className="row g-2"
                          role="radiogroup"
                          aria-labelledby={`assessment-q-label-${q.id}`}
                        >
                          {ASSESSMENT_SCORES.map((score) => {
                            const isSelected = answers[q.id] === score.value;
                            return (
                              <div key={score.value} className="col-12 col-md-4">
                                <button
                                  type="button"
                                  role="radio"
                                  aria-checked={isSelected}
                                  onClick={() => handleAnswer(q.id, score.value)}
                                  className="p-3 rounded-3 border d-flex align-items-center w-100 h-100 text-start"
                                  style={{
                                    cursor: "pointer",
                                    backgroundColor: isSelected
                                      ? "#eef6f3"
                                      : "#ffffff",
                                    borderColor: isSelected
                                      ? BRAND_COLOR
                                      : "#dce5e2",
                                    borderWidth: isSelected ? "1.5px" : "1px",
                                    color: isSelected ? BRAND_COLOR : "#4a615d",
                                    fontWeight: isSelected ? 700 : 500,
                                    transition: "all 0.12s ease",
                                  }}
                                >
                                  {isSelected ? (
                                    <CheckCircle2
                                      size={18}
                                      color={BRAND_COLOR}
                                      className="me-2 flex-shrink-0"
                                    />
                                  ) : (
                                    <Circle
                                      size={18}
                                      className="me-2 text-muted flex-shrink-0"
                                    />
                                  )}
                                  <small>{score.text}</small>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="d-flex justify-content-between flex-wrap gap-3 pt-3 border-top">
                  <button
                    type="button"
                    onClick={() => goToTab(Math.max(0, activeTab - 1))}
                    className="btn btn-outline-secondary btn-lg rounded-pill fw-bold px-4"
                  >
                    <ChevronLeft size={18} className="me-1" /> Previous
                  </button>

                  {activeTab < sections.length + 1 ? (
                    <button
                      type="button"
                      onClick={handleNextPillar}
                      className="btn btn-lg rounded-pill fw-bold px-4"
                      style={{ backgroundColor: BRAND_COLOR, color: LIME }}
                    >
                      Next Pillar <ChevronRight size={18} className="ms-1" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={finishAssessment}
                      className="btn btn-lg rounded-pill fw-bold px-4"
                      style={{ backgroundColor: LIME, color: BRAND_COLOR }}
                    >
                      {submitting
                        ? "Generating Scorecard..."
                        : "View 5-Pillar Results →"}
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
