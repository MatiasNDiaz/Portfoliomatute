"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Scroll-linked depth for the hero. The entrance itself is pure CSS (globals.css),
 * so this only adds scrubbed motion on larger screens without reduced motion:
 * the portrait drifts slightly and the headline eases away as you scroll.
 * It animates transforms/opacity only and never pins or hijacks scrolling.
 */
export function HeroMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.rich, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 },
          })
          .to("[data-hero-title]", { yPercent: -14, opacity: 0.25 }, 0)
          .to("[data-hero-graphic]", { yPercent: 8 }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={className} aria-labelledby="hero-title">
      {children}
    </section>
  );
}
