import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export async function About() {
  const t = await getTranslations("about");
  const facts = [
    { term: t("facts.base"), value: t("facts.baseValue") },
    { term: t("facts.focus"), value: t("facts.focusValue") },
    { term: t("facts.open"), value: t("facts.openValue") },
  ];

  return (
    <Reveal as="section" id="about" aria-labelledby="about-title" className="container-page py-24 sm:py-32 lg:py-40">
      <SectionHeading index="01" label={t("label")} title={t("title")} titleId="about-title" />

      <div className="mt-14 grid grid-cols-1 gap-12 *:min-w-0 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 lg:order-1 lg:col-span-4">
          <div data-reveal>
            <h3 className="eyebrow mb-4">{t("factsLabel")}</h3>
            <dl>
              {facts.map((f) => (
                <div key={f.term} className="flex items-baseline justify-between gap-6 border-t border-border py-4 last:border-b">
                  <dt className="text-sm text-muted-foreground">{f.term}</dt>
                  <dd className="text-right font-medium text-heading">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="order-1 grid content-start gap-6 text-lg leading-relaxed text-muted-foreground sm:text-xl lg:order-2 lg:col-span-8 xl:grid-cols-2 xl:gap-10">
          <p data-reveal className="text-heading">
            {t("p1")}
          </p>
          <p data-reveal>{t("p2")}</p>
        </div>
      </div>
    </Reveal>
  );
}
