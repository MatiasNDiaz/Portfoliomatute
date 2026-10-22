import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

const ogLocale: Record<Locale, string> = { es: "es_AR", en: "en_US" };

/**
 * Canonical + hreflang alternates for a path that exists in every locale.
 * `path` is locale-less and starts with "/" ("/" for the home page).
 */
export function localizedAlternates(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}${suffix}`]),
  );
  return {
    canonical: `/${locale}${suffix}`,
    languages: { ...languages, "x-default": `/${routing.defaultLocale}${suffix}` },
  };
}

export function openGraphLocale(locale: Locale) {
  return {
    locale: ogLocale[locale],
    alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
  };
}
