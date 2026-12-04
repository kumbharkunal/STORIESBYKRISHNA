"use client";

import { useRef } from "react";
import { useMotion } from "@/lib/motion";

const CONTROLS = "a, button, input, select, textarea, label, summary, [role='button']";

/**
 * Desktop, fine pointer only. A small dot follows the pointer and grows into a ring
 * labelled from [data-cursor] over media; over other controls it steps aside.
 * Transform and opacity only. The native cursor always stays visible.
 */
export default function CursorFollower() {
  const root = useRef<HTMLDivElement>(null);

  useMotion(root, ({ gsap, MQ }) => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.desktop} and ${MQ.fine}`, () => {
      const el = root.current!;
      const fill = el.querySelector("[data-fill]");
      const ring = el.querySelector("[data-ring]");
      const label = el.querySelector<HTMLElement>("[data-label]")!;
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      gsap.set(fill, { scale: 0.105 });
      gsap.set(ring, { scale: 0.6, autoAlpha: 0 });
      gsap.set(label, { autoAlpha: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      let current: string | null | undefined;

      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        gsap.to(el, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
        const t = e.target as Element | null;
        const labelled = t?.closest?.("[data-cursor]") as HTMLElement | null;
        // A label from [data-cursor] grows the ring; over any other control the dot steps
        // aside (""), so it never sits on a button's text: the control's own hover answers.
        const next = labelled ? (labelled.dataset.cursor ?? "") : t?.closest?.(CONTROLS) ? "" : null;
        if (next === current) return;
        current = next;
        if (next) label.textContent = next;
        gsap.to(fill, { scale: next === null ? 0.105 : 0, duration: 0.3, ease: "outQuint" });
        gsap.to(ring, { scale: next ? 1 : 0.6, autoAlpha: next ? 1 : 0, duration: 0.4, ease: "outQuint" });
        gsap.to(label, { autoAlpha: next ? 1 : 0, duration: 0.25 });
      };
      const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
  });

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none invisible fixed top-0 left-0 z-(--z-cursor) hidden size-[76px] [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <span data-fill className="absolute inset-0 rounded-full bg-bone/90" />
      <span data-ring className="absolute inset-0 rounded-full border border-bone/70 bg-ink/40" />
      <span data-label className="caption absolute inset-0 grid place-items-center text-[0.65rem] text-bone" />
    </div>
  );
}
