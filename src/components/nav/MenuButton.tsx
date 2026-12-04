"use client";

import clsx from "clsx";
import { forwardRef } from "react";

/** Two lines that morph into a cross (CSS transforms, 0.35 s). */
export const MenuButton = forwardRef<HTMLButtonElement, { open: boolean; onClick: () => void; controls: string }>(
  function MenuButton({ open, onClick, controls }, ref) {
    // In forced colours a background is repainted as the canvas, so the lines take the
    // system's button-text colour instead.
    const line =
      "absolute left-0 block h-px w-6 bg-bone transition-transform duration-[350ms] ease-(--ease-out-quint) forced-colors:bg-[ButtonText] forced-colors:forced-color-adjust-none";
    return (
      <button
        ref={ref}
        type="button"
        onClick={onClick}
        aria-expanded={open}
        aria-controls={controls}
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative grid size-11 place-items-center rounded-full active:scale-[0.97]"
      >
        <span className="relative block h-3 w-6" aria-hidden>
          <span className={clsx(line, "top-0", open && "translate-y-[5.5px] rotate-45")} />
          <span className={clsx(line, "bottom-0", open && "-translate-y-[5.5px] -rotate-45")} />
        </span>
      </button>
    );
  },
);
