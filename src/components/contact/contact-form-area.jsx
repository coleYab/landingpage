"use client";
import ContactUsForm from "@/forms/contact-us-form";
import Link from "next/link";
import React from "react";

const contact_content = {
  sub_title: "CONTACT US",
  tilte: <>We would love to hear from you</>,
  info: (
    <>
      Prefer to pick a time directly? Book a discovery call in seconds, or send us a message below.
    </>
  ),
};
const { sub_title, tilte, info } = contact_content;

const socialLinks = [
  {
    label: "LinkedIn",
    icon: "fab fa-linkedin-in",
    href: "https://www.linkedin.com/company/axonova-consulting",
    external: true,
  },
  {
    label: "X",
    icon: "fab fa-twitter",
    href: "https://x.com/AxonovaOfficial",
    external: true,
  },
  {
    label: "AI Academy",
    icon: "fas fa-graduation-cap",
    href: "https://academy.axonovaconsulting.co.uk",
    external: true,
  },
  {
    label: "Email",
    icon: "fas fa-envelope",
    href: "mailto:info@axonovaconsulting.co.uk",
    external: false,
  },
];

const ContactFormArea = () => {
  return (
    <div
      className="contact-form-area py-5"
      style={{
        backgroundColor: "#ffffff",
        color: "#0b3937",
      }}
    >
      <div className="container">
        <div className="row gx-0">
          <div className="col-xl-5 col-lg-6 d-flex justify-content-center justify-content-lg-start">
            <div className="contact-form-left pe-xl-5 pe-lg-4 text-center text-lg-start">
              <div className="contact-form-section-box pb-3 pb-lg-4">
                <h5
                  className="inner-section-subtitle"
                  style={{ color: "#0b3937", letterSpacing: "0.2em" }}
                >
                  {sub_title}
                </h5>
                <h4
                  className="tp-section-title pb-10"
                  style={{ color: "#0b3937" }}
                >
                  {tilte}
                </h4>
                <p
                  className="text-center text-lg-start mb-4"
                  style={{ color: "#324644" }}
                >
                  {info}
                </p>
                <div className="mb-3">
                  <Link
                    href="/book"
                    className="btn fw-bold rounded-pill px-4 py-2"
                    style={{ backgroundColor: "#0b3937", color: "#a9fa60" }}
                  >
                    Book Instant Consultation &rarr;
                  </Link>
                </div>
              </div>
              <div className="contact-form-social-box p-relative">
                <div className="contact-form-social-item d-none d-md-flex gap-3 justify-content-center justify-content-lg-start mt-3">
                  {socialLinks.map((item) => (
                    <Link
                      href={item.href}
                      key={item.label}
                      aria-label={item.label}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "1px solid #0b3937",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#0b3937",
                      }}
                    >
                      <i className={item.icon}></i>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-lg-6">
            <div className="contact-form-right-warp ps-lg-5">
              <div
                className="postbox__comment-form"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "24px",
                }}
              >
                <ContactUsForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactFormArea;
