import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of business for Axonova Consulting advisory, 1:1 coaching, Axonova AI Academy of London courses, and instant-download Digital Shop resources (UK & EU compliant).",
  alternates: { canonical: "https://axonovaconsulting.co.uk/terms" },
};

export default function TermsPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#ffffff" }}>
        <div className="container pt-3 pb-5" style={{ maxWidth: "860px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Terms &amp; Conditions
          </h1>
          <p className="text-muted small mb-4">
            Effective December 2026 &bull; Axonova Consulting Ltd (England &amp; Wales)
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. Digital Resource Shop &amp; Instant Downloads (UK &amp; EU Consumer Rights)
            </h2>
            <p className="text-secondary">
              All Digital Shop products (Prompt Libraries, Toolkits, Playbooks, Handbooks, Books,
              and Frameworks) are priced in GBP and supplied digitally for immediate download. Under
              UK and EU consumer law, by confirming immediate delivery at checkout, you request
              instant access and acknowledge that the statutory 14-day right to cancel ends once
              download begins. Your statutory rights for faulty or misdescribed digital content are
              always protected.
            </p>
            <p className="text-secondary mb-0">
              UK / EU VAT and B2B Tax ID fields are collected securely at Stripe Checkout along with
              your billing address to determine the applicable tax treatment and issue VAT receipts.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              2. Licensing Scope (Individual vs. Team)
            </h2>
            <ul className="text-secondary d-flex flex-column gap-2">
              <li>
                <strong>Individual Licence:</strong> Single-user, non-transferable licence for your
                personal and professional role. Redistribution or resale is prohibited.
              </li>
              <li>
                <strong>Team Licence:</strong> Internal organisational sharing for up to 15 named
                team members within the purchasing company.
              </li>
              <li>
                <strong>Download Links:</strong> Secure download links remain active for 72 hours
                and allow up to 5 file downloads per purchase.
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              3. Consultations &amp; 1:1 Coaching Bookings
            </h2>
            <p className="text-secondary">
              Paid Executive AI Strategy Consultations and 1:1 Personalised Coaching sessions may be
              rescheduled once with at least 24 hours&rsquo; notice prior to the scheduled
              Europe/London slot.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              4. Axonova AI Academy of London (Thinkific)
            </h2>
            <p className="text-secondary">
              Online courses, live webinars, and Academy memberships listed on our Academy page are
              delivered and billed through our dedicated online Academy platform (including
              Thinkific at <strong style={{ color: "#0b3937" }}>academy.axonovaconsulting.co.uk</strong>).
            </p>
          </section>

          <section>
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              5. Governing Law &amp; Mandatory Consumer Protections
            </h2>
            <p className="text-secondary mb-0">
              These Terms are governed by the laws of England and Wales. If you purchase as a
              consumer residing in the United Kingdom or the European Union / EEA, nothing in these
              Terms removes any mandatory consumer protection rights that apply in your country of
              habitual residence.
            </p>
          </section>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
