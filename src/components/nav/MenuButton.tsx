"use client";

import { m } from "motion/react";
import { forwardRef } from "react";

const spring = { type: "spring", bounce: 0, duration: 0.35 } as const;

/** Two lines that morph into a cross. Component-state UI, so Motion owns it. */
export const MenuButton = forwardRef<HTMLButtonElement, { open: boolean; onClick: () => void; controls: string }>(
  function MenuButton({ open, onClick, controls }, ref) {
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
          <m.span
            className="absolute top-0 left-0 block h-px w-6 bg-bone"
            animate={open ? { y: 5.5, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={spring}
          />
          <m.span
            className="absolute bottom-0 left-0 block h-px w-6 bg-bone"
            animate={open ? { y: -5.5, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={spring}
          />
        </span>
      </button>
    );
  },
);
