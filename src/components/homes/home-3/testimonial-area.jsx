import React from "react";
import Link from "next/link";
import { CLIENT_TESTIMONIALS } from "@/data/our-work-data";
import { Star, ArrowRight } from "lucide-react";

const TestimonialArea = () => {
  return (
    <section className="py-5" style={{ backgroundColor: "#f7faf9" }}>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span
              className="text-uppercase fw-bold small"
              style={{ color: "#4e706a", letterSpacing: "1.5px" }}
            >
              Client Proof
            </span>
            <h3 className="tp-section-title-3 mt-1 mb-0" style={{ color: "#0b3937" }}>
              Trusted Outcomes Across UK &amp; Global Teams
            </h3>
          </div>
          <Link
            href="/our-work"
            className="fw-bold text-decoration-none d-inline-flex align-items-center gap-2"
            style={{ color: "#0b3937" }}
          >
            View Case Studies &amp; Impact <ArrowRight size={16} />
          </Link>
        </div>

        <div className="row g-4">
          {CLIENT_TESTIMONIALS.map((item) => (
            <div key={item.id} className="col-lg-6">
              <div
                className="p-4 rounded-4 h-100 bg-white shadow-sm d-flex flex-column justify-content-between"
                style={{ border: "1px solid #dfe8e5" }}
              >
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex gap-1">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={15}
                          fill="#a9fa60"
                          color="#6aa832"
                        />
                      ))}
                    </div>
                    <span
                      className="badge rounded-pill px-3 py-1"
                      style={{
                        backgroundColor: "#ebf4f2",
                        color: "#0b3937",
                        fontSize: "11.5px",
                      }}
                    >
                      {item.sector}
                    </span>
                  </div>
                  <p
                    className="mb-4"
                    style={{
                      color: "#1f3532",
                      fontSize: "15.5px",
                      lineHeight: 1.65,
                      fontStyle: "italic",
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-top">
                  <div className="fw-bold" style={{ color: "#0b3937", fontSize: "14.5px" }}>
                    {item.author}
                  </div>
                  <div className="small text-muted">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialArea;
