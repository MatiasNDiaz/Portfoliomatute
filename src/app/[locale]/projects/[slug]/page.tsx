import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { MediaMotion } from "@/components/motion/media-motion";
import { Reveal } from "@/components/motion/reveal";
import { BrowserFrame, PhoneFrame } from "@/components/projects/device-frames";
import { FeatureBlocks } from "@/components/projects/feature-blocks";
import { ExternalLink } from "@/components/ui/external-link";
import { getAdjacentProject, getProject, hostOf, projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { localizedAlternates, openGraphLocale } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) return {};

  const title = `${project.name} — ${project.tagline[locale]}`;
  return {
    title,
    description: project.summary[locale],
    alternates: localizedAlternates(locale, `/projects/${slug}`),
    openGraph: {
      type: "article",
      title,
      description: project.summary[locale],
      url: `/${locale}/projects/${slug}`,
      ...openGraphLocale(locale),
      ...(project.cover && {
        images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt[locale] }],
      }),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("project");
  const tw = await getTranslations("work");
  const next = getAdjacentProject(slug);
  const phone = project.gallery?.find((g) => g.device === "mobile");

  return (
    <article className="pt-16">
      {/* ---------- header ---------- */}
      <header className="bg-blueprint relative border-b border-border">
        <div className="container-page pt-12 pb-14 sm:pt-16 lg:pb-20">
          <Link
            href="/#work"
            className="group inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-heading"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            {t("back")}
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-10 *:min-w-0 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="fade-up eyebrow text-primary">
                {project.index} · {project.tagline[locale]}
              </p>
              <h1 className="font-semibold leading-[0.86] tracking-[-0.06em] text-[clamp(2.75rem,15vw,10rem)] lg:text-[clamp(6rem,9.5vw,10rem)]">
                <span className="line-mask mt-4">
                  <span className="line-inner">{project.name}</span>
                </span>
              </h1>
              <p className="fade-up mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground sm:text-2xl" style={{ ["--i" as string]: 1 }}>
                {project.summary[locale]}
              </p>
            </div>

            <dl className="fade-up grid grid-cols-2 gap-6 text-sm *:min-w-0 lg:col-span-4 lg:grid-cols-1" style={{ ["--i" as string]: 2 }}>
              <Meta term={t("year")}>{project.year}</Meta>
              <Meta term={t("category")}>{tw(`category.${project.category}`)}</Meta>
              {project.location && <Meta term={t("location")}>{project.location[locale]}</Meta>}
              {(project.liveUrl || project.repos?.length) && (
                <Meta term={t("links")} className="col-span-2 lg:col-span-1">
                  <ul className="space-y-1.5">
                    {project.liveUrl && (
                      <li>
                        <ExternalLink href={project.liveUrl} className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                          {hostOf(project.liveUrl)}
                          <ArrowUpRight className="size-3.5" aria-hidden />
                        </ExternalLink>
                      </li>
                    )}
                    {project.repos?.map((repo) => (
                      <li key={repo.url}>
                        <ExternalLink href={repo.url} className="inline-flex items-center gap-1.5 text-heading hover:text-primary">
                          {repo.label[locale]}
                          <ArrowUpRight className="size-3.5" aria-hidden />
                        </ExternalLink>
                      </li>
                    ))}
                  </ul>
                </Meta>
              )}
            </dl>
          </div>
        </div>
      </header>

      {/* ---------- cover ---------- */}
      {project.cover && (
        <div className="container-page py-14 sm:py-20">
          <MediaMotion>
            <div data-media-main className="group/media">
              <BrowserFrame
                image={project.cover}
                locale={locale}
                host={project.liveUrl ? hostOf(project.liveUrl) : undefined}
                sizes="(min-width: 1408px) 1312px, 100vw"
                eager
              />
            </div>
          </MediaMotion>
        </div>
      )}

      {/* ---------- overview + approach ---------- */}
      <Reveal className="container-page pb-20 sm:pb-28">
        <div className="grid grid-cols-1 gap-14 *:min-w-0 lg:grid-cols-12 lg:gap-8">
          <Block title={t("overview")} className="lg:col-span-7">
            <div className="space-y-5">
              {project.description[locale].map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-heading" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Block>

          <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
            <div data-reveal className="border-l-2 border-primary pl-6">
              <h2 className="eyebrow mb-4 text-primary">{t("approach")}</h2>
              <p className="text-lg leading-relaxed text-heading">{project.approach[locale]}</p>
            </div>
            {phone && (
              <div data-reveal>
                <h2 className="eyebrow mb-5">{t("gallery")}</h2>
                <PhoneFrame image={phone} locale={locale} sizes="240px" className="w-50 sm:w-60" />
              </div>
            )}
          </aside>
        </div>
      </Reveal>

      {/* ---------- features ---------- */}
      <section aria-labelledby="features-title" className="border-y border-border bg-card/50 py-20 sm:py-28">
        <Reveal className="container-page">
          <h2 id="features-title" data-reveal className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            {t("features")}
          </h2>
          <FeatureBlocks groups={project.features} locale={locale} className="mt-12" />
        </Reveal>
      </section>

      {/* ---------- role, decisions, stack ---------- */}
      <Reveal className="container-page py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-14 *:min-w-0 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-14 lg:col-span-7">
            <Block title={t("role")}>
              <p className="text-heading">{project.role[locale]}</p>
            </Block>
            <Block title={t("decisions")}>
              <ol className="space-y-4">
                {project.decisions[locale].map((d, i) => (
                  <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="pt-1 font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>
            </Block>
          </div>
          <Block title={t("stack")} className="lg:col-span-4 lg:col-start-9">
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                  {tech}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </Reveal>

      {/* ---------- next project ---------- */}
      <Link
        href={`/projects/${next.slug}`}
        className="group block border-t border-border bg-card/50 transition-colors hover:bg-elevated"
      >
        <div className="container-page flex items-end justify-between gap-6 py-16 sm:py-24">
          <div>
            <span className="eyebrow">{t("next")}</span>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-heading sm:text-7xl lg:text-8xl">
              {next.name}
            </p>
            <p className="mt-2 text-muted-foreground">{next.tagline[locale]}</p>
          </div>
          <ArrowRight
            className="mb-4 size-10 shrink-0 text-primary transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:size-14"
            aria-hidden
          />
        </div>
      </Link>
    </article>
  );
}

function Meta({ term, children, className }: { term: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="eyebrow mb-1.5">{term}</dt>
      <dd className="text-heading">{children}</dd>
    </div>
  );
}

function Block({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section data-reveal className={className}>
      <h2 className="eyebrow mb-5 border-b border-border pb-3 text-heading">{title}</h2>
      <div className="text-lg leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}
