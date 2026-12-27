"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

/**
 * Custom styled dropdown matching Axonova's emerald/lime design system.
 * Renders its popup in a portal with fixed coordinates so it never clips
 * inside scrollable modals or containers.
 */
export default function AdminSelect({
  value,
  options = [],
  onChange,
  placeholder = "Select an option...",
  id,
  ariaLabel,
  disabled = false,
  height = "42px",
  borderRadius = "10px",
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuStyle, setMenuStyle] = useState(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value) || null;

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const estimatedHeight = Math.min(options.length * 40 + 16, 260);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < estimatedHeight + 12 && rect.top > estimatedHeight + 12;

    setMenuStyle({
      position: "fixed",
      left: `${rect.left}px`,
      width: `${rect.width}px`,
      ...(openUp
        ? { bottom: `${window.innerHeight - rect.top + 6}px` }
        : { top: `${rect.bottom + 6}px` }),
      zIndex: 1200,
    });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const idx = options.findIndex((o) => o.value === value);
    setHighlightedIndex(idx >= 0 ? idx : 0);

    const handleScrollOrResize = () => updatePosition();
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);
    return () => {
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, options.length, value]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          options.length === 0 ? -1 : (prev + 1) % options.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          options.length === 0 ? -1 : (prev - 1 + options.length) % options.length
        );
      } else if (e.key === "Enter" && highlightedIndex >= 0 && options[highlightedIndex]) {
        e.preventDefault();
        onChange(options[highlightedIndex].value);
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, options, highlightedIndex, onChange]);

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className="w-100 d-flex align-items-center justify-content-between gap-2 text-start"
        style={{
          height,
          padding: "0 13px",
          borderRadius,
          border: open ? "1.5px solid #0b3937" : "1px solid #cfe0db",
          backgroundColor: disabled ? "#f3f6f5" : "#fbfdfc",
          color: selectedOption ? "#0b3937" : "#6c847e",
          fontSize: "13.5px",
          fontWeight: selectedOption ? 500 : 400,
          boxShadow: open
            ? "0 0 0 3px rgba(11, 57, 55, 0.11)"
            : "0 1px 2px rgba(11, 57, 55, 0.04)",
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease",
        }}
      >
        <span className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
          {selectedOption?.swatch && (
            <span
              aria-hidden="true"
              className="flex-shrink-0 rounded-circle"
              style={{
                width: "12px",
                height: "12px",
                background: selectedOption.swatch,
                border: "1px solid rgba(11,57,55,0.18)",
              }}
            />
          )}
          <span className="text-truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          size={16}
          className="flex-shrink-0"
          style={{
            color: open ? "#0b3937" : "#5b7872",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.18s ease",
          }}
        />
      </button>

      {mounted && open && menuStyle
        ? createPortal(
            <div
              ref={menuRef}
              role="listbox"
              aria-label={ariaLabel || placeholder}
              style={{
                ...menuStyle,
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                border: "1px solid #d5e4df",
                boxShadow: "0 16px 40px rgba(7, 36, 34, 0.16)",
                padding: "6px",
                maxHeight: "260px",
                overflowY: "auto",
              }}
            >
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className="w-100 border-0 d-flex align-items-center justify-content-between gap-2 text-start"
                    style={{
                      padding: "9px 11px",
                      borderRadius: "8px",
                      fontSize: "13.5px",
                      fontWeight: isSelected ? 600 : 500,
                      backgroundColor: isSelected
                        ? "#0b3937"
                        : isHighlighted
                        ? "#eef6f3"
                        : "transparent",
                      color: isSelected ? "#a9fa60" : "#15322f",
                      cursor: "pointer",
                      transition: "background-color 0.12s ease",
                    }}
                  >
                    <span className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                      {opt.swatch && (
                        <span
                          aria-hidden="true"
                          className="flex-shrink-0 rounded-circle"
                          style={{
                            width: "12px",
                            height: "12px",
                            background: opt.swatch,
                            border: isSelected
                              ? "1px solid rgba(169,250,96,0.5)"
                              : "1px solid rgba(11,57,55,0.2)",
                          }}
                        />
                      )}
                      <span className="text-truncate">{opt.label}</span>
                    </span>
                    {isSelected && <Check size={14} className="flex-shrink-0" />}
                  </button>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </>
  );
}
