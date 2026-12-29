import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Axonova Consulting Ltd collects, uses, shares, and protects personal data under UK GDPR, EU GDPR, and UK PECR.",
  alternates: { canonical: "https://axonovaconsulting.co.uk/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#ffffff" }}>
        <div className="container pt-3 pb-5" style={{ maxWidth: "900px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Privacy Policy
          </h1>
          <p className="text-muted small mb-4">
            Last Updated: December 2026 &bull; Axonova Consulting Ltd (London, United Kingdom)
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. Who We Are
            </h2>
            <p className="text-secondary">
              Axonova Consulting Ltd (&ldquo;Axonova&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is
              the data controller for personal data collected through{" "}
              <strong style={{ color: "#0b3937" }}>axonovaconsulting.co.uk</strong> and the Axonova
              AI Academy of London portal. We
              handle personal data in line with UK GDPR, the Data Protection Act 2018, PECR, and —
              where we serve individuals in the European Economic Area — EU GDPR.
            </p>
            <p className="text-secondary mb-0">
              For privacy questions or data requests, email{" "}
              <a
                href="mailto:info@axonovaconsulting.co.uk"
                style={{ color: "#0b3937", fontWeight: 600 }}
              >
                info@axonovaconsulting.co.uk
              </a>
              . We never sell your personal data.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              2. Data We Collect &amp; Why
            </h2>
            <div className="table-responsive">
              <table className="table table-bordered align-middle small mb-0">
                <thead style={{ backgroundColor: "#eef5f3", color: "#0b3937" }}>
                  <tr>
                    <th>Activity</th>
                    <th>Information</th>
                    <th>Reason / Lawful Basis</th>
                    <th>Kept For</th>
                  </tr>
                </thead>
                <tbody className="text-secondary">
                  <tr>
                    <td>Shop Orders &amp; Paid Bookings</td>
                    <td>Name, billing email, address, optional VAT/Tax ID, order items, payment status</td>
                    <td>To fulfil your purchase and meet legal and tax obligations</td>
                    <td>Up to 7 years</td>
                  </tr>
                  <tr>
                    <td>Free Calls, Contact &amp; Service Requests</td>
                    <td>Name, email, phone (optional), organisation, topic, preferred date, message</td>
                    <td>To reply to your enquiry or schedule your call</td>
                    <td>24 months after last contact</td>
                  </tr>
                  <tr>
                    <td>AI Readiness Assessment</td>
                    <td>Name, work email, organisation, assessment answers, score &amp; report</td>
                    <td>To generate and share your report; optional updates only with your consent</td>
                    <td>24 months after completion</td>
                  </tr>
                  <tr>
                    <td>Newsletter &amp; Free Prompt Pack</td>
                    <td>Email address, optional name, and your opt-in/opt-out preference</td>
                    <td>Your explicit consent (unsubscribe anytime)</td>
                    <td>Until you unsubscribe</td>
                  </tr>
                  <tr>
                    <td>Optional Website Analytics</td>
                    <td>General usage metrics (only if you allow analytics cookies)</td>
                    <td>Your explicit cookie consent</td>
                    <td>Up to 14 months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              3. Trusted Service Providers &amp; International Transfers
            </h2>
            <p className="text-secondary">
              We share personal data only with trusted service providers needed to run our website
              and deliver your services, under written data protection agreements. Where information
              is processed outside the UK or EEA, we use recognised legal safeguards such as UK
              adequacy regulations, the UK International Data Transfer Addendum, EU Standard
              Contractual Clauses, or equivalent certifications.
            </p>
            <div className="table-responsive">
              <table className="table table-bordered align-middle small mb-0">
                <thead style={{ backgroundColor: "#eef5f3", color: "#0b3937" }}>
                  <tr>
                    <th>Category</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-secondary">
                  <tr>
                    <td>Payment Processing (Stripe)</td>
                    <td>Secure card payments, billing verification, VAT/Tax ID capture, and fraud protection</td>
                  </tr>
                  <tr>
                    <td>Secure Cloud Hosting &amp; Storage</td>
                    <td>Operating the website and protecting orders, bookings, enquiries, and downloads</td>
                  </tr>
                  <tr>
                    <td>Email Delivery Services</td>
                    <td>Sending order receipts, booking confirmations, assessment reports, and subscribed updates</td>
                  </tr>
                  <tr>
                    <td>Online Learning Platform (Thinkific)</td>
                    <td>Course enrolment, learning progress, and certificates for Academy students</td>
                  </tr>
                  <tr>
                    <td>Website Analytics (Google Analytics)</td>
                    <td>Optional usage insights — only enabled if you accept analytics cookies</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              4. Assessment Scoring &amp; Age Limit
            </h2>
            <p className="text-secondary">
              Our AI Readiness Assessment produces an indicative scorecard solely for your own
              planning and does not make automated legal or binding decisions about you. Our
              services are intended for adults aged 18 and over.
            </p>
          </section>

          <section>
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              5. Your Privacy Rights &amp; Complaints
            </h2>
            <p className="text-secondary">
              Under UK and EU data protection law, you can ask to access, correct, delete, restrict,
              or receive a copy of your personal data, object to certain uses, or withdraw consent
              at any time (using the unsubscribe link in emails or{" "}
              <strong>Cookie Preferences</strong> in the footer). We respond within one calendar
              month.
            </p>
            <p className="text-secondary mb-0">
              If you have concerns, you can also contact the{" "}
              <strong>UK Information Commissioner&rsquo;s Office (ICO)</strong> at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0b3937", textDecoration: "underline" }}
              >
                ico.org.uk
              </a>{" "}
              or your national EU/EEA data protection authority via the{" "}
              <a
                href="https://edpb.europa.eu/about-edpb/about-edpb/members_en"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0b3937", textDecoration: "underline" }}
              >
                EDPB directory
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
