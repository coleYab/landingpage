"use client";
import React, { useEffect } from "react";
import { X } from "lucide-react";

export default function AdminModal({
  open,
  title,
  subtitle,
  onClose,
  maxWidth = "680px",
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="d-flex align-items-center justify-content-center p-3"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(7, 36, 34, 0.58)",
        backdropFilter: "blur(4px)",
        zIndex: 1060,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-100 rounded-4 bg-white overflow-hidden d-flex flex-column"
        style={{
          maxWidth,
          maxHeight: "90vh",
          boxShadow: "0 28px 70px rgba(4, 22, 20, 0.42)",
          border: "1px solid #d5e4df",
        }}
      >
        <div
          className="px-4 py-3 d-flex align-items-center justify-content-between"
          style={{
            background: "linear-gradient(135deg, #072826 0%, #0b3937 100%)",
            color: "#ffffff",
          }}
        >
          <div>
            <h5 className="mb-0 fw-bold" style={{ color: "#ffffff" }}>
              {title}
            </h5>
            {subtitle && (
              <div style={{ fontSize: "12px", color: "#bcd8d1" }}>{subtitle}</div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: "34px",
              height: "34px",
              backgroundColor: "rgba(255,255,255,0.12)",
              color: "#ffffff",
              border: "none",
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 overflow-auto admin-modal-body">{children}</div>
      </div>
      <style jsx global>{`
        .admin-modal-body .form-control {
          border-radius: 10px;
          border: 1px solid #cfe0db;
          background-color: #fbfdfc;
          color: #0b3937;
          font-size: 13.5px;
          padding: 9px 13px;
          box-shadow: 0 1px 2px rgba(11, 57, 55, 0.04);
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }
        .admin-modal-body .form-control:focus {
          border-color: #0b3937;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(11, 57, 55, 0.11);
          outline: none;
        }
        .admin-modal-body .form-control::placeholder {
          color: #7d9690;
        }
        .admin-modal-body .form-label {
          color: #163a37;
          margin-bottom: 5px;
        }
      `}</style>
    </div>
  );
}
