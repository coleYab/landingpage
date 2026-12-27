import React from "react";
import Image from "next/image";
import academyLogoDark from "@/assets/img/academy/academy-logo-dark.png";
import academyLogoLight from "@/assets/img/academy/academy-logo-light.png";
import academyMarkDark from "@/assets/img/academy/academy-mark-dark.png";
import academyMarkLight from "@/assets/img/academy/academy-mark-light.png";

/**
 * Official Axonova AI Academy of London brand logos from public/assets/img/academy.
 */
export default function AcademyLogo({
  variant = "full",
  dark = true,
  height,
  size,
  priority = false,
  className = "",
}) {
  const isMark = variant === "crest" || variant === "seal" || variant === "mark";
  const src = isMark
    ? dark
      ? academyMarkDark
      : academyMarkLight
    : dark
    ? academyLogoDark
    : academyLogoLight;

  const targetHeight = height || size || (isMark ? 38 : 72);

  return (
    <Image
      src={src}
      alt="Axonova AI Academy of London"
      priority={priority}
      className={className}
      style={{
        height: `${targetHeight}px`,
        width: "auto",
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}
