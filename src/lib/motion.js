import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 0.9 });

// One easing curve shared by GSAP, Framer Motion and CSS (--ease).
export const EASE = [0.22, 1, 0.36, 1];

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const prefersReducedMotion = () =>
  !window.matchMedia(MOTION_OK).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
