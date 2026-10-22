"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = ["about", "work", "stack", "process", "contact"] as const;
type NavItem = (typeof NAV_ITEMS)[number];

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<NavItem | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const sections = NAV_ITEMS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Set<NavItem>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as NavItem;
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        // null while the hero (no nav item) occupies the middle band
        setActive(NAV_ITEMS.find((item) => visible.has(item)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [isHome]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md supports-backdrop-filter:bg-background/70"
          : "border-b border-transparent",
      )}
    >
      {/* Reading progress, driven by CSS scroll timelines (see globals.css) */}
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-primary" />

      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={t("a11y.home")}
          className="group flex items-baseline gap-0.5 text-[15px] font-semibold tracking-tight text-heading"
        >
          <span>Matías Díaz</span>
          <span className="size-1.5 -translate-y-px rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
        </Link>

        <nav aria-label={t("a11y.mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <Link
                  href={`/#${item}`}
                  aria-current={active === item ? "location" : undefined}
                  className="group relative inline-flex h-10 items-center px-3 text-sm text-muted-foreground transition-colors hover:text-heading aria-[current]:text-heading"
                >
                  {t(`nav.${item}`)}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 bottom-2 h-px origin-left bg-primary transition-transform duration-500 ease-out-expo",
                      active === item ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t("a11y.openMenu")}
          className="inline-flex size-10 items-center justify-center rounded-full border border-border text-heading transition-colors hover:border-primary hover:text-primary lg:hidden"
        >
          <Menu className="size-4.5" aria-hidden />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        closeLabel={t("a11y.closeMenu")}
        className="flex w-full flex-col border-border bg-background p-0 sm:max-w-sm"
      >
        <SheetTitle className="sr-only">{t("a11y.menu")}</SheetTitle>
        <div className="flex h-16 items-center px-6">
          <span className="eyebrow">{t("a11y.menu")}</span>
        </div>
        <nav aria-label={t("a11y.mainNav")} className="flex-1 px-6">
          <ol className="border-t border-border">
            {NAV_ITEMS.map((item, i) => (
              <li key={item} className="border-b border-border">
                <SheetClose asChild>
                  <Link
                    href={`/#${item}`}
                    className="group flex items-baseline gap-4 py-4 text-3xl font-semibold tracking-tight text-heading"
                  >
                    <span className="font-mono text-xs font-normal text-muted-foreground">0{i + 1}</span>
                    <span className="transition-colors group-hover:text-primary">{t(`nav.${item}`)}</span>
                    <ArrowUpRight className="ml-auto size-5 self-center text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-primary" aria-hidden />
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex items-center justify-between gap-4 border-t border-border px-6 py-5">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}
