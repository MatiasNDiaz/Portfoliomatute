import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cta } from "@/components/ui/cta";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="bg-blueprint flex min-h-[80svh] items-center pt-16">
      <div className="container-page">
        <p className="font-mono text-sm text-primary">{t("code")}</p>
        <h1 className="mt-4 max-w-[16ch] text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">{t("title")}</h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">{t("body")}</p>
        <Link href="/" className={cta({ className: "mt-10" })}>
          <ArrowLeft aria-hidden />
          {t("home")}
        </Link>
      </div>
    </section>
  );
}
