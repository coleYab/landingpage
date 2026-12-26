"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import logo from "@/assets/img/logo/logo-white.png";

export default function AdminLoginCard({ configured = true, onSuccess }) {
  const [email, setEmail] = useState("admin@axonovaconsulting.co.uk");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter both your admin email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Sign in failed. Please check your credentials.");
        setSubmitting(false);
        return;
      }
      onSuccess(data.user);
    } catch {
      setError("Unable to reach authentication server. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center px-3 py-5"
      style={{
        background:
          "radial-gradient(circle at 85% 18%, rgba(169, 250, 96, 0.14), transparent 44%), radial-gradient(circle at 12% 85%, rgba(169, 250, 96, 0.08), transparent 42%), linear-gradient(135deg, #06211f 0%, #0b3937 60%, #104945 100%)",
      }}
    >
      <div className="w-100" style={{ maxWidth: "460px" }}>
        <div className="text-center mb-4">
          <Link href="/" className="d-inline-block mb-3">
            <div
              className="px-4 py-2 rounded-pill bg-white d-inline-flex align-items-center shadow-sm"
            >
              <Image
                src={logo}
                alt="Axonova Consulting"
                style={{ height: "30px", width: "auto", objectFit: "contain" }}
              />
            </div>
          </Link>
        </div>

        <div
          className="p-4 p-sm-5 rounded-4"
          style={{
            backgroundColor: "#ffffff",
            boxShadow: "0 28px 70px rgba(3, 18, 17, 0.4)",
            border: "1px solid rgba(169, 250, 96, 0.3)",
          }}
        >
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
            style={{
              backgroundColor: "#eef6f3",
              color: "#0b3937",
              fontSize: "11.5px",
              fontWeight: 700,
              letterSpacing: "0.4px",
            }}
          >
            <ShieldCheck size={14} style={{ color: "#5fa029" }} />
            ADMINISTRATION &amp; CATALOG CONSOLE
          </div>

          <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
            Admin Portal Sign In
          </h1>
          <p className="text-muted small mb-4" style={{ lineHeight: 1.55 }}>
            Sign in to view purchases, revenue analytics, and manage Digital Shop
            products &amp; Academy courses.
          </p>

          {!configured && (
            <div
              className="p-3 rounded-3 mb-3 small"
              style={{
                backgroundColor: "#fff8e1",
                border: "1px solid #f5c542",
                color: "#6b4c00",
              }}
            >
              Admin credentials are not configured yet. Add{" "}
              <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{" "}
              <code>ADMIN_SESSION_SECRET</code> to <code>.env.local</code>.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3 rounded-3 mb-3 small fw-semibold"
              style={{
                backgroundColor: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                htmlFor="admin-email"
                className="form-label small fw-bold"
                style={{ color: "#0b3937" }}
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@axonovaconsulting.co.uk"
                className="form-control"
                style={{
                  borderRadius: "10px",
                  padding: "11px 14px",
                  borderColor: "#cfe0db",
                }}
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="admin-password"
                className="form-label small fw-bold"
                style={{ color: "#0b3937" }}
              >
                Password
              </label>
              <div className="position-relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="form-control pe-5"
                  style={{
                    borderRadius: "10px",
                    padding: "11px 14px",
                    borderColor: "#cfe0db",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="position-absolute top-50 end-0 translate-middle-y me-2 border-0 bg-transparent p-2"
                  style={{ color: "#4e6d67", cursor: "pointer" }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn w-100 fw-bold py-3 d-inline-flex align-items-center justify-content-center gap-2"
              style={{
                background: "linear-gradient(135deg, #a9fa60 0%, #92ee3e 100%)",
                color: "#0b3937",
                borderRadius: "12px",
                fontSize: "15px",
                boxShadow: "0 10px 24px rgba(138, 224, 62, 0.28)",
              }}
            >
              <Lock size={16} />
              {submitting ? "Signing In..." : "Sign In to Admin Panel"}
              {!submitting && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top">
            <Link
              href="/"
              className="small fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
              style={{ color: "#42635d" }}
            >
              <ArrowLeft size={14} /> Return to Axonova Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
