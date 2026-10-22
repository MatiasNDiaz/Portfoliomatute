import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { stack } from "@/data/stack";
import type { TechGroup } from "@/types/project";

const GROUPS: TechGroup[] = ["frontend", "backend", "database", "tooling"];

export async function Stack() {
  const t = await getTranslations("stack");

  return (
    <Reveal as="section" id="stack" aria-labelledby="stack-title" className="container-page py-24 sm:py-32 lg:py-40">
      <SectionHeading index="03" label={t("label")} title={t("title")} intro={t("intro")} titleId="stack-title" />

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 *:min-w-0 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
        {GROUPS.map((group, gi) => (
          <div key={group} data-reveal>
            <div className="flex items-baseline justify-between border-b border-heading/80 pb-3">
              <h3 className="text-lg font-semibold tracking-tight">{t(`groups.${group}`)}</h3>
              <span className="font-mono text-xs text-muted-foreground">
                {String(gi + 1).padStart(2, "0")}/{String(GROUPS.length).padStart(2, "0")}
              </span>
            </div>
            <ul>
              {stack[group].map((item) => (
                <li
                  key={item.name}
                  className="group flex items-baseline justify-between gap-4 border-b border-border py-3 transition-colors"
                >
                  <span className="text-heading transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
                    {item.name}
                  </span>
                  <span className="text-right font-mono text-[11px] leading-4 text-muted-foreground transition-colors group-hover:text-primary">
                    {item.usedIn.join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
