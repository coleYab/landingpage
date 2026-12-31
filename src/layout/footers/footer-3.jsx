"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import footer_logo from "@/assets/img/logo/logo-black.png";
import { MailIcon, PhoneIcon, Sparkles } from "lucide-react";
import NewsletterCapture from "@/components/common/NewsletterCapture";

const footer_content = {
  phone: "+44 7447 921919",
  email: "info@axonovaconsulting.co.uk",
  description:
    "Axonova Consulting helps organisations adopt AI with clarity, confidence, and measurable impact from our London base.",

  footer_links: [
    {
      id: 1,
      cls_1: "col-xl-2 col-lg-2",
      cls_2: "ps-xl-3",
      title: "Platform",
      links: [
        { name: "AI Academy", link: "/academy" },
        { name: "Digital Shop", link: "/shop" },
        { name: "Our Work", link: "/our-work" },
        { name: "Resources", link: "/resources" },
        { name: "AI Readiness", link: "/ai-readiness-assessment" },
        { name: "Book Consultation", link: "/book" },
      ],
    },
    {
      id: 2,
      cls_1: "col-xl-2 col-lg-2",
      cls_2: "ps-xl-2",
      title: "Services & Info",
      links: [
        { name: "About Us", link: "/about" },
        { name: "AI Consulting", link: "/service/ai-consulting" },
        { name: "AI Automations", link: "/service/ai-automations" },
        { name: "AI Coaching", link: "/service/ai-coaching" },
        { name: "Contact", link: "/contact" },
      ],
    },
    {
      id: 3,
      cls_1: "col-xl-2 col-lg-2",
      cls_2: "footer-col-3-3",
      title: "Legal",
      links: [
        { name: "Privacy Policy", link: "/privacy-policy" },
        { name: "Terms & Conditions", link: "/terms" },
        { name: "Cookie Policy", link: "/cookie-policy" },
      ],
    },
  ],

  social_links: [
    {
      label: "LinkedIn",
      link: "https://www.linkedin.com/company/axonova-consulting",
      target: "_blank",
      icon: "fab fa-linkedin-in",
    },
    {
      label: "X (Twitter)",
      link: "https://x.com/AxonovaOfficial",
      target: "_blank",
      icon: "fab fa-twitter",
    },
    {
      label: "Axonova Academy Portal",
      link: "https://academy.axonovaconsulting.co.uk",
      target: "_blank",
      icon: "fas fa-graduation-cap",
    },
    {
      label: "Email Axonova",
      link: "mailto:info@axonovaconsulting.co.uk",
      target: "",
      icon: "fas fa-envelope",
    },
  ],
};

const FooterThree = () => {
  const { footer_links, social_links, phone, email, description } = footer_content;

  return (
    <div
      className="footer-bottom-content tp-browser-bg-shape pt-90"
      style={{
        backgroundColor: "#0b3937",
        color: "#a9fa60",
      }}
    >
      <footer>
        <div className="tp-footer__pl-pr">
          <div
            className="tp-footer__area tp-footer__tp-border-bottom pb-40"
            style={{ color: "#a9fa60" }}
          >
            <div className="container">
              <div className="row g-4">
                <div className="col-xl-3 col-lg-3 col-md-6">
                  <div className="tp-footer__widget footer-widget-3 footer-col-3-1">
                    <div className="tp-footer__logo mb-25">
                      <Link href="/">
                        <Image src={footer_logo} alt="Axonova Consulting" />
                      </Link>
                    </div>
                    <div className="tp-footer__contact-info">
                      <p style={{ color: "#d4ede8", fontSize: "14px", lineHeight: 1.6 }}>
                        {description}
                      </p>
                      <ul>
                        <li>
                          <span>
                            <PhoneIcon size={15} style={{ color: "#a9fa60" }} />
                          </span>
                          <Link
                            className="first-child"
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            style={{ color: "#a9fa60", fontSize: "13.5px", whiteSpace: "nowrap" }}
                          >
                            {phone}
                          </Link>
                        </li>
                        <li>
                          <span>
                            <MailIcon size={15} style={{ color: "#a9fa60" }} />
                          </span>
                          <Link
                            style={{ color: "#a9fa60", fontSize: "13.5px", whiteSpace: "nowrap" }}
                            href={`mailto:${email}`}
                          >
                            {email}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {footer_links.map((item) => (
                  <div key={item.id} className={`${item.cls_1} col-md-6`}>
                    <div className={`tp-footer__widget footer-widget-3 ${item.cls_2}`}>
                      <h4
                        className="tp-footer__widget-title"
                        style={{ color: "#a9fa60" }}
                      >
                        {item.title}
                      </h4>
                      <div className="tp-footer__content">
                        <ul>
                          {item.links.map((link, idx) => (
                            <li key={idx}>
                              <Link
                                style={{ color: "#e0f0ec", whiteSpace: "nowrap" }}
                                href={link.link}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                          {item.id === 3 && (
                            <li>
                              <button
                                type="button"
                                onClick={() => {
                                  if (typeof window !== "undefined") {
                                    window.dispatchEvent(
                                      new CustomEvent("axonova:open-cookie-settings")
                                    );
                                  }
                                }}
                                style={{
                                  background: "transparent",
                                  border: "none",
                                  padding: 0,
                                  color: "#a9fa60",
                                  fontSize: "14px",
                                  cursor: "pointer",
                                  textDecoration: "underline",
                                }}
                              >
                                Cookie Preferences
                              </button>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="col-xl-3 col-lg-3 col-md-6">
                  <div
                    className="p-3 p-sm-4 rounded-4 h-100"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.025) 100%)",
                      border: "1px solid rgba(169, 250, 96, 0.24)",
                      boxShadow: "0 18px 40px rgba(4, 22, 20, 0.26)",
                    }}
                  >
                    <div
                      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill mb-2"
                      style={{
                        backgroundColor: "rgba(169, 250, 96, 0.14)",
                        color: "#a9fa60",
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.4px",
                      }}
                    >
                      <Sparkles size={11} /> MONTHLY BRIEFING
                    </div>
                    <h4
                      className="fw-bold mb-1"
                      style={{ color: "#ffffff", fontSize: "18px", lineHeight: 1.25 }}
                    >
                      Practical AI Briefing
                    </h4>
                    <p
                      className="mb-3"
                      style={{ color: "#bcd8d1", fontSize: "12.5px", lineHeight: 1.45 }}
                    >
                      Monthly UK-safe AI workflows &amp; starter prompt packs.
                    </p>

                    <NewsletterCapture variant="footer" source="footer" />

                    <div
                      className="mt-3 pt-3"
                      style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}
                    >
                      <div
                        className="fw-bold text-uppercase mb-2"
                        style={{
                          color: "#a9fa60",
                          fontSize: "11px",
                          letterSpacing: "1px",
                        }}
                      >
                        Connect With Us
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {social_links.map((l, i) => (
                          <Link
                            key={i}
                            href={l.link}
                            aria-label={l.label}
                            title={l.label}
                            target={l.target || undefined}
                            rel={l.target === "_blank" ? "noopener noreferrer" : undefined}
                            className="axonova-social-btn"
                          >
                            <i className={l.icon}></i>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container py-3">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small" style={{ color: "#b6d2cc" }}>
              <span>
                &copy; {new Date().getFullYear()} Axonova Consulting Ltd &bull; London, United Kingdom
              </span>
              <span className="pe-md-5 me-md-3">
                axonovaconsulting.co.uk &bull; academy.axonovaconsulting.co.uk
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FooterThree;
