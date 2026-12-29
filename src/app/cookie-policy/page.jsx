import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import CookiePolicyControls from "./CookiePolicyControls";

export const metadata = {
  title: "Cookie Policy",
  description:
    "How Axonova Consulting Ltd uses essential and optional analytics cookies and how you can manage your choices anytime.",
  alternates: { canonical: "https://axonovaconsulting.co.uk/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#ffffff" }}>
        <div className="container pt-3 pb-5" style={{ maxWidth: "860px" }}>
          <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
            Cookie Policy
          </h1>
          <p className="text-muted small mb-4">
            Last Updated: December 2026 &bull; Axonova Consulting Ltd (London, UK)
          </p>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              1. How We Use Cookies
            </h2>
            <p className="text-secondary">
              We use essential cookies and browser storage to keep core site features working (such
              as your shopping cart and saved privacy choice). Optional analytics cookies stay{" "}
              <strong>off by default</strong> unless you choose to enable them. You can update or
              withdraw your choice at any time below or from{" "}
              <strong>Cookie Preferences</strong> in the footer.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              2. Types of Cookies We Use
            </h2>
            <div className="table-responsive">
              <table className="table table-bordered align-middle small mb-0">
                <thead style={{ backgroundColor: "#eef5f3", color: "#0b3937" }}>
                  <tr>
                    <th>Type</th>
                    <th>Required?</th>
                    <th>What It Does</th>
                  </tr>
                </thead>
                <tbody className="text-secondary">
                  <tr>
                    <td>Privacy Preferences</td>
                    <td>Essential</td>
                    <td>Remembers whether you accepted or rejected optional cookies</td>
                  </tr>
                  <tr>
                    <td>Shopping Cart</td>
                    <td>Essential</td>
                    <td>Keeps your chosen digital resources in your cart while you browse</td>
                  </tr>
                  <tr>
                    <td>Site &amp; Account Security</td>
                    <td>Essential</td>
                    <td>Protects authorised sessions and helps keep the site secure</td>
                  </tr>
                  <tr>
                    <td>Payment Security (Stripe)</td>
                    <td>Essential (checkout only)</td>
                    <td>Used during checkout to verify your payment and prevent fraud</td>
                  </tr>
                  <tr>
                    <td>Website Analytics (Google Analytics)</td>
                    <td>Optional (off by default)</td>
                    <td>Helps us understand which pages and resources are most useful — no ad tracking</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-4">
            <h2 className="h5 fw-bold" style={{ color: "#0b3937" }}>
              3. No Advertising Trackers
            </h2>
            <p className="text-secondary">
              We do not use advertising pixels, social media retargeting trackers, or third-party
              ad networks.
            </p>
          </section>

          <CookiePolicyControls />
        </div>
      </main>
      <FooterThree />
    </>
  );
}
