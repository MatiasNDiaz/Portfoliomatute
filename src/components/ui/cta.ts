import { cva, type VariantProps } from "class-variance-authority";

/** Large call-to-action style shared by links and buttons across sections. */
export const cta = cva(
  "group/cta inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium tracking-tight transition-[background-color,color,border-color,transform] duration-300 ease-out-expo active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary-strong dark:hover:bg-[#93c5fd] [&_svg]:group-hover/cta:translate-x-0.5",
        outline:
          "border border-border-strong text-heading hover:border-primary hover:text-primary",
        band: "bg-band-accent text-band hover:bg-band-foreground [&_svg]:group-hover/cta:translate-x-0.5",
        "band-outline":
          "border border-band-border text-band-foreground hover:border-band-accent hover:text-band-accent",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type CtaVariant = VariantProps<typeof cta>["variant"];
