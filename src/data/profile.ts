/**
 * Single source of truth for personal and contact data.
 * Every component reads links from here — never hard-code them elsewhere.
 */

const whatsappNumber = "543515067576"; // +54 351 506 7576, international format without symbols

/**
 * Public URL used for canonical links, hreflang, Open Graph and the sitemap.
 * 1. NEXT_PUBLIC_SITE_URL — set it once a custom domain exists.
 * 2. VERCEL_PROJECT_PRODUCTION_URL — provided automatically by Vercel at build time.
 * 3. localhost for local development.
 */
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const profile = {
  name: "Matías Díaz",
  role: "Full-Stack Developer",
  country: "Argentina",
  email: "matidiazargentino21@gmail.com",
  phoneDisplay: "+54 351 506 7576",
  whatsappNumber,
  linkedin: "https://www.linkedin.com/in/matias--diaz/",
  // Verified: this repository's own remote is github.com/MatiasNDiaz/Portfoliomatute.
  github: "https://github.com/MatiasNDiaz",
  // Optimized WebP generated from public/images/Matiportfolio.png
  portrait: { src: "/images/matias-diaz.webp", width: 1000, height: 1333 },
  // About section photo, taken at En Compañía (La Cumbre). Pre-cropped 4:5 WebP at
  // quality 95, served as-is (unoptimized) so it isn't re-compressed.
  aboutPhoto: { src: "/images/about/matias-diaz-encompania.webp", width: 736, height: 920 },
  siteUrl: resolveSiteUrl(),
} as const;

export type ContactIntent = "project" | "job";

export function mailtoLink(subject?: string) {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
