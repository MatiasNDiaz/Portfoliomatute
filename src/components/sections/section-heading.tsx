import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  title: string;
  titleId: string;
  intro?: string;
  className?: string;
};

/** Numbered eyebrow on a hairline + large headline; used by every home section. */
export function SectionHeading({ index, label, title, titleId, intro, className }: Props) {
  return (
    <div className={cn("grid grid-cols-1 gap-8 *:min-w-0 lg:grid-cols-12 lg:gap-8", className)}>
      <div data-reveal className="flex items-center gap-3 lg:col-span-4 lg:items-start lg:pt-3">
        <span className="font-mono text-xs text-primary">({index})</span>
        <span className="h-px w-8 bg-border-strong" aria-hidden />
        <span className="eyebrow">{label}</span>
      </div>
      <div className="lg:col-span-8">
        <h2
          id={titleId}
          data-reveal
          className="max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {title}
        </h2>
        {intro && (
          <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
