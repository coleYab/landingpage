"use client";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicEffect";
import gsap from "gsap";
import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";

const proofCards = [
  {
    id: 1,
    metric: "2+ Hours",
    label: "Saved Daily Per Employee",
    detail: "Measurable time reclaimed through role-specific prompting and safe automations.",
  },
  {
    id: 2,
    metric: "4 Core Pillars",
    label: "Academy, Strategy, Automation, Coaching",
    detail: "End-to-end enablement from certified Thinkific training to board governance.",
  },
  {
    id: 3,
    metric: "UK & Global",
    label: "London-Based Delivery",
    detail: "UK GDPR-aligned frameworks trusted by HR, FinTech, Advisory, and Public teams.",
  },
];

const HeroArea = () => {
  useIsomorphicLayoutEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(".hero-text-anim i.child-1", {
      y: "0px",
      duration: 0.9,
      opacity: 1,
      stagger: 0.2,
      delay: 0.2,
    });
  }, []);

  return (
    <>
      <style jsx>{`
        .glass-card {
          background: rgba(11, 57, 55, 0.65);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(169, 250, 96, 0.24);
          border-radius: 16px;
          padding: 26px 22px;
          height: 100%;
          transition: all 0.28s ease;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.14);
        }

        .glass-card:hover {
          transform: translateY(-4px);
          border-color: rgba(169, 250, 96, 0.7);
          background: rgba(11, 57, 55, 0.85);
        }
      `}</style>

      <div
        className="tp-hero-area tp-hero-pt pt-170 pb-80 p-relative"
        style={{
          backgroundColor: "#0b3937",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="tp-hero-gradient-bg">
          <video
            className="w-100 h-100"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          >
            <source src="/assets/video/background.mp4" type="video/mp4" />
          </video>

          <div
            className="position-absolute w-100 h-100"
            style={{
              top: 0,
              left: 0,
              backgroundColor: "#0b3937",
              opacity: 0.87,
              zIndex: 1,
            }}
          />
        </div>

        <div className="container z-index-3 p-relative">
          <div className="row justify-content-center">
            <div className="col-xl-11">
              <div className="tp-hero-title-box text-center mb-4">
                <h1
                  className="tp-hero-title-3 pb-10 fw-bold"
                  style={{ color: "#ffffff" }}
                >
                  AI Transformation,{" "}
                  <span style={{ color: "#a9fa60" }}>Done Right.</span>
                </h1>
                <p
                  className="mx-auto mt-3 mb-4"
                  style={{
                    color: "#dbece8",
                    fontSize: "18px",
                    lineHeight: 1.6,
                    maxWidth: "680px",
                  }}
                >
                  Practical AI academy courses, strategy consulting, safe workflow
                  automations, digital prompt libraries, and executive coaching for
                  measurable business impact.
                </p>

                <div className="d-flex flex-wrap justify-content-center gap-3 mb-2">
                  <Link
                    href="/ai-readiness-assessment"
                    className="btn fw-bold rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                      fontSize: "15px",
                    }}
                  >
                    Assess Your AI Readiness <ArrowRight size={17} />
                  </Link>
                  <Link
                    href="/book"
                    className="btn fw-bold rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      color: "#ffffff",
                      border: "1.5px solid rgba(255,255,255,0.45)",
                      fontSize: "15px",
                    }}
                  >
                    Book a Discovery Call
                  </Link>
                </div>
              </div>

              <div className="row g-4">
                {proofCards.map((item) => (
                  <div key={item.id} className="col-lg-4 col-md-6">
                    <div className="glass-card text-center">
                      <div
                        className="h4 fw-bold mb-1"
                        style={{ color: "#a9fa60" }}
                      >
                        {item.metric}
                      </div>
                      <div
                        className="fw-semibold mb-2"
                        style={{ color: "#ffffff", fontSize: "15px" }}
                      >
                        {item.label}
                      </div>
                      <p
                        className="mb-0"
                        style={{ color: "#cfe4df", fontSize: "14px", lineHeight: 1.55 }}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroArea;
