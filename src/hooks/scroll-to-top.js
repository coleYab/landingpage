"use client";
import React, { useState, useEffect } from "react";
import useSticky from "./use-sticky";

const ScrollToTop = () => {
  const { sticky } = useSticky();

  const [showScroll, setShowScroll] = useState(false);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const checkScrollTop = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollTop}
      className={`scroll-top scroll-to-target ${sticky ? "open" : ""}`}
      data-target="html"
      style={{
        backgroundColor: "#0b3937",
        color: "#a9fa60",
        border: "1.5px solid rgba(169, 250, 96, 0.65)",
      }}
    >
      <i className="far fa-angle-double-up"></i>
    </button>
  );
};

export default ScrollToTop;
