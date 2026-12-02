import type { SVGProps } from "react";
import { WORDMARK } from "./wordmark-paths";

type Props = SVGProps<SVGSVGElement> & { title?: string; decorative?: boolean };

/** STORIESBY / KRISHNA as SVG paths (Tinos), matching the studio's logo tile. */
export function Wordmark({ title = "Stories By Krishna", decorative = false, className, ...rest }: Props) {
  return (
    <svg
      viewBox={WORDMARK.viewBox}
      className={className}
      fill="currentColor"
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": title })}
      {...rest}
    >
      {WORDMARK.lines.map((d, i) => (
        <path key={i} d={d} data-line={i} />
      ))}
    </svg>
  );
}
