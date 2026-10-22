"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Project media choreography:
 * - [data-media-main] unmasks with a clip-path inset as it enters (all sizes).
 * - [data-media-float] (the phone) drifts against the scroll on larger screens.
 * Visible by default; nothing is hidden unless motion is allowed.
 */
export function MediaMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION.ok, () => {
        gsap.fromTo(
          "[data-media-main]",
          { clipPath: "inset(14% 8% 14% 8% round 12px)", scale: 0.97 },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            scale: 1,
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
          },
        );
      });

      mm.add(MOTION.rich, () => {
        gsap.fromTo(
          "[data-media-float]",
          { yPercent: 14 },
          {
            yPercent: -10,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
