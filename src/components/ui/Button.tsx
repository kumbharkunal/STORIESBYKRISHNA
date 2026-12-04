import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline" | "paper";
type Size = "md" | "sm" | "nav";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[0.01em] select-none " +
  "transition-[transform,border-color] duration-200 ease-(--ease-out-quint) active:scale-[0.97]";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 text-[0.95rem]",
  sm: "min-h-11 px-4 text-sm",
  nav: "min-h-[42px] px-4 text-[0.9rem]",
};

// Contrast at rest and filled: bone on sindoor 6.4:1 (and sindoor on bone filled), ink on
// bone 16.8:1, bone on ink 16.8:1. Every variant answers hover the same way: a print rises.
// The solid variant has no border of its own, so forced colours (which repaint backgrounds)
// would leave a bare label: it gets one there.
const variants: Record<Variant, { rest: string; fill: string; label: string }> = {
  solid: { rest: "bg-sindoor text-bone forced-colors:border", fill: "bg-bone", label: "group-hover:text-sindoor" },
  outline: { rest: "border border-bone/35 text-bone hover:border-bone", fill: "bg-bone", label: "group-hover:text-ink" },
  paper: { rest: "border border-ink/25 text-ink hover:border-ink", fill: "bg-ink", label: "group-hover:text-bone" },
};

/**
 * The "develop" fill: a print layer rises from the bottom on hover, like a sheet coming up
 * in the developer tray, and the label inverts with it. Transform only; under reduced motion
 * the fill appears without travelling.
 */
function Fill({ variant }: { variant: Variant }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-y-0",
        "motion-reduce:translate-y-0 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:group-hover:opacity-100",
        variants[variant].fill,
      )}
    />
  );
}

function Label({ variant, children }: { variant: Variant; children: ReactNode }) {
  return (
    <span className={clsx("relative inline-flex items-center gap-2 transition-colors duration-300 ease-(--ease-out-quint)", variants[variant].label)}>
      {children}
    </span>
  );
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "solid",
  size = "md",
  children,
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={clsx(base, sizes[size], variants[variant].rest, className)} {...rest}>
      <Fill variant={variant} />
      <Label variant={variant}>{children}</Label>
    </a>
  );
}

export function Button({
  variant = "solid",
  size = "md",
  children,
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={clsx(base, sizes[size], variants[variant].rest, className)} {...rest}>
      <Fill variant={variant} />
      <Label variant={variant}>{children}</Label>
    </button>
  );
}
