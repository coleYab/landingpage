"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import MobileMenus from "../layout/headers/mobile-menus";
import logo from "../../public/assets/img/logo/logo-white.png";

const Offcanvus = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      <div className="tpoffcanvas-area">
        <div className={`tpoffcanvas ${sidebarOpen ? "opened" : ""}`}>
          <div className="tpoffcanvas__close-btn">
            <button
              type="button"
              aria-label="Close menu"
              className="close-btn"
              onClick={() => setSidebarOpen(false)}
            >
              <i className="fal fa-times"></i>
            </button>
          </div>
          <div className="tpoffcanvas__logo text-center">
            <Link href="/" onClick={() => setSidebarOpen(false)}>
              <Image src={logo} alt="Axonova Consulting" />
            </Link>
          </div>
          <div className="mobile-menu mean-container">
            <MobileMenus />
          </div>
          <div className="tpoffcanvas__info text-center">
            <h4 className="offcanva-title">London &amp; Global</h4>
            <Link href="/book" onClick={() => setSidebarOpen(false)}>
              London, United Kingdom
              <br />
              info@axonovaconsulting.co.uk
            </Link>
          </div>
          <div className="tpoffcanvas__social">
            <div className="social-icon text-center">
              <Link
                href="https://www.linkedin.com/company/axonova-consulting"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </Link>
              <Link
                href="https://x.com/AxonovaOfficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <i className="fab fa-twitter"></i>
              </Link>
              <Link
                href="mailto:info@axonovaconsulting.co.uk"
                aria-label="Email Axonova"
              >
                <i className="fas fa-envelope"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`body-overlay ${sidebarOpen ? "apply" : ""}`}
        onClick={() => setSidebarOpen(false)}
      ></div>
    </>
  );
};

export default Offcanvus;
