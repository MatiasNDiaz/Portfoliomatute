import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { FeatureGroup } from "@/types/project";

/**
 * Titled groups render as a grid of blocks (one per group); a single untitled
 * group renders as a grid of numbered tiles.
 */
export function FeatureBlocks({ groups, locale, className }: { groups: FeatureGroup[]; locale: Locale; className?: string }) {
  const titled = groups.every((g) => g.title);

  if (!titled) {
    const items = groups.flatMap((g) => g.items[locale]);
    return (
      <ol className={cn("grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border *:min-w-0 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {items.map((item, i) => (
          <li key={item} data-reveal className="flex flex-col gap-6 bg-background p-6 sm:p-8">
            <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-lg leading-snug font-medium text-heading">{item}</span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border *:min-w-0 md:grid-cols-2", className)}>
      {groups.map((group, gi) => (
        <section key={group.title![locale]} data-reveal className="bg-background p-6 sm:p-8 lg:p-10">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-primary">{String(gi + 1).padStart(2, "0")}</span>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{group.title![locale]}</h3>
          </div>
          <ul className="mt-6 space-y-3">
            {group.items[locale].map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
