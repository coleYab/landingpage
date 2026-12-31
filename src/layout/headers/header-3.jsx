"use client";
import Offcanvus from "@/common/offcanvus";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { Menu } from "lucide-react";
import NavMenu from "./nav-menu";
import Image from "next/image";

import logo from "@/assets/img/logo/logo-white.png";
import logosmall from "@/assets/img/logo/logo-small.png";
import academyLogoLight from "@/assets/img/academy/academy-logo-light.png";
import academyMarkLight from "@/assets/img/academy/academy-mark-light.png";

const HeaderThree = () => {
  const pathname = usePathname();
  const isAcademy = pathname?.startsWith("/academy");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const desktopLogo = isAcademy ? academyLogoLight : logo;
  const mobileLogo = isAcademy ? academyMarkLight : logosmall;
  const brandAlt = isAcademy
    ? "Axonova AI Academy of London"
    : "Axonova Consulting";

  return (
    <>
      <header className="tp-header-height">
        <div
          id="header-sticky"
          style={{
            background: "#ffffff",
            zIndex: 1040,
          }}
          className="header-bottom__area header__space header-sticky-bg-2 header-sticky axonova-header-bar"
        >
          <div className="container-fluid px-3 px-xl-4 h-100">
            <div className="d-flex align-items-center justify-content-between gap-2 h-100">
              <div className="header-bottom__logo flex-shrink-0 axonova-logo-slot">
                <Link href="/" className="d-inline-flex align-items-center">
                  <Image
                    src={desktopLogo}
                    alt={brandAlt}
                    priority
                    className="d-none d-lg-block"
                    style={{
                      height: isAcademy ? "42px" : "36px",
                      width: "auto",
                      maxWidth: "155px",
                      objectFit: "contain",
                    }}
                  />
                  <Image
                    src={mobileLogo}
                    alt={brandAlt}
                    priority
                    className="d-lg-none"
                    style={{
                      height: isAcademy ? "28px" : "34px",
                      width: "auto",
                      maxWidth: isAcademy ? "84px" : "56px",
                      objectFit: "contain",
                    }}
                  />
                </Link>
              </div>

              <div className="d-none d-lg-flex flex-grow-1 justify-content-center">
                <div className="header-bottom__main-menu header-bottom__main-menu-3">
                  <nav id="mobile-menu">
                    <NavMenu />
                  </nav>
                </div>
              </div>

              <div className="header-bottom__right d-flex align-items-center justify-content-end gap-2 flex-shrink-0">
                <div className="header-bottom__btn d-flex align-items-center gap-2">
                  <Link
                    className="d-none d-xl-inline-flex align-items-center justify-content-center text-decoration-none fw-bold"
                    style={{
                      padding: "12px 22px",
                      minHeight: "46px",
                      lineHeight: 1.2,
                      borderRadius: "999px",
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                      fontSize: "14.5px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 2px 8px rgba(11, 57, 55, 0.1)",
                    }}
                    href="/ai-readiness-assessment"
                  >
                    AI Readiness
                  </Link>
                  <Link
                    className="d-none d-md-inline-flex align-items-center justify-content-center text-decoration-none fw-bold"
                    style={{
                      padding: "12px 22px",
                      minHeight: "46px",
                      lineHeight: 1.2,
                      borderRadius: "999px",
                      backgroundColor: "#0b3937",
                      color: "#ffffff",
                      fontSize: "14.5px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 2px 8px rgba(11, 57, 55, 0.16)",
                    }}
                    href="/book"
                  >
                    Book Consultation
                  </Link>

                  <button
                    type="button"
                    aria-label="Open mobile menu"
                    className="header-bottom__bar tp-menu-bar d-inline-flex d-lg-none align-items-center justify-content-center p-0"
                    style={{
                      width: "44px",
                      height: "44px",
                      minWidth: "44px",
                      borderRadius: "50%",
                      border: "1px solid #d5e2de",
                      backgroundColor: "#ffffff",
                      color: "#0b3937",
                      lineHeight: 1,
                      boxShadow: "0 2px 8px rgba(11, 57, 55, 0.08)",
                    }}
                    onClick={() => setSidebarOpen(true)}
                  >
                    <Menu size={20} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <Offcanvus sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    </>
  );
};

export default HeaderThree;
