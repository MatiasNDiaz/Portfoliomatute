import type { ReactNode } from "react";

// The <html> element lives in app/[locale]/layout.tsx so `lang` matches the route.
// This passthrough root exists so app/not-found.tsx can handle non-localized paths.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
