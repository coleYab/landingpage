import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";

export const metadata = {
  title: "Terms & Conditions | Axonova Consulting",
  description:
    "Terms of business for Axonova Consulting advisory, 1:1 coaching, Axonova AI Academy of London courses, and instant-download Digital Shop resources.",
  alternates: { canonical: "https://axonovaconsulting.co.uk/terms" },
};

export default function TermsPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "120px", backgroundColor: "#ffffff" }}>
        <div className="container py-5" style={{ maxWidth: "860px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Terms &amp; Conditions
          </h1>
          <p className="text-muted small mb-4">
            Effective December 2026 &bull; Governed by the Laws of England and Wales
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. Digital Resource Shop &amp; Instant Downloads (UK Consumer Contracts Regulations)
            </h2>
            <p className="text-secondary">
              All Digital Shop products (Prompt Libraries, Toolkits, Playbooks, Handbooks, Books,
              and Frameworks) are supplied digitally for immediate download. By completing Stripe
              Checkout and requesting immediate download access, you consent to immediate supply
              and acknowledge that statutory 14-day cancellation rights do not apply once digital
              download delivery begins, except where a file is defective.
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
              rescheduled once with at least 24 hours&rsquo; notice prior to the scheduled Europe/London
              slot.
            </p>
          </section>

          <section>
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              4. Axonova AI Academy of London (Thinkific)
            </h2>
            <p className="text-secondary">
              Online courses, live webinars, and Academy memberships listed on{" "}
              <code>/academy</code> are delivered and billed directly through Thinkific at{" "}
              <code>academy.axonovaconsulting.co.uk</code>.
            </p>
          </section>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
