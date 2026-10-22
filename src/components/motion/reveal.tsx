"use client";

import { useRef, type ElementType, type HTMLAttributes } from "react";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** Delay between [data-reveal] items entering together, in seconds. */
  stagger?: number;
};

/**
 * Fades [data-reveal] descendants in as they enter the viewport.
 * Content is fully visible in the server HTML; the hidden "from" state is only
 * applied after hydration, and never when the visitor prefers reduced motion.
 * Everything created inside matchMedia is reverted on unmount.
 */
export function Reveal({ children, as: Tag = "div", stagger = 0.08, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current);
        if (!items.length) return;
        gsap.set(items, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
