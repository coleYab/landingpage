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
      onClick={scrollTop}
      className={`scroll-top scroll-to-target ${sticky ? "open" : ""}`}
      data-target="html"
      style={{
        backgroundColor: "#8ab367",
      }}
    >
      <i className="far fa-angle-double-up"></i>
    </button>
  );
};

export default ScrollToTop;
