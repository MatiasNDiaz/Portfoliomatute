"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Scrubs [data-line] from 0 to full length while the block scrolls through
 * the viewport (scaleX on wide screens, scaleY when the steps stack), and
 * grows each [data-node] in as the line reaches it.
 */
export function DrawLine({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          wide: `${MOTION.ok} and (min-width: 1024px)`,
          narrow: `${MOTION.ok} and (max-width: 1023.98px)`,
        },
        (ctx) => {
          const { wide } = ctx.conditions as { wide: boolean };
          const scrollTrigger = { trigger: ref.current, start: "top 75%", end: "bottom 60%", scrub: 0.6 };

          gsap.fromTo(
            "[data-line]",
            wide ? { scaleX: 0 } : { scaleY: 0 },
            { ...(wide ? { scaleX: 1 } : { scaleY: 1 }), ease: "none", scrollTrigger },
          );
          gsap.fromTo(
            "[data-node]",
            { scale: 0.45, opacity: 0.3 },
            { scale: 1, opacity: 1, stagger: 0.25, ease: "none", scrollTrigger },
          );
        },
      );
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
