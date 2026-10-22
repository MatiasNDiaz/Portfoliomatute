import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { profile } from "@/data/profile";
import { ExternalLink } from "@/components/ui/external-link";

export async function SiteFooter() {
  const t = await getTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-6 pt-8 pb-24 text-sm text-muted-foreground sm:pb-8 md:flex-row md:items-center md:justify-between md:pr-24">
        <p>
          © {year} {profile.name}. {t("footer.rights")}{" "}
          <span className="hidden sm:inline">{t("footer.built")}</span>
        </p>
        <div className="flex items-center gap-6">
          <ExternalLink href={profile.linkedin} className="transition-colors hover:text-primary">
            LinkedIn
          </ExternalLink>
          <ExternalLink href={profile.github} className="transition-colors hover:text-primary">
            GitHub
          </ExternalLink>
          <a href="#main" className="group inline-flex items-center gap-1.5 transition-colors hover:text-primary">
            {t("footer.top")}
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
