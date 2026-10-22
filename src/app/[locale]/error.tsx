"use client";

import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { cta } from "@/components/ui/cta";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center pt-16">
      <div className="container-page">
        <h1 className="max-w-[16ch] text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">{t("title")}</h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">{t("body")}</p>
        <button type="button" onClick={reset} className={cta({ className: "mt-10" })}>
          <RotateCcw aria-hidden />
          {t("retry")}
        </button>
      </div>
    </section>
  );
}
