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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={20} height={20} className="size-5" loading="lazy" decoding="async" />
    </a>
  );
}
