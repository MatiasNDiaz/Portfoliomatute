import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { MediaMotion } from "@/components/motion/media-motion";
import { BrowserFrame, PhoneFrame } from "@/components/projects/device-frames";
import { ExternalLink } from "@/components/ui/external-link";
import { cta } from "@/components/ui/cta";
import { hostOf } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

const VISIBLE_STACK = 6;

/**
 * Editorial project spread: large framed screenshot with an overlapping phone,
 * a giant index numeral and the essentials. Layout mirrors on odd rows.
 */
export async function ProjectFeature({ project, locale, flip }: { project: Project; locale: Locale; flip?: boolean }) {
  const t = await getTranslations("work");
  const phone = project.gallery?.find((g) => g.device === "mobile");
  const host = project.liveUrl ? hostOf(project.liveUrl) : undefined;
  const titleId = `project-${project.slug}`;

  return (
    <article aria-labelledby={titleId} className="grid grid-cols-1 items-center gap-10 *:min-w-0 lg:grid-cols-12 lg:gap-8">
      <MediaMotion className={cn("relative lg:col-span-8", flip && "lg:order-2")}>
        <div className={cn("group/media", flip ? "lg:pl-[12%]" : "lg:pr-[12%]")}>
          {project.cover && (
            <div data-media-main>
              <BrowserFrame
                image={project.cover}
                locale={locale}
                host={host}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          )}
        </div>
        {phone && (
          <div
            data-media-float
            className={cn(
              "absolute -bottom-8 w-[24%] max-w-47.5 sm:-bottom-10",
              flip ? "left-0 lg:left-0" : "right-0 lg:right-0",
            )}
          >
            <PhoneFrame image={phone} locale={locale} sizes="(min-width: 1024px) 190px, 24vw" />
          </div>
        )}
      </MediaMotion>

      <div className={cn("relative lg:col-span-4", flip && "lg:order-1")}>
        <span
          aria-hidden
          data-reveal
          className="pointer-events-none block select-none text-[5.5rem] leading-none font-extralight tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--border-strong)] sm:text-[7rem]"
        >
          {project.index}
        </span>

        <div data-reveal className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="eyebrow text-primary">{t(`category.${project.category}`)}</span>
          <span className="eyebrow">· {project.year}</span>
        </div>

        <h3 id={titleId} data-reveal className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          {project.name}
        </h3>
        <p data-reveal className="mt-2 text-lg text-heading">
          {project.tagline[locale]}
        </p>
        <p data-reveal className="mt-5 leading-relaxed text-muted-foreground">
          {project.summary[locale]}
        </p>

        <dl data-reveal className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
          <div>
            <dt className="eyebrow mb-1.5">{t("role")}</dt>
            <dd className="leading-relaxed text-foreground">{project.role[locale]}</dd>
          </div>
          <div>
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
        </dl>

        <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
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
