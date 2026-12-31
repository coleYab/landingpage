"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  HardDrive,
  Link2,
  Package,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import AdminModal from "./AdminModal";
import AdminSelect from "./AdminSelect";
import {
  AdminAccordionRow,
  AdminAccordionShell,
  AdminFilterPills,
  AdminSearchInput,
  useAccordionState,
} from "./AdminListPrimitives";

const DEFAULT_FORMATS = [
  "Prompt Libraries",
  "Toolkits",
  "Playbooks",
  "Handbooks",
  "Books",
  "Frameworks",
];

const DEFAULT_FUNCTIONS = [
  "HR",
  "Talent Acquisition",
  "L&D",
  "Performance Management",
  "HRBP",
  "Risk Management",
];

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isExternalUrl(value) {
  return /^https?:\/\//i.test(String(value || "").trim());
}

function makeEmptyDraft() {
  return {
    title: "",
    slug: "",
    sku: "",
    shortDescription: "",
    format: "Prompt Libraries",
    functionArea: "HR",
    secondaryFunctionsText: "",
    badge: "Prompt Library • Instant Download",
    individualPriceGbp: 49,
    teamPriceGbp: 199,
    rating: 4.9,
    reviewCount: 12,
    fileFormatsText: "Instant PDF, Notion Template",
    deliveryMode: "url",
    storageKey: "",
    coverTheme: "dark-lime",
    sampleTitle: "",
    sampleBody: "",
    highlightsText: "",
    active: true,
  };
}

function toDraft(product, storageFiles) {
  const existingTarget = String(product.storageKey || "").trim();
  const isUrl = isExternalUrl(existingTarget);
  return {
    title: product.title || "",
    slug: product.slug || "",
    sku: product.sku || "",
    shortDescription: product.shortDescription || "",
    format: product.format || "Prompt Libraries",
    functionArea: product.functionArea || "HR",
    secondaryFunctionsText: (product.secondaryFunctions || []).join(", "),
    badge: product.badge || "",
    individualPriceGbp: product.individualPriceGbp ?? 49,
    teamPriceGbp: product.teamPriceGbp ?? 199,
    rating: product.rating ?? 4.9,
    reviewCount: product.reviewCount ?? 1,
    fileFormatsText: (product.fileFormats || []).join(", "),
    deliveryMode: isUrl ? "url" : "file",
    storageKey:
      existingTarget || storageFiles[0] || "hr-hrbp-ai-prompt-library.pdf",
    coverTheme: product.coverTheme === "light-teal" ? "light-teal" : "dark-lime",
    sampleTitle: product.sampleTitle || "",
    sampleBody: product.sampleBody || "",
    highlightsText: (product.highlights || []).join("\n"),
    active: product.active !== false,
  };
}

export default function AdminProductsTab({
  products = [],
  productSales = {},
  storageFiles = [],
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState("All");
  const [editingProduct, setEditingProduct] = useState(null); // null | "new" | product object
  const [slugTouched, setSlugTouched] = useState(false);
  const [draft, setDraft] = useState(() => makeEmptyDraft(storageFiles));
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const productAccordion = useAccordionState();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (formatFilter !== "All" && p.format !== formatFilter) return false;
      if (!q) return true;
      return (
        (p.title || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.slug || "").toLowerCase().includes(q) ||
        (p.functionArea || "").toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, formatFilter]);

  const formatOptions = useMemo(() => {
    const extras = products
      .map((p) => p.format)
      .filter((f) => f && !DEFAULT_FORMATS.includes(f));
    const names = ["All", ...DEFAULT_FORMATS, ...new Set(extras)];
    return names.map((fmt) => ({
      id: fmt,
      label: fmt === "All" ? "All Formats" : fmt,
      count:
        fmt === "All"
          ? products.length
          : products.filter((p) => p.format === fmt).length,
    }));
  }, [products]);

  const openCreateModal = () => {
    setFormError("");
    setSlugTouched(false);
    setDraft(makeEmptyDraft());
    setEditingProduct("new");
  };

  const openEditModal = (product) => {
    setFormError("");
    setSlugTouched(true);
    setDraft(toDraft(product, storageFiles));
    setEditingProduct(product);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!draft.title.trim()) {
      setFormError("Product title is required.");
      return;
    }

    const rawDelivery = draft.storageKey.trim();
    if (draft.deliveryMode === "url") {
      if (!rawDelivery || !isExternalUrl(rawDelivery)) {
        setFormError(
          "Please insert a valid https:// or http:// delivery link (e.g., Google Drive, Notion, Dropbox, or R2 URL)."
        );
        return;
      }
      try {
        new URL(rawDelivery);
      } catch {
        setFormError("The delivery link URL is not valid.");
        return;
      }
    } else if (!rawDelivery) {
      setFormError("Please select or enter a local delivery file name.");
      return;
    }

    const payload = {
      title: draft.title.trim(),
      slug: slugify(draft.slug || draft.title),
      sku: draft.sku.trim(),
      shortDescription: draft.shortDescription.trim(),
      format: draft.format.trim() || "Prompt Libraries",
      functionArea: draft.functionArea.trim() || "HR",
      secondaryFunctions: draft.secondaryFunctionsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      badge: draft.badge.trim(),
      individualPriceGbp: Number(draft.individualPriceGbp) || 0,
      teamPriceGbp: Number(draft.teamPriceGbp) || 0,
      rating: Number(draft.rating) || 4.9,
      reviewCount: Math.max(0, Math.round(Number(draft.reviewCount) || 0)),
      fileFormats: draft.fileFormatsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      storageKey: rawDelivery,
      coverTheme: draft.coverTheme,
      sampleTitle: draft.sampleTitle.trim(),
      sampleBody: draft.sampleBody.trim(),
      highlights: draft.highlightsText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      active: Boolean(draft.active),
    };

    setSaving(true);
    try {
      if (editingProduct === "new") {
        await onCreateProduct(payload);
      } else {
        await onUpdateProduct(editingProduct._id || editingProduct.slug, payload);
      }
      setEditingProduct(null);
    } catch (err) {
      setFormError(err.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteProduct(deleteTarget._id || deleteTarget.slug);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const productKeys = filteredProducts.map((p) => p._id || p.slug);

  return (
    <div>
      {/* Clean Two-Row Toolbar: Search + Fixed Single-Line Add Button, Filter Pills Below */}
      <div className="d-flex flex-column gap-3 mb-3">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <AdminSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search title, SKU, function..."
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
            <span>Add Product</span>
          </button>
        </div>

        <AdminFilterPills
          options={formatOptions}
          activeId={formatFilter}
          onChange={setFormatFilter}
        />
      </div>

      {/* Collapsed-by-Default Shop Products Ledger */}
      {filteredProducts.length === 0 ? (
        <div
          className="bg-white rounded-4 p-5 text-center border"
          style={{ borderColor: "#dfe9e5" }}
        >
          <Package size={34} style={{ color: "#4e6d67" }} className="mb-3" />
          <h5 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
            No Products Match Filter
          </h5>
          <p className="text-muted small mb-3">
            Add a new digital resource or clear your filter query.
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
            <Plus size={14} /> Add Product
          </button>
        </div>
      ) : (
        <AdminAccordionShell
          totalCount={filteredProducts.length}
          itemNoun={filteredProducts.length === 1 ? "product" : "products"}
          allExpanded={productAccordion.areAllExpanded(productKeys)}
          onToggleExpandAll={() => productAccordion.toggleExpandAll(productKeys)}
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
                  <div className="col-lg-5">Product &amp; SKU</div>
                  <div className="col-lg-2">Format &amp; Area</div>
                  <div className="col-lg-2">Pricing (Ind / Team)</div>
                  <div className="col-lg-1 text-lg-end">Sales</div>
                  <div className="col-lg-2 text-lg-end">Status</div>
                </div>
              </div>
            </div>
          }
        >
          {filteredProducts.map((product, index) => {
            const key = product._id || product.slug;
            const isExpanded = productAccordion.isExpanded(key);
            const isActive = product.active !== false;
            const sales = productSales[product.slug] || {
              unitsSold: 0,
              revenuePence: 0,
            };
            const isDark = product.coverTheme !== "light-teal";

            return (
              <AdminAccordionRow
                key={key}
                expanded={isExpanded}
                isLast={index === filteredProducts.length - 1}
                accentBorderColor={isActive ? undefined : "#e5a3a3"}
                onToggle={() => productAccordion.toggleKey(key)}
                summary={
                  <div className="row g-2 align-items-center mx-0">
                    <div className="col-12 col-lg-5 d-flex align-items-center gap-2 min-w-0 overflow-hidden px-0 px-lg-2">
                      <div
                        className="flex-shrink-0 rounded-2 d-flex align-items-center justify-content-center"
                        style={{
                          width: "32px",
                          height: "38px",
                          background: isDark
                            ? "linear-gradient(145deg, #072624 0%, #0b3937 70%, #165550 100%)"
                            : "linear-gradient(145deg, #e7f5f1 0%, #c6e5dc 100%)",
                          border: isDark ? "1px solid #16514d" : "1px solid #b9dad0",
                          color: isDark ? "#a9fa60" : "#0b3937",
                        }}
                      >
                        <FileText size={14} />
                      </div>
                      <div className="flex-grow-1 min-w-0 overflow-hidden">
                        <div
                          className="fw-bold text-truncate"
                          style={{ color: "#0b3937", fontSize: "14px" }}
                        >
                          {product.title}
                        </div>
                        <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                          {product.sku} &bull; {product.storageKey}
                        </div>
                      </div>
                    </div>

                    <div className="col-6 col-lg-2 min-w-0">
                      <div
                        className="fw-semibold text-truncate"
                        style={{ color: "#0b3937", fontSize: "13px" }}
                      >
                        {product.format}
                      </div>
                      <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                        {product.functionArea}
                      </div>
                    </div>

                    <div className="col-6 col-lg-2">
                      <div
                        className="fw-bold"
                        style={{
                          color: "#0b3937",
                          fontSize: "13.5px",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        &pound;{product.individualPriceGbp}{" "}
                        <span className="fw-normal text-muted">/ &pound;{product.teamPriceGbp}</span>
                      </div>
                      <div className="text-muted" style={{ fontSize: "11.5px" }}>
                        Ind. / Team (15)
                      </div>
                    </div>

                    <div className="col-6 col-lg-1 text-lg-end">
                      <span
                        className="fw-bold"
                        style={{
                          color: sales.unitsSold > 0 ? "#0b3937" : "#78928c",
                          fontSize: "13px",
                        }}
                      >
                        {sales.unitsSold} sold
                      </span>
                      {sales.revenuePence > 0 && (
                        <div className="text-muted" style={{ fontSize: "11px" }}>
                          &pound;{(sales.revenuePence / 100).toFixed(0)}
                        </div>
                      )}
                    </div>

                    <div className="col-6 col-lg-2 d-flex justify-content-lg-end">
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
                        {isActive ? "Active in Shop" : "Hidden Draft"}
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
                            Product Description &amp; Highlights
                          </div>
                          <p className="small text-secondary mb-2" style={{ lineHeight: 1.55 }}>
                            {product.shortDescription || "No description provided."}
                          </p>
                          {Array.isArray(product.highlights) && product.highlights.length > 0 && (
                            <ul className="mb-0 ps-3 small text-muted" style={{ lineHeight: 1.6 }}>
                              {product.highlights.slice(0, 4).map((hl, i) => (
                                <li key={i}>{hl}</li>
                              ))}
                            </ul>
                          )}
                          {(product.sampleTitle || product.sampleBody) && (
                            <div
                              className="mt-2 p-2 px-3 rounded-2 small"
                              style={{ backgroundColor: "#f7faf9", border: "1px solid #e5efec" }}
                            >
                              {product.sampleTitle && (
                                <div className="fw-semibold" style={{ color: "#0b3937" }}>
                                  Sample: {product.sampleTitle}
                                </div>
                              )}
                              {product.sampleBody && (
                                <div className="text-muted">{product.sampleBody}</div>
                              )}
                            </div>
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
                            Catalogue &amp; Delivery Specs
                          </div>
                          <div className="d-flex flex-column gap-2 small">
                            <div className="text-break">
                              <span className="text-muted">
                                {isExternalUrl(product.storageKey)
                                  ? "Delivery Link: "
                                  : "Delivery File: "}
                              </span>
                              {isExternalUrl(product.storageKey) ? (
                                <a
                                  href={product.storageKey}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                                  style={{ color: "#0b3937" }}
                                >
                                  <span>{product.storageKey}</span>
                                  <ExternalLink size={11} />
                                </a>
                              ) : (
                                <code>{product.storageKey}</code>
                              )}
                            </div>
                            <div>
                              <span className="text-muted">URL Slug: </span>
                              <code>/shop/{product.slug}</code>
                            </div>
                            <div>
                              <span className="text-muted">Rating: </span>
                              <span className="fw-semibold" style={{ color: "#0b3937" }}>
                                <Star
                                  size={12}
                                  fill="#eab308"
                                  color="#eab308"
                                  className="me-1"
                                />
                                {product.rating ?? 4.9} ({product.reviewCount ?? 0} reviews)
                              </span>
                            </div>
                            {Array.isArray(product.fileFormats) &&
                              product.fileFormats.length > 0 && (
                                <div className="d-flex flex-wrap gap-1 pt-1">
                                  {product.fileFormats.map((fmt) => (
                                    <span
                                      key={fmt}
                                      className="badge rounded-pill"
                                      style={{
                                        backgroundColor: "#eef5f2",
                                        color: "#33514b",
                                        fontSize: "11px",
                                      }}
                                    >
                                      {fmt}
                                    </span>
                                  ))}
                                </div>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Toolbar */}
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top">
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="btn btn-sm fw-bold rounded-pill d-inline-flex align-items-center gap-1"
                          style={{
                            height: "34px",
                            padding: "0 14px",
                            whiteSpace: "nowrap",
                            backgroundColor: "#0b3937",
                            color: "#a9fa60",
                          }}
                        >
                          <Edit3 size={13} /> Edit Product
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateProduct(product._id || product.slug, {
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
                          href={`/shop/${product.slug}`}
                          target="_blank"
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
                          View in Shop <ExternalLink size={12} />
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(product)}
                        aria-label={`Delete ${product.title}`}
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

      {/* Add / Edit Product Modal */}
      <AdminModal
        open={Boolean(editingProduct)}
        title={
          editingProduct === "new"
            ? "Add New Digital Product"
            : `Edit Product: ${editingProduct?.title || ""}`
        }
        subtitle="Changes sync immediately to /shop, Stripe Checkout, and product pages."
        onClose={() => setEditingProduct(null)}
        maxWidth="760px"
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
              <label className="form-label small fw-bold">Product Title *</label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => {
                  const nextTitle = e.target.value;
                  setDraft((prev) => ({
                    ...prev,
                    title: nextTitle,
                    slug:
                      editingProduct === "new" && !slugTouched
                        ? slugify(nextTitle)
                        : prev.slug,
                  }));
                }}
                placeholder="e.g., AI Procurement & Vendor Due-Diligence Pack"
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label small fw-bold">SKU *</label>
              <input
                type="text"
                value={draft.sku}
                onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
                placeholder="AXN-TK-PR-08"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">URL Slug</label>
              <input
                type="text"
                value={draft.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setDraft({ ...draft, slug: e.target.value });
                }}
                placeholder="ai-procurement-vendor-pack"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">Badge Label</label>
              <input
                type="text"
                value={draft.badge}
                onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
                placeholder="Toolkit • Instant PDF"
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label small fw-bold">Format</label>
              <AdminSelect
                ariaLabel="Product format"
                value={draft.format}
                onChange={(val) => setDraft({ ...draft, format: val })}
                options={[
                  ...DEFAULT_FORMATS.map((f) => ({ value: f, label: f })),
                  ...(!DEFAULT_FORMATS.includes(draft.format) && draft.format
                    ? [{ value: draft.format, label: draft.format }]
                    : []),
                ]}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label small fw-bold">Function Area</label>
              <AdminSelect
                ariaLabel="Function area"
                value={draft.functionArea}
                onChange={(val) => setDraft({ ...draft, functionArea: val })}
                options={[
                  ...DEFAULT_FUNCTIONS.map((fn) => ({ value: fn, label: fn })),
                  ...(!DEFAULT_FUNCTIONS.includes(draft.functionArea) &&
                  draft.functionArea
                    ? [{ value: draft.functionArea, label: draft.functionArea }]
                    : []),
                ]}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label small fw-bold">Cover Theme</label>
              <AdminSelect
                ariaLabel="Cover theme"
                value={draft.coverTheme}
                onChange={(val) => setDraft({ ...draft, coverTheme: val })}
                options={[
                  {
                    value: "dark-lime",
                    label: "Dark Emerald & Lime",
                    swatch: "linear-gradient(135deg, #0b3937 50%, #a9fa60 50%)",
                  },
                  {
                    value: "light-teal",
                    label: "Light Mint & Teal",
                    swatch: "linear-gradient(135deg, #e7f5f1 50%, #1c6b64 50%)",
                  },
                ]}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Individual Price (&pound;) *</label>
              <input
                type="number"
                min="0"
                step="1"
                required
                value={draft.individualPriceGbp}
                onChange={(e) =>
                  setDraft({ ...draft, individualPriceGbp: e.target.value })
                }
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Team (15 Staff) (&pound;) *</label>
              <input
                type="number"
                min="0"
                step="1"
                required
                value={draft.teamPriceGbp}
                onChange={(e) => setDraft({ ...draft, teamPriceGbp: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Rating (0-5)</label>
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={draft.rating}
                onChange={(e) => setDraft({ ...draft, rating: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small fw-bold">Reviews Count</label>
              <input
                type="number"
                min="0"
                step="1"
                value={draft.reviewCount}
                onChange={(e) =>
                  setDraft({ ...draft, reviewCount: e.target.value })
                }
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                <label className="form-label small fw-bold mb-0">
                  Digital Delivery {draft.deliveryMode === "url" ? "Link *" : "File *"}
                </label>
                <div
                  className="d-inline-flex p-1 rounded-pill"
                  style={{
                    backgroundColor: "#eaf2ef",
                    border: "1px solid #d2e2dc",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        deliveryMode: "url",
                        storageKey: isExternalUrl(prev.storageKey)
                          ? prev.storageKey
                          : "",
                      }))
                    }
                    className="btn btn-sm border-0 rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                    style={{
                      height: "24px",
                      padding: "0 10px",
                      fontSize: "11px",
                      ...(draft.deliveryMode === "url"
                        ? { backgroundColor: "#0b3937", color: "#a9fa60" }
                        : { backgroundColor: "transparent", color: "#3d5e57" }),
                    }}
                  >
                    <Link2 size={11} /> Link
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        deliveryMode: "file",
                        storageKey:
                          !isExternalUrl(prev.storageKey) && prev.storageKey
                            ? prev.storageKey
                            : storageFiles[0] || "hr-hrbp-ai-prompt-library.pdf",
                      }))
                    }
                    className="btn btn-sm border-0 rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                    style={{
                      height: "24px",
                      padding: "0 10px",
                      fontSize: "11px",
                      ...(draft.deliveryMode === "file"
                        ? { backgroundColor: "#0b3937", color: "#a9fa60" }
                        : { backgroundColor: "transparent", color: "#3d5e57" }),
                    }}
                  >
                    <HardDrive size={11} /> Local File
                  </button>
                </div>
              </div>

              {draft.deliveryMode === "url" ? (
                <div>
                  <div className="position-relative">
                    <Link2
                      size={15}
                      className="position-absolute top-50 start-0 translate-middle-y ms-3"
                      style={{ color: "#5b7872", pointerEvents: "none" }}
                    />
                    <input
                      type="url"
                      required
                      value={draft.storageKey}
                      onChange={(e) =>
                        setDraft({ ...draft, storageKey: e.target.value })
                      }
                      placeholder="https://drive.google.com/... or notion.so/..."
                      className="form-control ps-5"
                      style={{ height: "42px" }}
                    />
                  </div>
                  <div className="text-muted mt-1" style={{ fontSize: "11px" }}>
                    Buyers redirect here via a 72h / 5-click protected download link after payment.
                  </div>
                </div>
              ) : storageFiles.length > 0 ? (
                <AdminSelect
                  ariaLabel="Local delivery file"
                  value={draft.storageKey}
                  onChange={(val) => setDraft({ ...draft, storageKey: val })}
                  options={[
                    ...storageFiles.map((f) => ({ value: f, label: f })),
                    ...(!storageFiles.includes(draft.storageKey) &&
                    draft.storageKey &&
                    !isExternalUrl(draft.storageKey)
                      ? [{ value: draft.storageKey, label: draft.storageKey }]
                      : []),
                  ]}
                />
              ) : (
                <input
                  type="text"
                  value={draft.storageKey}
                  onChange={(e) =>
                    setDraft({ ...draft, storageKey: e.target.value })
                  }
                  placeholder="hr-hrbp-ai-prompt-library.pdf"
                  className="form-control"
                  style={{ height: "42px" }}
                />
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold">
                Included File Formats (comma separated)
              </label>
              <input
                type="text"
                value={draft.fileFormatsText}
                onChange={(e) =>
                  setDraft({ ...draft, fileFormatsText: e.target.value })
                }
                placeholder="Instant PDF, Notion Template, DOCX Guide"
                className="form-control"
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold">Short Description *</label>
              <textarea
                rows={2}
                required
                value={draft.shortDescription}
                onChange={(e) =>
                  setDraft({ ...draft, shortDescription: e.target.value })
                }
                className="form-control"
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold">
                Highlights (one bullet per line)
              </label>
              <textarea
                rows={3}
                value={draft.highlightsText}
                onChange={(e) =>
                  setDraft({ ...draft, highlightsText: e.target.value })
                }
                placeholder="250+ UK-compliant prompt templates&#10;Built-in data anonymisation checklists"
                className="form-control"
              />
            </div>

            <div className="col-md-5">
              <label className="form-label small fw-bold">Sample Excerpt Title</label>
              <input
                type="text"
                value={draft.sampleTitle}
                onChange={(e) =>
                  setDraft({ ...draft, sampleTitle: e.target.value })
                }
                placeholder="Optional sample heading"
                className="form-control"
              />
            </div>

            <div className="col-md-7">
              <label className="form-label small fw-bold">Sample Excerpt Preview</label>
              <input
                type="text"
                value={draft.sampleBody}
                onChange={(e) =>
                  setDraft({ ...draft, sampleBody: e.target.value })
                }
                placeholder="Optional snippet shown on product detail page"
                className="form-control"
              />
            </div>

            <div className="col-12">
              <label className="d-inline-flex align-items-center gap-2 small fw-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(e) =>
                    setDraft({ ...draft, active: e.target.checked })
                  }
                  style={{ accentColor: "#0b3937" }}
                />
                Published &amp; visible in Digital Shop catalog
              </label>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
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
              {saving ? "Saving..." : editingProduct === "new" ? "Create Product" : "Save Changes"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Delete Confirmation Modal */}
      <AdminModal
        open={Boolean(deleteTarget)}
        title="Delete Product"
        subtitle="This permanently removes the product from your Digital Shop catalog."
        onClose={() => setDeleteTarget(null)}
        maxWidth="460px"
      >
        <p className="mb-4 small text-secondary" style={{ lineHeight: 1.6 }}>
          Are you sure you want to delete{" "}
          <strong style={{ color: "#0b3937" }}>{deleteTarget?.title}</strong>? Past
          order records keep their historical item details intact.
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
            {deleting ? "Deleting..." : "Delete Product"}
          </button>
        </div>
      </AdminModal>
    </div>
  );
}
