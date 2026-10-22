import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/reveal";
import { ProjectFeature } from "@/components/projects/project-feature";
import { SectionHeading } from "@/components/sections/section-heading";
import { featuredProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

export async function Work() {
  const t = await getTranslations("work");
  const locale = (await getLocale()) as Locale;

  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-border bg-card/50 py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <Reveal>
          <SectionHeading index="02" label={t("label")} title={t("title")} intro={t("intro")} titleId="work-title" />
        </Reveal>

        <div className="mt-20 space-y-32 sm:mt-28 lg:space-y-44">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug}>
              <ProjectFeature project={project} locale={locale} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
