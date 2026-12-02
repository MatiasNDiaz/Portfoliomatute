import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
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

        <div className="mt-12 space-y-10 sm:mt-16 sm:space-y-14 lg:space-y-16">
          {featuredProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
