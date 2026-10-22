import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";

import { HeroMotion } from "@/components/motion/hero-motion";
import { cta } from "@/components/ui/cta";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = (await getLocale()) as Locale;

  return (
    <HeroMotion className="bg-blueprint relative isolate flex min-h-svh flex-col overflow-clip pt-16">
      {/* fade the blueprint grid out towards the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,var(--background)_70%)]"
      />

      <div className="container-page grid flex-1 grid-cols-1 items-center gap-y-10 pt-10 pb-8 lg:grid-cols-12 lg:gap-x-8 lg:pt-6">
        <div data-hero-title className="lg:col-span-7">
          <div className="fade-up mb-8 flex flex-wrap items-center gap-x-5 gap-y-3" style={delay(0)}>
            <span className="eyebrow">{t("eyebrow")}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <span className="pulse-dot relative size-1.5 rounded-full bg-primary" aria-hidden />
              {t("status")}
            </span>
          </div>

          <h1
            id="hero-title"
            className="font-semibold leading-[0.84] tracking-[-0.06em] text-heading text-[clamp(4.25rem,21vw,7.5rem)] sm:text-[clamp(6rem,17vw,10rem)] lg:text-[clamp(7rem,11.4vw,12.5rem)]"
          >
            <span className="line-mask">
              <span className="line-inner" style={delay(0)}>
                Matías
              </span>
            </span>
            <span className="line-mask">
              <span className="line-inner" style={delay(1)}>
                Díaz<span className="text-primary">.</span>
              </span>
            </span>
            <span className="line-mask mt-5 text-[clamp(1.6rem,6.4vw,2.4rem)] leading-none tracking-[-0.035em] sm:mt-7 lg:text-[clamp(2rem,3.3vw,3.4rem)]">
              <span className="line-inner" style={delay(2)}>
                Full-Stack{" "}
                <span className="font-serif font-normal tracking-[-0.01em] text-primary italic">Developer</span>
              </span>
            </span>
          </h1>

          <p
            className="fade-up mt-7 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={delay(3)}
          >
            {t("lead")}
          </p>

          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={delay(4)}>
            <Link href="/#work" className={cta({ variant: "primary" })}>
              {t("ctaWork")}
              <ArrowRight aria-hidden />
            </Link>
            <Link href="/#contact" className={cta({ variant: "outline" })}>
              {t("ctaContact")}
            </Link>
          </div>
        </div>

        <div data-hero-graphic className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:col-span-5 lg:max-w-sm 2xl:max-w-md">
          <figure className="fade-up relative aspect-square" style={delay(3)}>
            {/* orbit rings: a static hairline and a slowly rotating dashed ring with a blue dot */}
            <span aria-hidden className="absolute inset-[-7%] rounded-full border border-border-strong/70" />
            <span aria-hidden className="orbit absolute inset-[-14%] rounded-full border border-dashed border-primary/35">
              <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full bg-primary" />
            </span>
            <Image
              src={profile.portrait.src}
              width={profile.portrait.width}
              height={profile.portrait.height}
              alt={t("portraitAlt")}
              sizes="(min-width: 1024px) 28rem, (min-width: 640px) 24rem, 18rem"
              loading="eager"
              fetchPriority="high"
              className="relative size-full rounded-full border border-border object-cover object-[50%_22%] shadow-[0_30px_60px_-30px_rgb(16_42_86/0.45)]"
            />
          </figure>
        </div>
      </div>

      {/* bottom rail: scroll cue + selected work index */}
      <div className="container-page fade-up pb-6" style={delay(6)}>
        <div className="flex items-end justify-between gap-8 border-t border-border pt-5">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-heading"
          >
            <span className="relative block h-9 w-px overflow-hidden bg-border" aria-hidden>
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/3 bg-primary" />
            </span>
            <span className="eyebrow group-hover:text-heading">{t("scroll")}</span>
            <ArrowDown className="size-3.5 motion-safe:group-hover:translate-y-0.5" aria-hidden />
          </a>

          <nav aria-label={t("selected")} className="hidden md:block">
            <ul className="flex items-center gap-8">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group inline-flex items-baseline gap-2 text-sm text-muted-foreground transition-colors hover:text-heading"
                  >
                    <span className="font-mono text-[11px] text-primary">{p.index}</span>
                    <span className="font-medium">{p.name}</span>
                    <span className="hidden text-xs lg:inline">— {p.tagline[locale]}</span>
                    <ArrowUpRight
                      className="size-3.5 self-center opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </HeroMotion>
  );
}
