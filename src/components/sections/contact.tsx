import { ArrowUpRight, Briefcase } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/reveal";
import { GithubIcon, GmailIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { cta } from "@/components/ui/cta";
import { ExternalLink } from "@/components/ui/external-link";
import { mailtoLink, profile, whatsappLink } from "@/data/profile";

export async function Contact() {
  const t = await getTranslations("contact");
  const projectHref = whatsappLink(t("whatsappMessage"));
  const jobHref = mailtoLink(`${t("jobSubject")} — ${profile.name}`);

  const channels = [
    {
      key: "whatsapp",
      label: t("whatsapp"),
      value: profile.phoneDisplay,
      href: projectHref,
      icon: WhatsappIcon,
      external: true,
    },
    {
      key: "email",
      label: t("email"),
      value: profile.email,
      href: mailtoLink(),
      icon: GmailIcon,
      external: false,
    },
    {
      key: "linkedin",
      label: t("linkedin"),
      value: "in/matias--diaz",
      href: profile.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      key: "github",
      label: t("github"),
      value: "MatiasNDiaz",
      href: profile.github,
      icon: GithubIcon,
      external: true,
    },
  ] as const;

  return (
    <Reveal
      as="section"
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-clip bg-band text-band-foreground [--grid-line:rgb(127_178_255/0.07)]"
    >
      <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-1/3 right-[-10%] -z-10 size-[70vmax] rounded-full border border-band-border"
      />
      <div
        aria-hidden
        className="absolute top-[-12%] right-[8%] -z-10 size-[42vmax] rounded-full border border-band-border"
      />

      <div className="container-page py-24 sm:py-32 lg:py-40">
        <div data-reveal className="flex items-center gap-3">
          <span className="font-mono text-xs text-band-accent">(05)</span>
          <span className="h-px w-8 bg-band-border" aria-hidden />
          <span className="eyebrow text-band-muted">{t("label")}</span>
        </div>

        <h2
          id="contact-title"
          data-reveal
          className="mt-8 max-w-[14ch] text-[clamp(2.5rem,11vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-band-foreground hyphens-auto"
        >
          {t("title")}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-12 *:min-w-0 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p data-reveal className="max-w-md text-lg leading-relaxed text-band-muted sm:text-xl">
              {t("lead")}
            </p>
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ExternalLink href={projectHref} className={cta({ variant: "band" })}>
                <WhatsappIcon aria-hidden />
                {t("ctaProject")}
              </ExternalLink>
              <a href={jobHref} className={cta({ variant: "band-outline" })}>
                <Briefcase aria-hidden />
                {t("ctaJob")}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 data-reveal className="eyebrow mb-4 text-band-muted">
              {t("channels")}
            </h3>
            <ul data-reveal className="border-t border-band-border">
              {channels.map(({ key, label, value, href, icon: Icon, external }) => {
                const inner = (
                  <>
                    <Icon className="size-5 shrink-0 text-band-accent" aria-hidden />
                    {/* label stacks above the value on phones so long values (email) never get cut */}
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
                      <span className="text-xs text-band-muted sm:w-24 sm:shrink-0 sm:text-sm">{label}</span>
                      <span className="text-[15px] font-medium [overflow-wrap:anywhere] sm:text-lg">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-band-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-band-accent"
                      aria-hidden
                    />
                  </>
                );
                const className =
                  "group flex min-h-16 items-center gap-3 border-b border-band-border py-4 transition-colors hover:text-band-accent";
                return (
                  <li key={key}>
                    {external ? (
                      <ExternalLink href={href} className={className}>
                        {inner}
                      </ExternalLink>
                    ) : (
                      <a href={href} className={className}>
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
