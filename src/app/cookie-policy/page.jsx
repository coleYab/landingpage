"use client";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";

export default function CookiePolicyPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "120px", backgroundColor: "#ffffff" }}>
        <div className="container py-5" style={{ maxWidth: "860px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Cookie Policy (UK PECR &amp; GDPR)
          </h1>
          <p className="text-muted small mb-4">
            Last Updated: December 2026 &bull; Axonova Consulting Ltd
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. Essential Storage &amp; Cookies
            </h2>
            <p className="text-secondary">
              We use strictly necessary browser storage to remember your Digital Shop basket items,
              cookie preferences, and Stripe Checkout session security. These cannot be disabled
              without breaking basket functionality.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              2. Optional Analytics Cookies (Google Analytics 4)
            </h2>
            <p className="text-secondary">
              With your explicit consent, we load Google Analytics 4 (Measurement ID{" "}
              <code>G-933ZPDQHR4</code>) with IP anonymisation enabled to understand which courses,
              resources, and toolkits are most helpful. Analytics scripts do not run unless you
              click &ldquo;Accept All Cookies&rdquo;.
            </p>
          </section>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("axonova:open-cookie-settings"))
            }
            className="btn fw-bold rounded-pill px-4 py-2"
            style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
          >
            Update Cookie Preferences
          </button>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
