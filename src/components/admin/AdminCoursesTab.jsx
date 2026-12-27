"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
  Link2,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { ACADEMY_CATEGORIES, buildThinkificUrl } from "@/data/academy-data";
import AdminModal from "./AdminModal";
import AdminSelect from "./AdminSelect";
import {
  AdminAccordionRow,
  AdminAccordionShell,
  AdminFilterPills,
  AdminSearchInput,
  useAccordionState,
} from "./AdminListPrimitives";

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function makeEmptyCourseDraft() {
  return {
    title: "",
    slug: "",
    subtitle: "",
    level: "All Business Teams",
    tracks: ["all"],
    badge: "Self-Paced • Certificate",
    badgeTone: "neutral",
    featured: false,
    modulesCount: 5,
    duration: "4 Hours",
    priceGbp: 249,
    priceSuffix: "",
    thinkificPath: "",
    outcomesText: "",
    active: true,
  };
}

function toCourseDraft(course) {
  return {
    title: course.title || "",
    slug: course.slug || "",
    subtitle: course.subtitle || "",
    level: course.level || "All Business Teams",
    tracks: Array.isArray(course.tracks) ? course.tracks : ["all"],
    badge: course.badge || "Self-Paced • Certificate",
    badgeTone: course.badgeTone === "accent" ? "accent" : "neutral",
    featured: Boolean(course.featured),
    modulesCount: course.modulesCount ?? 5,
    duration: course.duration || "4 Hours",
    priceGbp: course.priceGbp ?? 249,
    priceSuffix: course.priceSuffix || "",
    thinkificPath: course.thinkificPath || `/courses/${course.slug || ""}`,
    outcomesText: (course.outcomes || []).join("\n"),
    active: course.active !== false,
  };
}

export default function AdminCoursesTab({
  courses = [],
  onCreateCourse,
  onUpdateCourse,
  onDeleteCourse,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");
  const [editingCourse, setEditingCourse] = useState(null); // null | "new" | course
  const [slugTouched, setSlugTouched] = useState(false);
  const [draft, setDraft] = useState(() => makeEmptyCourseDraft());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const courseAccordion = useAccordionState();

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((c) => {
      if (trackFilter !== "all" && !(c.tracks || []).includes(trackFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        (c.title || "").toLowerCase().includes(q) ||
        (c.subtitle || "").toLowerCase().includes(q) ||
        (c.slug || "").toLowerCase().includes(q) ||
        (c.level || "").toLowerCase().includes(q)
      );
    });
  }, [courses, searchQuery, trackFilter]);

  const trackOptions = useMemo(
    () =>
      ACADEMY_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: cat.label,
        count:
          cat.id === "all"
            ? courses.length
            : courses.filter((c) => (c.tracks || []).includes(cat.id)).length,
      })),
    [courses]
  );

  const openCreateModal = () => {
    setFormError("");
    setSlugTouched(false);
    setDraft(makeEmptyCourseDraft());
    setEditingCourse("new");
  };

  const openEditModal = (course) => {
    setFormError("");
    setSlugTouched(true);
    setDraft(toCourseDraft(course));
    setEditingCourse(course);
  };

  const toggleTrack = (trackId) => {
    if (trackId === "all") return;
    setDraft((prev) => {
      const has = prev.tracks.includes(trackId);
      const next = has
        ? prev.tracks.filter((t) => t !== trackId)
        : [...prev.tracks, trackId];
      return { ...prev, tracks: next.includes("all") ? next : ["all", ...next] };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!draft.title.trim()) {
      setFormError("Course title is required.");
      return;
    }

    const rawLink = draft.thinkificPath.trim();
    if (!rawLink) {
      setFormError(
        "Please insert a course enrollment link (full https:// URL or portal path starting with /)."
      );
      return;
    }
    if (!/^https?:\/\//i.test(rawLink) && !rawLink.startsWith("/")) {
      setFormError(
        "Course enrollment link must start with https://, http://, or /."
      );
      return;
    }
    if (/^https?:\/\//i.test(rawLink)) {
      try {
        new URL(rawLink);
      } catch {
        setFormError("The course enrollment URL is not valid.");
        return;
      }
    }

    const cleanSlug = slugify(draft.slug || draft.title);
    const payload = {
      title: draft.title.trim(),
      slug: cleanSlug,
      id: editingCourse === "new" ? cleanSlug : editingCourse.id || cleanSlug,
      subtitle: draft.subtitle.trim(),
      level: draft.level.trim() || "All Business Teams",
      category: draft.tracks.find((t) => t !== "all") || "all",
      tracks: draft.tracks.includes("all") ? draft.tracks : ["all", ...draft.tracks],
      badge: draft.badge.trim() || "Self-Paced • Certificate",
      badgeTone: draft.badgeTone,
      featured: Boolean(draft.featured),
      modulesCount: Math.max(1, Math.round(Number(draft.modulesCount) || 1)),
      duration: draft.duration.trim() || "4 Hours",
      priceGbp: Number(draft.priceGbp) || 0,
      priceSuffix: draft.priceSuffix.trim(),
      thinkificPath: rawLink,
      outcomes: draft.outcomesText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      active: Boolean(draft.active),
    };

    setSaving(true);
    try {
      if (editingCourse === "new") {
        await onCreateCourse(payload);
      } else {
        await onUpdateCourse(
          editingCourse._id || editingCourse.slug || editingCourse.id,
          payload
        );
      }
      setEditingCourse(null);
    } catch (err) {
      setFormError(err.message || "Unable to save course.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteCourse(
        deleteTarget._id || deleteTarget.slug || deleteTarget.id
      );
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const courseKeys = filteredCourses.map((c) => c._id || c.slug || c.id);

  return (
    <div>
      {/* Clean Two-Row Toolbar: Search + Fixed Single-Line Add Button, Track Filter Pills Below */}
      <div className="d-flex flex-column gap-3 mb-3">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <AdminSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search course title, level, track..."
          />

          <button
            type="button"
            onClick={openCreateModal}
            className="btn btn-sm fw-bold rounded-pill d-inline-flex align-items-center gap-2 flex-shrink-0 border-0"
            style={{
              height: "38px",
              padding: "0 18px",
              fontSize: "13.5px",
              whiteSpace: "nowrap",
              background: "linear-gradient(135deg, #a9fa60 0%, #92ee3e 100%)",
              color: "#0b3937",
              boxShadow: "0 4px 12px rgba(138, 224, 62, 0.25)",
            }}
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add Course</span>
          </button>
        </div>

        <AdminFilterPills
          options={trackOptions}
          activeId={trackFilter}
          onChange={setTrackFilter}
        />
      </div>

      {/* Collapsed-by-Default Academy Courses Ledger */}
      {filteredCourses.length === 0 ? (
        <div
          className="bg-white rounded-4 p-5 text-center border"
          style={{ borderColor: "#dfe9e5" }}
        >
          <GraduationCap size={34} style={{ color: "#799690" }} className="mb-3" />
          <h5 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
            No Academy Courses Found
          </h5>
          <p className="text-muted small mb-3">
            Add a new Academy course or adjust your track filter.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="btn btn-sm fw-bold rounded-pill d-inline-flex align-items-center gap-1"
            style={{
              height: "36px",
              padding: "0 16px",
              backgroundColor: "#a9fa60",
              color: "#0b3937",
              whiteSpace: "nowrap",
            }}
          >
            <Plus size={14} /> Add Course
          </button>
        </div>
      ) : (
        <AdminAccordionShell
          totalCount={filteredCourses.length}
          itemNoun={filteredCourses.length === 1 ? "course" : "courses"}
          allExpanded={courseAccordion.areAllExpanded(courseKeys)}
          onToggleExpandAll={() => courseAccordion.toggleExpandAll(courseKeys)}
          columns={
            <div
              className="px-4 py-2"
              style={{
                backgroundColor: "#f7faf9",
                borderBottom: "1px solid #e4ece9",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.7px",
                textTransform: "uppercase",
                color: "#5b7872",
              }}
            >
              <div className="d-flex align-items-center gap-3">
                <div style={{ width: "26px" }} />
                <div className="row flex-grow-1 g-2 align-items-center">
                  <div className="col-lg-5">Course &amp; Format</div>
                  <div className="col-lg-3">Audience</div>
                  <div className="col-lg-2">Curriculum</div>
                  <div className="col-lg-2 text-lg-end">Price &amp; Status</div>
                </div>
              </div>
            </div>
          }
        >
          {filteredCourses.map((course, index) => {
            const key = course._id || course.slug || course.id;
            const isExpanded = courseAccordion.isExpanded(key);
            const isActive = course.active !== false;
            const thinkificHref = buildThinkificUrl(
              course.thinkificPath || "/courses",
              course.slug
            );

            return (
              <AdminAccordionRow
                key={key}
                expanded={isExpanded}
                isLast={index === filteredCourses.length - 1}
                accentBorderColor={
                  !isActive ? "#e5a3a3" : course.featured ? "#84cc4a" : undefined
                }
                onToggle={() => courseAccordion.toggleKey(key)}
                summary={
                  <div className="row g-2 align-items-center mx-0">
                    <div className="col-12 col-lg-5 min-w-0 px-0 px-lg-2">
                      <div className="d-flex align-items-center gap-2">
                        <span
                          className="fw-bold text-truncate"
                          style={{ color: "#0b3937", fontSize: "14px" }}
                        >
                          {course.title}
                        </span>
                        {course.featured && (
                          <span
                            className="badge rounded-pill px-2 py-0 flex-shrink-0"
                            style={{
                              backgroundColor: "#0b3937",
                              color: "#a9fa60",
                              fontSize: "10px",
                            }}
                          >
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                        {course.badge}
                      </div>
                    </div>

                    <div className="col-6 col-lg-3 min-w-0">
                      <div
                        className="fw-semibold text-truncate"
                        style={{ color: "#35534d", fontSize: "13px" }}
                      >
                        {course.level}
                      </div>
                      <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                        {course.thinkificPath}
                      </div>
                    </div>

                    <div className="col-6 col-lg-2">
                      <div className="small fw-semibold" style={{ color: "#0b3937" }}>
                        <Layers size={12} className="me-1" />
                        {course.modulesCount} {course.modulesCount === 1 ? "Session" : "Modules"}
                      </div>
                      <div className="text-muted" style={{ fontSize: "12px" }}>
                        <Clock size={11} className="me-1" />
                        {course.duration}
                      </div>
                    </div>

                    <div className="col-12 col-lg-2 d-flex align-items-center justify-content-between justify-content-lg-end gap-2">
                      <span
                        className="fw-bold"
                        style={{
                          color: "#0b3937",
                          fontSize: "14px",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        &pound;{course.priceGbp}
                        {course.priceSuffix || ""}
                      </span>
                      <span
                        className="badge rounded-pill px-2 py-1"
                        style={
                          isActive
                            ? {
                                backgroundColor: "#e8fad4",
                                color: "#0b3937",
                                border: "1px solid #b9e986",
                                fontSize: "11px",
                                whiteSpace: "nowrap",
                              }
                            : {
                                backgroundColor: "#fee2e2",
                                color: "#b91c1c",
                                border: "1px solid #fecaca",
                                fontSize: "11px",
                                whiteSpace: "nowrap",
                              }
                        }
                      >
                        {isActive ? "Published" : "Hidden"}
                      </span>
                    </div>
                  </div>
                }
                details={
                  <div>
                    <div className="row g-3 mb-3">
                      <div className="col-lg-7">
                        <div
                          className="p-3 rounded-3 bg-white border h-100"
                          style={{ borderColor: "#dfe9e5" }}
                        >
                          <div
                            className="small fw-bold text-uppercase mb-1"
                            style={{ color: "#5b7872", fontSize: "10.5px", letterSpacing: "0.8px" }}
                          >
                            Course Overview &amp; Outcomes
                          </div>
                          <p className="small text-secondary mb-2" style={{ lineHeight: 1.55 }}>
                            {course.subtitle || "No subtitle provided."}
                          </p>
                          {Array.isArray(course.outcomes) && course.outcomes.length > 0 && (
                            <ul className="mb-0 ps-3 small text-muted" style={{ lineHeight: 1.6 }}>
                              {course.outcomes.map((o, i) => (
                                <li key={i}>{o}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="col-lg-5">
                        <div
                          className="p-3 rounded-3 bg-white border h-100"
                          style={{ borderColor: "#dfe9e5" }}
                        >
                          <div
                            className="small fw-bold text-uppercase mb-2"
                            style={{ color: "#5b7872", fontSize: "10.5px", letterSpacing: "0.8px" }}
                          >
                            Tracks &amp; Enrollment Link
                          </div>
                          <div className="d-flex flex-column gap-2 small">
                            <div className="text-break">
                              <span className="text-muted">Link: </span>
                              <a
                                href={thinkificHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                                style={{ color: "#0b3937" }}
                              >
                                <span>{course.thinkificPath}</span>
                                <ExternalLink size={11} />
                              </a>
                            </div>
                            <div className="text-break">
                              <span className="text-muted">URL Slug: </span>
                              <code>{course.slug}</code>
                            </div>
                            <div className="d-flex flex-wrap gap-1 pt-1">
                              {(course.tracks || []).map((tr) => {
                                const label =
                                  ACADEMY_CATEGORIES.find((c) => c.id === tr)?.label || tr;
                                return (
                                  <span
                                    key={tr}
                                    className="badge rounded-pill"
                                    style={{
                                      backgroundColor: "#eef5f2",
                                      color: "#33514b",
                                      fontSize: "11px",
                                    }}
                                  >
                                    {label}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Toolbar */}
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top">
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(course)}
                          className="btn btn-sm fw-bold rounded-pill d-inline-flex align-items-center gap-1"
                          style={{
                            height: "34px",
                            padding: "0 14px",
                            whiteSpace: "nowrap",
                            backgroundColor: "#0b3937",
                            color: "#a9fa60",
                          }}
                        >
                          <Edit3 size={13} /> Edit Course
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCourse(course._id || course.slug, {
                              featured: !course.featured,
                            })
                          }
                          className="btn btn-sm fw-semibold rounded-pill d-inline-flex align-items-center gap-1"
                          style={{
                            height: "34px",
                            padding: "0 14px",
                            whiteSpace: "nowrap",
                            border: "1px solid #cfe0db",
                            color: "#0b3937",
                            backgroundColor: course.featured ? "#f0fbe4" : "#ffffff",
                          }}
                        >
                          <Star
                            size={13}
                            fill={course.featured ? "#6aa832" : "none"}
                            color={course.featured ? "#6aa832" : "#0b3937"}
                          />
                          {course.featured ? "Featured" : "Feature"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCourse(course._id || course.slug, {
                              active: !isActive,
                            })
                          }
                          className="btn btn-sm fw-semibold rounded-pill d-inline-flex align-items-center gap-1"
                          style={{
                            height: "34px",
                            padding: "0 14px",
                            whiteSpace: "nowrap",
                            border: "1px solid #cfe0db",
                            color: "#0b3937",
                            backgroundColor: "#ffffff",
                          }}
                        >
                          {isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                          {isActive ? "Hide" : "Publish"}
                        </button>
                        <Link
                          href={thinkificHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm fw-semibold rounded-pill d-inline-flex align-items-center gap-1"
                          style={{
                            height: "34px",
                            padding: "0 14px",
                            whiteSpace: "nowrap",
                            border: "1px solid #cfe0db",
                            color: "#0b3937",
                            backgroundColor: "#ffffff",
                          }}
                        >
                          Open Portal <ExternalLink size={12} />
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(course)}
                        aria-label={`Delete ${course.title}`}
                        className="btn btn-sm fw-semibold rounded-pill d-inline-flex align-items-center gap-1"
                        style={{
                          height: "34px",
                          padding: "0 14px",
                          whiteSpace: "nowrap",
                          backgroundColor: "#fef2f2",
                          color: "#b91c1c",
                          border: "1px solid #fecaca",
                        }}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                }
              />
            );
          })}
        </AdminAccordionShell>
      )}

      {/* Add / Edit Course Modal */}
      <AdminModal
        open={Boolean(editingCourse)}
        title={
          editingCourse === "new"
            ? "Add New Academy Course"
            : `Edit Course: ${editingCourse?.title || ""}`
        }
        subtitle="Published courses appear immediately on /academy and link to your enrollment URL."
        onClose={() => setEditingCourse(null)}
        maxWidth="720px"
      >
        <form onSubmit={handleSave}>
          {formError && (
            <div
              className="p-3 rounded-3 mb-3 small fw-semibold"
              style={{
                backgroundColor: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
              }}
            >
              {formError}
            </div>
          )}

          <div className="row g-3">
            <div className="col-md-8">
              <label className="form-label small fw-bold">Course Title *</label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => {
                  const nextTitle = e.target.value;
                  const nextSlug = slugify(nextTitle);
                  setDraft((prev) => ({
                    ...prev,
                    title: nextTitle,
                    slug:
                      editingCourse === "new" && !slugTouched
                        ? nextSlug
                        : prev.slug,
                  }));
                }}
                placeholder="e.g., AI Prompt Engineering for Finance Leaders"
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label small fw-bold">URL Slug</label>
              <input
                type="text"
                value={draft.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setDraft({ ...draft, slug: e.target.value });
                }}
                className="form-control"
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold">Subtitle *</label>
              <input
                type="text"
                required
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                placeholder="Role-specific workflows, governance guardrails, and ROI clinics"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">
                Course Enrollment Link (URL or Path) *
              </label>
              <div className="position-relative">
                <Link2
                  size={15}
                  className="position-absolute top-50 start-0 translate-middle-y ms-3"
                  style={{ color: "#5b7872", pointerEvents: "none" }}
                />
                <input
                  type="text"
                  required
                  value={draft.thinkificPath}
                  onChange={(e) =>
                    setDraft({ ...draft, thinkificPath: e.target.value })
                  }
                  placeholder="https://academy.axonovaconsulting.co.uk/courses/..."
                  className="form-control ps-5"
                />
              </div>
              <div className="text-muted mt-1" style={{ fontSize: "11px" }}>
                Paste any full <code>https://</code> course link or a portal path like <code>/courses/...</code>.
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">Target Audience / Level</label>
              <input
                type="text"
                value={draft.level}
                onChange={(e) => setDraft({ ...draft, level: e.target.value })}
                placeholder="HR & People Professionals"
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Price (&pound; GBP) *</label>
              <input
                type="number"
                min="0"
                step="1"
                required
                value={draft.priceGbp}
                onChange={(e) => setDraft({ ...draft, priceGbp: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Price Suffix</label>
              <input
                type="text"
                value={draft.priceSuffix}
                onChange={(e) =>
                  setDraft({ ...draft, priceSuffix: e.target.value })
                }
                placeholder="/mo (optional)"
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Modules / Sessions</label>
              <input
                type="number"
                min="1"
                step="1"
                value={draft.modulesCount}
                onChange={(e) =>
                  setDraft({ ...draft, modulesCount: e.target.value })
                }
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Duration</label>
              <input
                type="text"
                value={draft.duration}
                onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                placeholder="6 Hours"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">Badge Label</label>
              <input
                type="text"
                value={draft.badge}
                onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
                placeholder="Most Popular • Certificate"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">Badge Highlight Tone</label>
              <AdminSelect
                ariaLabel="Badge highlight tone"
                value={draft.badgeTone}
                onChange={(val) => setDraft({ ...draft, badgeTone: val })}
                options={[
                  {
                    value: "neutral",
                    label: "Neutral Mist",
                    swatch: "#dce6e3",
                  },
                  {
                    value: "accent",
                    label: "Lime Accent",
                    swatch: "#a9fa60",
                  },
                ]}
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold">Filter Tracks</label>
              <div className="d-flex flex-wrap gap-3">
                {ACADEMY_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                  <label
                    key={cat.id}
                    className="d-inline-flex align-items-center gap-2 small cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={draft.tracks.includes(cat.id)}
                      onChange={() => toggleTrack(cat.id)}
                      style={{ accentColor: "#0b3937" }}
                    />
                    {cat.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold">
                Key Outcomes (one per line)
              </label>
              <textarea
                rows={3}
                value={draft.outcomesText}
                onChange={(e) =>
                  setDraft({ ...draft, outcomesText: e.target.value })
                }
                placeholder="Automate compliant policy drafting&#10;Includes prompt workbook & certificate"
                className="form-control"
              />
            </div>

            <div className="col-12 d-flex flex-wrap gap-4">
              <label className="d-inline-flex align-items-center gap-2 small fw-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) =>
                    setDraft({ ...draft, featured: e.target.checked })
                  }
                  style={{ accentColor: "#0b3937" }}
                />
                Mark as Featured course
              </label>
              <label className="d-inline-flex align-items-center gap-2 small fw-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(e) =>
                    setDraft({ ...draft, active: e.target.checked })
                  }
                  style={{ accentColor: "#0b3937" }}
                />
                Published &amp; visible on /academy
              </label>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
            <button
              type="button"
              onClick={() => setEditingCourse(null)}
              className="btn btn-light rounded-pill px-4 fw-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn rounded-pill px-4 fw-bold d-inline-flex align-items-center gap-2"
              style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
            >
              <CheckCircle2 size={16} />
              {saving ? "Saving..." : editingCourse === "new" ? "Create Course" : "Save Changes"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Delete Confirmation Modal */}
      <AdminModal
        open={Boolean(deleteTarget)}
        title="Delete Course"
        subtitle="This permanently removes the course card from the Academy page."
        onClose={() => setDeleteTarget(null)}
        maxWidth="460px"
      >
        <p className="mb-4 small text-secondary" style={{ lineHeight: 1.6 }}>
          Are you sure you want to delete{" "}
          <strong style={{ color: "#0b3937" }}>{deleteTarget?.title}</strong>?
          Learners already enrolled on your external course portal are unaffected.
        </p>
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            className="btn btn-light rounded-pill px-4 fw-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={confirmDelete}
            className="btn rounded-pill px-4 fw-bold text-white"
            style={{ backgroundColor: "#dc2626" }}
          >
            {deleting ? "Deleting..." : "Delete Course"}
          </button>
        </div>
      </AdminModal>
    </div>
  );
}
