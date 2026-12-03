"use client";

import { useRef, type ReactNode } from "react";
import { useMotion } from "@/lib/motion";

/**
 * Magnetic pull for the booking CTAs only (desktop, fine pointer, at most 8 px).
 * The transform lives on this wrapper, never on the button inside.
 */
export function Magnetic({ children, strength = 0.3, max = 8 }: { children: ReactNode; strength?: number; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, ({ gsap, MQ }) => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.desktop} and ${MQ.fine}`, () => {
      const el = ref.current!;
      const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x(gsap.utils.clamp(-max, max, (e.clientX - (r.left + r.width / 2)) * strength));
        y(gsap.utils.clamp(-max, max, (e.clientY - (r.top + r.height / 2)) * strength));
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
  });

  return (
    <span ref={ref} className="inline-flex">
      {children}
    </span>
  );
}
