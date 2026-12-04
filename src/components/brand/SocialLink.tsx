import clsx from "clsx";
import type { Social } from "@/content/site";

/**
 * Original brand logo (thesvg.org, unmodified) inside a 44 px round glass button.
 * Rendered as <img>: Instagram's SVG uses short gradient ids that would collide if inlined twice.
 */
export function SocialLink({
  social,
  onLight = false,
  className,
}: {
  social: Social;
  onLight?: boolean;
  className?: string;
}) {
  const icon = onLight && social.iconOnLight ? social.iconOnLight : social.icon;
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} (opens in a new tab)`}
      className={clsx(
        "grid size-11 place-items-center rounded-full transition-transform duration-200 ease-(--ease-out-quint) active:scale-[0.97]",
        onLight ? "border border-ink/15 bg-ink/5" : "glass",
        className,
      )}
    >
      {/* A light contrast theme paints the canvas light, where a logo drawn for dark
          backgrounds (Threads) disappears: there the brand's own light variant is used. */}
      <picture>
        {!onLight && social.iconOnLight ? (
          <source media="(forced-colors: active) and (prefers-color-scheme: light)" srcSet={social.iconOnLight} />
        ) : null}
        <img src={icon} alt="" width={20} height={20} className="size-5" loading="lazy" decoding="async" />
      </picture>
    </a>
  );
}
