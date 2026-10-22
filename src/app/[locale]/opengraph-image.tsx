import { ImageResponse } from "next/og";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Name + role reads the same in both locales.
export const alt = `${profile.name} — ${profile.role}`;

/** Typographic share card generated at build time, in the site's palette. */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "hero" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#070d19",
          backgroundImage:
            "linear-gradient(to right, rgba(96,165,250,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#f3f7ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#9cafcb", textTransform: "uppercase" }}>
          {t("eyebrow")}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -8, lineHeight: 0.9 }}>
            {profile.name}
            <span style={{ color: "#60a5fa" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 48, color: "#60a5fa" }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9cafcb", maxWidth: 900 }}>{t("lead")}</div>
      </div>
    ),
    size,
  );
}
