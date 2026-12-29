import { gsap } from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

const useBreadcrumbTitleAnime = () => {
  const animeRef = useRef(null);
  useGSAP(() => {
    if (!animeRef.current) return;
    gsap.set(animeRef.current, { opacity: 1, x: "0px" });
  });

  return { animeRef };
};

export default useBreadcrumbTitleAnime;