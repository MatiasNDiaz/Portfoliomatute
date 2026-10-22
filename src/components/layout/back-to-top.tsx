"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Floating blue button, bottom-right, shown once the visitor has scrolled past
 * the first screen. While hidden it is inert, so it never catches taps or focus.
 */
export function BackToTop() {
  const t = useTranslations("a11y");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("backToTop")}
      title={t("backToTop")}
      inert={!visible}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_12px_30px_-8px_rgb(21_94_239/0.55)] transition-[opacity,transform,background-color] duration-300 ease-out-expo hover:bg-primary-strong focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 sm:size-14 dark:shadow-[0_12px_30px_-8px_rgb(96_165_250/0.4)] dark:hover:bg-[#93c5fd]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5 sm:size-6" aria-hidden />
    </button>
  );
}
