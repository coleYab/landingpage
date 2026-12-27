import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const highlights = [
  {
    badge: "NEW",
    featured: true,
    title: "Axonova AI Academy of London",
    description:
      "Certified practical courses, live Zoom webinars & memberships delivered through our dedicated online Academy portal.",
    cta: "Explore Academy",
    href: "/academy",
  },
  {
    badge: "DIGITAL SHOP",
    featured: false,
    title: "Prompt Libraries & Playbooks",
    description:
      "Instant-download UK-GDPR-safe toolkits, frameworks & prompt packs for HR, TA, L&D, Performance, HRBP & Risk.",
    cta: "Browse Shop",
    href: "/shop",
  },
  {
    badge: "PROVEN ROI",
    featured: false,
    title: "Client Case Studies & Outcomes",
    description:
      "See how UK & global teams achieve 2+ hours saved daily per employee with safe adoption and governance.",
    cta: "View Our Work",
    href: "/our-work",
  },
];

export default function EcosystemHighlights() {
  return (
    <section className="py-5" style={{ backgroundColor: "#f7faf9" }}>
      <div className="container py-3">
        <div className="text-center mb-4">
          <div
            className="text-uppercase fw-bold small mb-2"
            style={{ color: "#54726d", letterSpacing: "1.6px" }}
          >
            What We Offer
          </div>
          <h2 className="fw-bold" style={{ color: "#0b3937" }}>
            Ecosystem Highlights
          </h2>
        </div>

        <div className="row g-4">
          {highlights.map((item) => (
            <div key={item.title} className="col-lg-4 col-md-6">
              <Link href={item.href} className="text-decoration-none d-block h-100">
                <div
                  className="p-4 rounded-4 h-100 d-flex flex-column justify-content-between shadow-sm"
                  style={{
                    backgroundColor: "#ffffff",
                    border: item.featured
                      ? "2px solid #a9fa60"
                      : "1px solid #dfe8e5",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <div>
                    <span
                      className="badge rounded-pill px-3 py-2 mb-3"
                      style={
                        item.featured
                          ? { backgroundColor: "#a9fa60", color: "#0b3937", fontWeight: 700 }
                          : { backgroundColor: "#ebf4f2", color: "#0b3937", fontWeight: 700 }
                      }
                    >
                      {item.badge}
                    </span>
                    <h4 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
                      {item.title}
                    </h4>
                    <p className="text-muted small mb-4" style={{ lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                  <div
                    className="fw-bold d-inline-flex align-items-center gap-2"
                    style={{ color: "#0b3937", fontSize: "14.5px" }}
                  >
                    {item.cta} <ArrowRight size={15} />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
