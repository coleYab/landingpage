"use client";
import React, { useCallback, useState } from "react";
import { ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown, Search } from "lucide-react";

/**
 * Shared collapsed-by-default accordion state helper across Admin tabs.
 */
export function useAccordionState() {
  const [expandedMap, setExpandedMap] = useState({});

  const isExpanded = useCallback((key) => Boolean(expandedMap[key]), [expandedMap]);

  const toggleKey = useCallback((key) => {
    setExpandedMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const areAllExpanded = useCallback(
    (keys) => keys.length > 0 && keys.every((k) => Boolean(expandedMap[k])),
    [expandedMap]
  );

  const toggleExpandAll = useCallback((keys) => {
    setExpandedMap((prev) => {
      const currentlyAll = keys.length > 0 && keys.every((k) => Boolean(prev[k]));
      if (currentlyAll) {
        const next = { ...prev };
        for (const k of keys) delete next[k];
        return next;
      }
      const next = { ...prev };
      for (const k of keys) next[k] = true;
      return next;
    });
  }, []);

  return { isExpanded, toggleKey, areAllExpanded, toggleExpandAll };
}

/**
 * Shared compact search bar used across Admin list tabs.
 */
export function AdminSearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
}) {
  return (
    <div
      className="position-relative"
      style={{ width: "100%", maxWidth: "360px", minWidth: "220px", height: "38px" }}
    >
      <Search
        size={15}
        className="position-absolute top-50 start-0 translate-middle-y ms-3"
        style={{ color: "#5c7a74", pointerEvents: "none" }}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        className="form-control form-control-sm ps-5"
        style={{
          borderRadius: "999px",
          borderColor: "#cfe0db",
          height: "38px",
          fontSize: "13.5px",
          backgroundColor: "#ffffff",
        }}
      />
    </div>
  );
}

/**
 * Shared horizontal single-line filter pills row.
 */
export function AdminFilterPills({ options, activeId, onChange }) {
  return (
    <div className="d-flex flex-wrap align-items-center gap-2">
      {options.map((opt) => {
        const active = activeId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className="btn btn-sm rounded-pill fw-semibold d-inline-flex align-items-center gap-1"
            style={{
              height: "32px",
              padding: "0 13px",
              fontSize: "12.5px",
              whiteSpace: "nowrap",
              ...(active
                ? {
                    backgroundColor: "#0b3937",
                    color: "#a9fa60",
                    border: "1px solid #0b3937",
                  }
                : {
                    backgroundColor: "#ffffff",
                    color: "#35534d",
                    border: "1px solid #d3e2dd",
                  }),
            }}
          >
            <span>{opt.label}</span>
            {typeof opt.count === "number" && (
              <span
                style={{
                  fontSize: "11px",
                  opacity: active ? 0.9 : 0.65,
                }}
              >
                ({opt.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Shared ledger container shell with item count, Expand/Collapse All trigger, and desktop header row.
 */
export function AdminAccordionShell({
  totalCount,
  itemNoun = "items",
  allExpanded,
  onToggleExpandAll,
  columns,
  children,
}) {
  return (
    <div
      className="bg-white rounded-4 border shadow-sm overflow-hidden"
      style={{ borderColor: "#dce8e4" }}
    >
      {/* Top Meta Strip */}
      <div
        className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 px-md-4 py-2"
        style={{
          backgroundColor: "#f7faf9",
          borderBottom: "1px solid #e4ece9",
        }}
      >
        <div className="small fw-semibold" style={{ color: "#4e6d67", fontSize: "12px" }}>
          Showing <strong style={{ color: "#0b3937" }}>{totalCount}</strong> {itemNoun}{" "}
          <span className="text-muted fw-normal d-none d-sm-inline">
            &bull; Click any row to expand details
          </span>
        </div>

        {totalCount > 0 && onToggleExpandAll && (
          <button
            type="button"
            onClick={onToggleExpandAll}
            className="btn btn-sm fw-semibold rounded-pill d-inline-flex align-items-center gap-1"
            style={{
              height: "28px",
              padding: "0 11px",
              fontSize: "12px",
              whiteSpace: "nowrap",
              backgroundColor: "#ffffff",
              color: "#35534d",
              border: "1px solid #d5e3de",
            }}
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp size={13} /> Collapse all
              </>
            ) : (
              <>
                <ChevronsUpDown size={13} /> Expand all
              </>
            )}
          </button>
        )}
      </div>

      {/* Desktop Column Headers */}
      {columns && <div className="d-none d-lg-block">{columns}</div>}

      {/* Rows */}
      <div>{children}</div>
    </div>
  );
}

/**
 * Accessible collapsible list row: renders a summary button header and conditional recessed detail pane.
 */
export function AdminAccordionRow({
  expanded,
  onToggle,
  summary,
  details,
  isLast = false,
  accentBorderColor,
}) {
  return (
    <div
      style={{
        borderBottom: isLast ? "none" : "1px solid #ebf1ef",
        borderLeft: accentBorderColor
          ? `3px solid ${accentBorderColor}`
          : expanded
          ? "3px solid #0b3937"
          : "3px solid transparent",
        transition: "background-color 140ms ease, border-color 140ms ease",
      }}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className="w-100 text-start border-0 d-block px-3 px-md-4 py-3"
        style={{
          minWidth: 0,
          maxWidth: "100%",
          overflow: "hidden",
          backgroundColor: expanded ? "#f4f9f7" : "#ffffff",
          cursor: "pointer",
          transition: "background-color 140ms ease",
        }}
        onMouseEnter={(e) => {
          if (!expanded) e.currentTarget.style.backgroundColor = "#f8fbfa";
        }}
        onMouseLeave={(e) => {
          if (!expanded) e.currentTarget.style.backgroundColor = "#ffffff";
        }}
      >
        <div className="d-flex align-items-center gap-2 gap-md-3" style={{ minWidth: 0 }}>
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
            style={{
              width: "26px",
              height: "26px",
              backgroundColor: expanded ? "#0b3937" : "#eef4f2",
              color: expanded ? "#a9fa60" : "#385751",
              transition: "all 150ms ease",
            }}
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
          <div className="flex-grow-1 min-w-0 overflow-hidden">{summary}</div>
        </div>
      </button>

      {expanded && (
        <div
          className="px-3 px-md-4 py-3 py-md-4"
          style={{
            backgroundColor: "#f8fbfa",
            borderTop: "1px solid #e3ece9",
          }}
        >
          {details}
        </div>
      )}
    </div>
  );
}
