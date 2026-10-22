"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Plain links (crawlable, work without JS) to the same page in each locale.
 * usePathname() returns the locale-less path, so a case study stays a case study.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("locale");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={cn("flex items-center rounded-full border border-border p-1", className)}>
      {routing.locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            aria-label={t(locale)}
            scroll={false}
            className={cn(
              "inline-flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 font-mono text-xs uppercase tracking-wider transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-heading",
            )}
          >
            {locale}
          </Link>
        );
      })}
    </nav>
  );
}
