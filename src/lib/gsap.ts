"use client";

// Imported only by client motion components, so GSAP never ships with
// routes or components that don't animate.
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Media queries shared by every motion component. */
export const MOTION = {
  /** Any animation at all. */
  ok: "(prefers-reduced-motion: no-preference)",
  /** Scrubbed / parallax effects: only on larger screens with fine pointers. */
  rich: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
