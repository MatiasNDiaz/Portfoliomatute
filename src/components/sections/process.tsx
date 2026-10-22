import { getTranslations } from "next-intl/server";
import { DrawLine } from "@/components/motion/draw-line";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

const STEPS = ["understand", "plan", "build", "validate", "improve"] as const;

export async function Process() {
  const t = await getTranslations("process");

  return (
    <Reveal
      as="section"
      id="process"
      aria-labelledby="process-title"
      className="border-t border-border bg-card/50 py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page">
        <SectionHeading index="04" label={t("label")} title={t("title")} intro={t("intro")} titleId="process-title" />

        <DrawLine className="relative mt-16 lg:mt-24">
          {/* track + animated fill: horizontal on desktop, vertical when stacked */}
          <div aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-border lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
            <div data-line className="size-full origin-top bg-primary lg:origin-left" />
          </div>

          <ol className="relative grid grid-cols-1 gap-12 *:min-w-0 lg:grid-cols-5 lg:gap-8">
            {STEPS.map((step, i) => (
              <li key={step} data-reveal className="relative pl-10 lg:pt-12 lg:pl-0">
                <span
                  data-node
                  aria-hidden
                  className="absolute top-1 left-0 size-3.75 rounded-full border-4 border-background bg-primary lg:top-0"
                />
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{t(`steps.${step}.title`)}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">{t(`steps.${step}.body`)}</p>
              </li>
            ))}
          </ol>
        </DrawLine>
      </div>
    </Reveal>
  );
}
