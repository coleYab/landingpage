import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";

export const metadata = {
  title: "Privacy Policy (UK GDPR) | Axonova Consulting",
  description:
    "How Axonova Consulting Ltd collects, stores, and safeguards personal data under the UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018.",
  alternates: { canonical: "https://axonovaconsulting.co.uk/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "120px", backgroundColor: "#ffffff" }}>
        <div className="container py-5" style={{ maxWidth: "860px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Privacy Policy (UK GDPR)
          </h1>
          <p className="text-muted small mb-4">
            Last Updated: December 2026 &bull; Axonova Consulting Ltd (London, United Kingdom)
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. Who We Are
            </h2>
            <p className="text-secondary">
              Axonova Consulting Ltd (&ldquo;Axonova&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates{" "}
              <code>axonovaconsulting.co.uk</code> and the Axonova AI Academy of London portal
              (<code>academy.axonovaconsulting.co.uk</code>). For any privacy questions or data
              rights requests, contact{" "}
              <a href="mailto:info@axonovaconsulting.co.uk" style={{ color: "#0b3937", fontWeight: 600 }}>
                info@axonovaconsulting.co.uk
              </a>
              .
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              2. Personal Data We Collect &amp; Lawful Basis
            </h2>
            <ul className="text-secondary d-flex flex-column gap-2">
              <li>
                <strong>Digital Shop Purchases &amp; Paid Bookings:</strong> Name, billing email,
                company/VAT ID (if supplied), and transaction metadata processed via Stripe to
                deliver digital products, issue UK VAT receipts, and confirm consultation bookings
                (Contractual necessity &amp; UK tax compliance).
              </li>
              <li>
                <strong>AI Readiness Assessment:</strong> Name, work email, company name, and
                assessment responses stored securely in MongoDB to generate your 5-pillar report
                and enable requested follow-up (Legitimate interest / Consent).
              </li>
              <li>
                <strong>Newsletter &amp; Lead Magnets:</strong> Email address and consent audit
                timestamp collected strictly via an unticked opt-in checkbox and verified via
                Double Opt-In in compliance with UK GDPR and PECR.
              </li>
              <li>
                <strong>Academy Courses on Thinkific:</strong> Enrolment, course progress, and
                certificate issuance on <code>academy.axonovaconsulting.co.uk</code> are governed
                within our Thinkific learning environment.
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              3. Data Processors &amp; International Safeguards
            </h2>
            <p className="text-secondary">
              We rely on vetted infrastructure partners including MongoDB Atlas, Stripe (PCI-DSS
              Level 1 payments), Resend / Brevo / Kit (email delivery), Cloudflare R2 / AWS S3
              (encrypted digital product storage), Cal.com (scheduling), and Thinkific (academy LMS).
              Appropriate UK International Data Transfer Agreements (IDTAs) or adequacy safeguards
              apply where required.
            </p>
          </section>

          <section>
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              4. Your UK GDPR Rights
            </h2>
            <p className="text-secondary">
              You have the right to access, rectify, erase, restrict, or port your personal data,
              withdraw marketing consent at any time via 1-click unsubscribe, and lodge a complaint
              with the UK Information Commissioner&rsquo;s Office (ICO).
            </p>
          </section>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
