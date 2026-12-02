import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline" | "paper";

const base =
  "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[0.95rem] font-medium tracking-[0.01em] select-none " +
  "transition-[transform,background-color,color,border-color] duration-200 ease-(--ease-out-quint) active:scale-[0.97]";

const variants: Record<Variant, string> = {
  // bone on sindoor: 6.4:1
  solid: "bg-sindoor text-bone",
  outline: "border border-bone/35 text-bone hover:border-bone/70",
  paper: "border border-ink/25 text-ink hover:border-ink/60",
};

/**
 * The "develop" fill: a darker print layer rises from the bottom on hover,
 * like a sheet coming up in the developer tray. Transform only.
 */
function Fill({ variant }: { variant: Variant }) {
  if (variant !== "solid") return null;
  return (
    <span
      aria-hidden
      className="absolute inset-0 translate-y-[101%] bg-[#7d1714] transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-y-0 motion-reduce:hidden"
    />
  );
}

type Common = { variant?: Variant; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "solid",
  children,
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={clsx(base, variants[variant], className)} {...rest}>
      <Fill variant={variant} />
      <span className="relative">{children}</span>
    </a>
  );
}

export function Button({
  variant = "solid",
  children,
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={clsx(base, variants[variant], className)} {...rest}>
      <Fill variant={variant} />
      <span className="relative">{children}</span>
    </button>
  );
}
