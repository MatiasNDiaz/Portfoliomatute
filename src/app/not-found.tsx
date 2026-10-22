import Link from "next/link";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

// Reached only for paths the locale proxy doesn't handle (e.g. unknown files).
// It renders outside [locale], so it carries its own <html> and stays bilingual.
export default function RootNotFound() {
  return (
    <html lang={routing.defaultLocale} className={fontVariables}>
      <body className="bg-blueprint flex min-h-dvh items-center">
        <main className="container-page">
          <p className="font-mono text-sm text-primary">404</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">Página no encontrada.</h1>
          <p className="mt-3 text-lg text-muted-foreground" lang="en">
            Page not found.
          </p>
          <p className="mt-10 flex gap-6 font-medium">
            <Link href="/es" className="text-primary hover:underline">
              Ir al inicio
            </Link>
            <Link href="/en" lang="en" className="text-primary hover:underline">
              Go home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
