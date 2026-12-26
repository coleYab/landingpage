"use client";
import React, { useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  CreditCard,
  Download,
  FileText,
  Receipt,
  ShoppingBag,
  User,
} from "lucide-react";
import {
  AdminAccordionRow,
  AdminAccordionShell,
  AdminFilterPills,
  AdminSearchInput,
  useAccordionState,
} from "./AdminListPrimitives";

const STATUS_BADGES = {
  paid: { bg: "#e8fad4", color: "#0b3937", border: "#b9e986", label: "Paid" },
  free_confirmed: {
    bg: "#e6f4ff",
    color: "#0b4f71",
    border: "#b4def7",
    label: "Free Confirmed",
  },
  pending: { bg: "#fff8e1", color: "#7c5800", border: "#f3dc91", label: "Pending" },
  refunded: { bg: "#f3f4f6", color: "#4b5563", border: "#d1d5db", label: "Refunded" },
  failed: { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca", label: "Failed" },
};

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return String(iso);
  }
}

export default function AdminOrdersTab({
  orders = [],
  bookings = [],
  onUpdateOrderStatus,
}) {
  const [viewMode, setViewMode] = useState("shop"); // "shop" | "bookings"
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const orderAccordion = useAccordionState();
  const bookingAccordion = useAccordionState();

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const status = order.paymentStatus || "paid";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (!q) return true;
      const itemMatch = (order.items || []).some((it) =>
        (it.title || it.slug || "").toLowerCase().includes(q)
      );
      return (
        (order.orderNumber || "").toLowerCase().includes(q) ||
        (order.invoiceNumber || "").toLowerCase().includes(q) ||
        (order.customerEmail || "").toLowerCase().includes(q) ||
        (order.customerName || "").toLowerCase().includes(q) ||
        (order.companyName || "").toLowerCase().includes(q) ||
        itemMatch
      );
    });
  }, [orders, searchQuery, statusFilter]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const status = b.paymentStatus || "free_confirmed";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (!q) return true;
      return (
        (b.bookingRef || "").toLowerCase().includes(q) ||
        (b.sessionTitle || "").toLowerCase().includes(q) ||
        (b.email || "").toLowerCase().includes(q) ||
        (b.name || "").toLowerCase().includes(q)
      );
    });
  }, [bookings, searchQuery, statusFilter]);

  const statusOptions = useMemo(() => {
    const list = viewMode === "shop" ? orders : bookings;
    const countBy = (id) =>
      id === "all"
        ? list.length
        : list.filter(
            (r) =>
              (r.paymentStatus || (viewMode === "shop" ? "paid" : "free_confirmed")) === id
          ).length;

    return [
      { id: "all", label: "All", count: countBy("all") },
      { id: "paid", label: "Paid", count: countBy("paid") },
      ...(viewMode === "bookings"
        ? [{ id: "free_confirmed", label: "Free Confirmed", count: countBy("free_confirmed") }]
        : []),
      { id: "pending", label: "Pending", count: countBy("pending") },
      { id: "refunded", label: "Refunded", count: countBy("refunded") },
    ];
  }, [viewMode, orders, bookings]);

  const handleStatusChange = async (order, nextStatus) => {
    const key = order._id || order.orderNumber;
    if ((order.paymentStatus || "paid") === nextStatus) return;
    setUpdatingId(key);
    try {
      await onUpdateOrderStatus(key, nextStatus);
    } finally {
      setUpdatingId(null);
    }
  };

  const orderKeys = filteredOrders.map((o) => o._id || o.orderNumber);
  const bookingKeys = filteredBookings.map((b) => b._id || b.bookingRef);

  return (
    <div>
      {/* Clean Two-Row Toolbar */}
      <div className="d-flex flex-column gap-3 mb-3">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          {/* Crisp Non-Wrapping Segmented Mode Switcher */}
          <div
            className="d-inline-flex p-1 rounded-3 align-self-start"
            style={{
              backgroundColor: "#e6efec",
              border: "1px solid #d5e3de",
              whiteSpace: "nowrap",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setViewMode("shop");
                setStatusFilter("all");
              }}
              className="btn btn-sm border-0 fw-bold d-inline-flex align-items-center gap-2"
              style={{
                height: "34px",
                padding: "0 14px",
                borderRadius: "7px",
                fontSize: "13px",
                whiteSpace: "nowrap",
                ...(viewMode === "shop"
                  ? { backgroundColor: "#0b3937", color: "#a9fa60" }
                  : { backgroundColor: "transparent", color: "#34524c" }),
              }}
            >
              <ShoppingBag size={14} />
              <span>Shop Purchases ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("bookings");
                setStatusFilter("all");
              }}
              className="btn btn-sm border-0 fw-bold d-inline-flex align-items-center gap-2"
              style={{
                height: "34px",
                padding: "0 14px",
                borderRadius: "7px",
                fontSize: "13px",
                whiteSpace: "nowrap",
                ...(viewMode === "bookings"
                  ? { backgroundColor: "#0b3937", color: "#a9fa60" }
                  : { backgroundColor: "transparent", color: "#34524c" }),
              }}
            >
              <Calendar size={14} />
              <span>Bookings ({bookings.length})</span>
            </button>
          </div>

          <AdminSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={
              viewMode === "shop"
                ? "Search order #, buyer, product..."
                : "Search booking ref, client, session..."
            }
          />
        </div>

        <AdminFilterPills
          options={statusOptions}
          activeId={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {/* Digital Shop Orders Ledger */}
      {viewMode === "shop" ? (
        filteredOrders.length === 0 ? (
          <div
            className="bg-white rounded-4 p-5 text-center border"
            style={{ borderColor: "#dfe9e5" }}
          >
            <ShoppingBag size={34} style={{ color: "#799690" }} className="mb-3" />
            <h5 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
              No Shop Purchases Found
            </h5>
            <p className="text-muted small mb-0">
              {orders.length === 0
                ? "Completed Stripe digital shop orders will appear here with buyer details, items bought, licence tier, and receipts."
                : "Try adjusting your search or status filter."}
            </p>
          </div>
        ) : (
          <AdminAccordionShell
            totalCount={filteredOrders.length}
            itemNoun={filteredOrders.length === 1 ? "order" : "orders"}
            allExpanded={orderAccordion.areAllExpanded(orderKeys)}
            onToggleExpandAll={() => orderAccordion.toggleExpandAll(orderKeys)}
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
                    <div className="col-lg-3">Order</div>
                    <div className="col-lg-3">Buyer</div>
                    <div className="col-lg-3">Items Bought</div>
                    <div className="col-lg-3 text-lg-end">Total &amp; Status</div>
                  </div>
                </div>
              </div>
            }
          >
            {filteredOrders.map((order, index) => {
              const orderKey = order._id || order.orderNumber;
              const isExpanded = orderAccordion.isExpanded(orderKey);
              const status = order.paymentStatus || "paid";
              const badge = STATUS_BADGES[status] || STATUS_BADGES.paid;
              const items = order.items || [];
              const totalUnits = items.reduce((s, it) => s + (Number(it.quantity) || 1), 0);
              const firstTitle = items[0]?.title || "Digital Resource";
              const extraLines = Math.max(0, items.length - 1);
              const downloadCount = Number(order.downloadCount) || 0;
              const maxDownloads = Number(order.maxDownloads) || 5;
              const downloadPct = Math.min(100, Math.round((downloadCount / maxDownloads) * 100));

              return (
                <AdminAccordionRow
                  key={orderKey}
                  expanded={isExpanded}
                  isLast={index === filteredOrders.length - 1}
                  onToggle={() => orderAccordion.toggleKey(orderKey)}
                  summary={
                    <div className="row g-2 align-items-center mx-0">
                      <div className="col-12 col-lg-3 px-0 px-lg-2">
                        <div className="fw-bold" style={{ color: "#0b3937", fontSize: "14.5px" }}>
                          {order.orderNumber}
                        </div>
                        <div className="text-muted" style={{ fontSize: "12px" }}>
                          {formatDate(order.createdAt)} &bull; {order.paymentMethodLabel || "Card"}
                        </div>
                      </div>

                      <div className="col-12 col-sm-6 col-lg-3 min-w-0">
                        <div
                          className="fw-semibold text-truncate"
                          style={{ color: "#0b3937", fontSize: "13.5px" }}
                        >
                          {order.customerName || "Customer"}
                        </div>
                        <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                          {order.customerEmail}
                        </div>
                      </div>

                      <div className="col-12 col-sm-6 col-lg-3 min-w-0">
                        <div
                          className="fw-semibold text-truncate"
                          style={{ color: "#0b3937", fontSize: "13px" }}
                        >
                          {firstTitle}
                          {extraLines > 0 ? ` +${extraLines} more` : ""}
                        </div>
                        <div className="text-muted" style={{ fontSize: "12px" }}>
                          {items.length} {items.length === 1 ? "product" : "products"} &bull;{" "}
                          {totalUnits} {totalUnits === 1 ? "unit" : "units"}
                        </div>
                      </div>

                      <div className="col-12 col-lg-3 d-flex align-items-center justify-content-between justify-content-lg-end gap-2">
                        <span
                          className="fw-bold"
                          style={{
                            color: "#0b3937",
                            fontSize: "15px",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          &pound;{((Number(order.totalPence) || 0) / 100).toFixed(2)} GBP
                        </span>
                        <span
                          className="badge rounded-pill px-2 py-1 text-uppercase"
                          style={{
                            backgroundColor: badge.bg,
                            color: badge.color,
                            border: `1px solid ${badge.border}`,
                            fontSize: "10.5px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {badge.label}
                        </span>
                      </div>
                    </div>
                  }
                  details={
                    <div>
                      {/* Action & Transaction Metadata Strip */}
                      <div className="d-flex flex-column flex-xl-row justify-content-between align-items-xl-center gap-3 pb-3 mb-3 border-bottom">
                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <span
                            className="badge rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                            style={{
                              backgroundColor: "#ffffff",
                              border: "1px solid #d5e3de",
                              color: "#0b3937",
                              fontSize: "11.5px",
                            }}
                          >
                            <Receipt size={12} /> {order.invoiceNumber || "—"}
                          </span>
                          <span
                            className="badge rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                            style={{
                              backgroundColor: "#ffffff",
                              border: "1px solid #d5e3de",
                              color: "#3f5d57",
                              fontSize: "11.5px",
                            }}
                          >
                            <CreditCard size={12} /> {order.paymentMethodLabel || "Card"}
                          </span>
                          {order.stripePaymentIntentId && (
                            <code
                              className="px-2 py-1 rounded-2 bg-white border"
                              style={{
                                fontSize: "11px",
                                color: "#4e6d67",
                                borderColor: "#d5e3de",
                              }}
                            >
                              {order.stripePaymentIntentId}
                            </code>
                          )}
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-2">
                          {/* Status Segmented Switcher (replaces double-arrow native select) */}
                          <div
                            className="d-inline-flex p-1 rounded-pill bg-white border"
                            style={{ borderColor: "#cfe0db" }}
                            role="group"
                            aria-label={`Payment status for ${order.orderNumber}`}
                          >
                            {["paid", "pending", "refunded", "failed"].map((st) => {
                              const isCurrent = status === st;
                              const stBadge = STATUS_BADGES[st];
                              return (
                                <button
                                  key={st}
                                  type="button"
                                  disabled={updatingId === orderKey}
                                  onClick={() => handleStatusChange(order, st)}
                                  className="btn btn-sm rounded-pill border-0 fw-semibold text-capitalize"
                                  style={{
                                    height: "28px",
                                    padding: "0 11px",
                                    fontSize: "12px",
                                    whiteSpace: "nowrap",
                                    ...(isCurrent
                                      ? {
                                          backgroundColor:
                                            st === "failed"
                                              ? "#b91c1c"
                                              : st === "paid"
                                              ? "#0b3937"
                                              : stBadge.color,
                                          color: st === "paid" ? "#a9fa60" : "#ffffff",
                                        }
                                      : {
                                          backgroundColor: "transparent",
                                          color: "#4e6d67",
                                        }),
                                  }}
                                >
                                  {st}
                                </button>
                              );
                            })}
                          </div>

                          {order.downloadToken && (
                            <a
                              href={`/api/shop/receipt/${order.downloadToken}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm fw-bold rounded-pill d-inline-flex align-items-center gap-1"
                              style={{
                                height: "34px",
                                padding: "0 14px",
                                fontSize: "12.5px",
                                whiteSpace: "nowrap",
                                border: "1px solid #cfe0db",
                                color: "#0b3937",
                                backgroundColor: "#ffffff",
                              }}
                            >
                              <FileText size={13} /> Receipt PDF
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Two-Column Expanded Content */}
                      <div className="row g-3">
                        <div className="col-lg-4">
                          <div
                            className="p-3 rounded-3 bg-white border h-100 d-flex flex-column justify-content-between gap-3"
                            style={{ borderColor: "#dfe9e5" }}
                          >
                            <div>
                              <div
                                className="small fw-bold text-uppercase mb-2 d-flex align-items-center gap-1"
                                style={{
                                  color: "#5b7872",
                                  fontSize: "10.5px",
                                  letterSpacing: "0.8px",
                                }}
                              >
                                <User size={12} /> Customer &amp; Tax Info
                              </div>
                              <div className="fw-bold" style={{ color: "#0b3937", fontSize: "14.5px" }}>
                                {order.customerName || "Customer"}
                              </div>
                              <div className="small text-muted text-break mb-2">
                                {order.customerEmail}
                              </div>
                              {(order.companyName || order.vatId) ? (
                                <div className="small" style={{ color: "#35534d" }}>
                                  {order.companyName}
                                  {order.vatId ? ` (VAT: ${order.vatId})` : ""}
                                </div>
                              ) : (
                                <div className="small text-muted" style={{ fontSize: "12px" }}>
                                  Standard individual checkout
                                </div>
                              )}
                            </div>

                            <div className="pt-2 border-top">
                              <div className="d-flex justify-content-between align-items-center small mb-1">
                                <span className="fw-semibold" style={{ color: "#4e6d67" }}>
                                  <Download size={12} className="me-1" />
                                  Delivery Downloads
                                </span>
                                <span className="fw-bold" style={{ color: "#0b3937" }}>
                                  {downloadCount} / {maxDownloads}
                                </span>
                              </div>
                              <div
                                className="rounded-pill overflow-hidden mb-1"
                                style={{ height: "6px", backgroundColor: "#e6efec" }}
                              >
                                <div
                                  style={{
                                    width: `${downloadPct}%`,
                                    height: "100%",
                                    backgroundColor: "#0b3937",
                                  }}
                                />
                              </div>
                              {order.tokenExpiresAt && (
                                <div className="text-muted" style={{ fontSize: "11px" }}>
                                  Expires {formatDate(order.tokenExpiresAt)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="col-lg-8">
                          <div
                            className="rounded-3 bg-white border overflow-hidden h-100"
                            style={{ borderColor: "#dfe9e5" }}
                          >
                            <div className="table-responsive">
                              <table className="table align-middle mb-0" style={{ fontSize: "13px" }}>
                                <thead style={{ backgroundColor: "#f3f8f6", color: "#4e6d67" }}>
                                  <tr
                                    style={{
                                      fontSize: "11px",
                                      textTransform: "uppercase",
                                      letterSpacing: "0.6px",
                                    }}
                                  >
                                    <th className="py-2 px-3">Resource Purchased</th>
                                    <th className="py-2">Licence</th>
                                    <th className="py-2 text-end">Qty</th>
                                    <th className="py-2 text-end">Unit</th>
                                    <th className="py-2 px-3 text-end">Subtotal</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {items.map((item, idx) => {
                                    const unitPence = Number(item.unitPricePence) || 0;
                                    const qty = Number(item.quantity) || 1;
                                    return (
                                      <tr key={`${item.slug}-${item.license}-${idx}`}>
                                        <td className="px-3 py-2">
                                          <div className="fw-semibold" style={{ color: "#0b3937" }}>
                                            {item.title}
                                          </div>
                                          {Array.isArray(item.fileFormats) &&
                                            item.fileFormats.length > 0 && (
                                              <div className="text-muted" style={{ fontSize: "11px" }}>
                                                {item.fileFormats.join(" • ")}
                                              </div>
                                            )}
                                        </td>
                                        <td className="py-2">
                                          <span
                                            className="badge rounded-pill"
                                            style={{
                                              backgroundColor:
                                                item.license === "team" ? "#0b3937" : "#eaf3f0",
                                              color:
                                                item.license === "team" ? "#a9fa60" : "#0b3937",
                                              fontSize: "10.5px",
                                              whiteSpace: "nowrap",
                                            }}
                                          >
                                            {item.license === "team"
                                              ? "Team (15 Staff)"
                                              : "Individual"}
                                          </span>
                                        </td>
                                        <td className="py-2 text-end fw-semibold">{qty}</td>
                                        <td className="py-2 text-end text-muted">
                                          &pound;{(unitPence / 100).toFixed(2)}
                                        </td>
                                        <td
                                          className="px-3 py-2 text-end fw-bold"
                                          style={{ color: "#0b3937" }}
                                        >
                                          &pound;{((unitPence * qty) / 100).toFixed(2)}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                                <tfoot style={{ backgroundColor: "#fafcfb" }}>
                                  <tr>
                                    <td
                                      colSpan={4}
                                      className="px-3 py-2 text-end small fw-semibold text-muted"
                                    >
                                      Order Total Paid (GBP)
                                    </td>
                                    <td
                                      className="px-3 py-2 text-end fw-bold"
                                      style={{ color: "#0b3937", fontSize: "14.5px" }}
                                    >
                                      &pound;{((Number(order.totalPence) || 0) / 100).toFixed(2)}
                                    </td>
                                  </tr>
                                </tfoot>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                />
              );
            })}
          </AdminAccordionShell>
        )
      ) : filteredBookings.length === 0 ? (
        <div
          className="bg-white rounded-4 p-5 text-center border"
          style={{ borderColor: "#dfe9e5" }}
        >
          <Calendar size={34} style={{ color: "#799690" }} className="mb-3" />
          <h5 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
            No Bookings Found
          </h5>
          <p className="text-muted small mb-0">
            Consultation and 1:1 coaching sessions booked via <code>/book</code> appear here.
          </p>
        </div>
      ) : (
        <AdminAccordionShell
          totalCount={filteredBookings.length}
          itemNoun={filteredBookings.length === 1 ? "booking" : "bookings"}
          allExpanded={bookingAccordion.areAllExpanded(bookingKeys)}
          onToggleExpandAll={() => bookingAccordion.toggleExpandAll(bookingKeys)}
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
                  <div className="col-lg-3">Booking Ref</div>
                  <div className="col-lg-3">Client</div>
                  <div className="col-lg-3">Session &amp; Schedule</div>
                  <div className="col-lg-3 text-lg-end">Fee &amp; Status</div>
                </div>
              </div>
            </div>
          }
        >
          {filteredBookings.map((b, index) => {
            const bookingKey = b._id || b.bookingRef;
            const isExpanded = bookingAccordion.isExpanded(bookingKey);
            const badge =
              STATUS_BADGES[b.paymentStatus || "free_confirmed"] ||
              STATUS_BADGES.free_confirmed;

            return (
              <AdminAccordionRow
                key={bookingKey}
                expanded={isExpanded}
                isLast={index === filteredBookings.length - 1}
                onToggle={() => bookingAccordion.toggleKey(bookingKey)}
                summary={
                  <div className="row g-2 align-items-center mx-0">
                    <div className="col-12 col-lg-3 px-0 px-lg-2">
                      <div className="fw-bold" style={{ color: "#0b3937", fontSize: "14px" }}>
                        {b.bookingRef}
                      </div>
                      <div className="text-muted" style={{ fontSize: "12px" }}>
                        Booked {formatDate(b.createdAt)}
                      </div>
                    </div>

                    <div className="col-12 col-sm-6 col-lg-3 min-w-0">
                      <div
                        className="fw-semibold text-truncate"
                        style={{ color: "#0b3937", fontSize: "13.5px" }}
                      >
                        {b.name}
                      </div>
                      <div className="text-muted text-truncate" style={{ fontSize: "12px" }}>
                        {b.email}
                      </div>
                    </div>

                    <div className="col-12 col-sm-6 col-lg-3 min-w-0">
                      <div
                        className="fw-semibold text-truncate"
                        style={{ color: "#0b3937", fontSize: "13px" }}
                      >
                        {b.sessionTitle}
                      </div>
                      <div className="text-muted" style={{ fontSize: "12px" }}>
                        {b.scheduledDate} at {b.scheduledTimeLondon} (London)
                      </div>
                    </div>

                    <div className="col-12 col-lg-3 d-flex align-items-center justify-content-between justify-content-lg-end gap-2">
                      <span className="fw-bold" style={{ color: "#0b3937", fontSize: "14.5px" }}>
                        {b.priceGbp > 0 ? `£${b.priceGbp} GBP` : "Free"}
                      </span>
                      <span
                        className="badge rounded-pill px-2 py-1 text-uppercase"
                        style={{
                          backgroundColor: badge.bg,
                          color: badge.color,
                          border: `1px solid ${badge.border}`,
                          fontSize: "10.5px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                  </div>
                }
                details={
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div
                        className="p-3 rounded-3 bg-white border h-100"
                        style={{ borderColor: "#dfe9e5" }}
                      >
                        <div
                          className="small fw-bold text-uppercase mb-2 d-flex align-items-center gap-1"
                          style={{ color: "#5b7872", fontSize: "10.5px", letterSpacing: "0.8px" }}
                        >
                          <Clock size={12} /> Session &amp; Notes
                        </div>
                        <div className="small mb-1">
                          <strong style={{ color: "#0b3937" }}>Duration:</strong>{" "}
                          {b.durationMinutes || 30} minutes ({b.timezone || "Europe/London"})
                        </div>
                        <div className="small mb-1">
                          <strong style={{ color: "#0b3937" }}>Focus Topic:</strong>{" "}
                          {b.focusTopic || "None specified"}
                        </div>
                        {typeof b.assessmentScore === "number" && (
                          <div className="small">
                            <strong style={{ color: "#0b3937" }}>Assessment Score:</strong>{" "}
                            {b.assessmentScore}%
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div
                        className="p-3 rounded-3 bg-white border h-100"
                        style={{ borderColor: "#dfe9e5" }}
                      >
                        <div
                          className="small fw-bold text-uppercase mb-2 d-flex align-items-center gap-1"
                          style={{ color: "#5b7872", fontSize: "10.5px", letterSpacing: "0.8px" }}
                        >
                          <CreditCard size={12} /> Payment &amp; Confirmation
                        </div>
                        <div className="small mb-1">
                          <strong style={{ color: "#0b3937" }}>Status:</strong>{" "}
                          {b.status || "confirmed"}
                        </div>
                        {b.stripeSessionId && (
                          <div className="small mb-1 text-break">
                            <strong style={{ color: "#0b3937" }}>Stripe Session:</strong>{" "}
                            <code>{b.stripeSessionId}</code>
                          </div>
                        )}
                        <div className="small text-muted">
                          Confirmation sent:{" "}
                          {b.confirmationEmailSentAt
                            ? formatDate(b.confirmationEmailSentAt)
                            : "Logged locally"}
                        </div>
                      </div>
                    </div>
                  </div>
                }
              />
            );
          })}
        </AdminAccordionShell>
      )}
    </div>
  );
}
