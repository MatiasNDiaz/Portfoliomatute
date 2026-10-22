import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types/project";

type FrameProps = {
  image: ProjectImage;
  locale: Locale;
  sizes: string;
  eager?: boolean;
  className?: string;
};

/** Minimal browser chrome around a real desktop screenshot. */
export function BrowserFrame({ image, locale, sizes, eager, className, host }: FrameProps & { host?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_60px_-30px_rgb(16_42_86/0.35)]", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-border px-4" aria-hidden>
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </span>
        {host && (
          <span className="mx-auto truncate rounded-full bg-muted px-4 py-0.5 font-mono text-[11px] text-muted-foreground">
            {host}
          </span>
        )}
        <span className="w-[42px]" />
      </div>
      <div className="overflow-hidden">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt[locale]}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover/media:scale-[1.025]"
        />
      </div>
    </figure>
  );
}

/** Phone silhouette around a real mobile screenshot. */
export function PhoneFrame({ image, locale, sizes, className }: FrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[1.6rem] border border-border-strong bg-heading p-1.5 shadow-[0_24px_50px_-20px_rgb(16_42_86/0.45)] dark:bg-elevated",
        className,
      )}
    >
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt[locale]}
        sizes={sizes}
        className="h-auto w-full rounded-[1.2rem]"
      />
    </figure>
  );
}
