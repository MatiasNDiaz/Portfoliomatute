import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { MediaMotion } from "@/components/motion/media-motion";
import { BrowserFrame, PhoneFrame } from "@/components/projects/device-frames";
import { ExternalLink } from "@/components/ui/external-link";
import { cta } from "@/components/ui/cta";
import { hostOf } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/types/project";

const VISIBLE_STACK = 6;

/**
 * Project case card: framed screenshot (with the phone tucked inside the card)
 * next to the essentials, so image, title and details read as one unit.
 * The card itself isn't a link; the CTAs are.
 */
export async function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations("work");
  const phone = project.gallery?.find((g) => g.device === "mobile");
  const host = project.liveUrl ? hostOf(project.liveUrl) : undefined;
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="group/media grid grid-cols-1 items-start gap-8 rounded-2xl border border-border bg-card p-4 transition-colors duration-300 *:min-w-0 hover:border-border-strong sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8"
    >
      <MediaMotion className="relative lg:col-span-7">
        {project.cover && (
          <div data-media-main>
            <BrowserFrame
              image={project.cover}
              locale={locale}
              host={host}
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
          </div>
        )}
        {phone && (
          // The outer offset absorbs the phone's scroll drift (+14% → -10% of its
          // height, from 768px up), so it never leaves the media box.
          <div className="absolute right-3 bottom-3 w-[22%] max-w-42 md:-translate-y-[14%]">
            <div data-media-float>
              <PhoneFrame image={phone} locale={locale} sizes="(min-width: 1024px) 168px, 22vw" />
            </div>
          </div>
        )}
      </MediaMotion>

      <div className="flex flex-col lg:col-span-5 lg:self-stretch">
        <div data-reveal className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-xs leading-4 text-heading">{project.index}</span>
          <span aria-hidden className="h-px w-5 bg-border-strong" />
          <span className="eyebrow text-primary">{t(`category.${project.category}`)}</span>
          <span className="eyebrow">· {project.year}</span>
        </div>

        <h3 id={titleId} data-reveal className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.name}
        </h3>
        <p data-reveal className="mt-1.5 text-lg text-heading">
          {project.tagline[locale]}
        </p>
        <p data-reveal className="mt-4 leading-relaxed text-muted-foreground">
          {project.summary[locale]}
        </p>

        <dl data-reveal className="mt-5 text-sm">
          <div className="border-t border-border py-4">
            <dt className="eyebrow mb-2">{t("stack")}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, VISIBLE_STACK).map((tech) => (
                  <li key={tech} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                    {tech}
                  </li>
                ))}
                {project.stack.length > VISIBLE_STACK && (
                  <li className="rounded-full px-1.5 py-1 font-mono text-xs text-muted-foreground">
                    +{project.stack.length - VISIBLE_STACK}
                  </li>
                )}
              </ul>
            </dd>
          </div>
          <div className="border-t border-border pt-4">
            <dt className="eyebrow mb-1.5">{t("role")}</dt>
            <dd className="leading-relaxed text-foreground">{project.role[locale]}</dd>
          </div>
        </dl>

        <div data-reveal className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-auto lg:pt-6">
          <Link href={`/projects/${project.slug}`} className={cta({ variant: "primary" })}>
            {t("caseStudy")}
            <ArrowRight aria-hidden />
          </Link>
          {project.liveUrl && (
            <ExternalLink href={project.liveUrl} className={cta({ variant: "outline" })}>
              {t("visit")}
              <ArrowUpRight aria-hidden />
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
