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
      let px = -1;
      let py = -1;

      // What the pointer is over decides the label: on a move, and again after the page
      // scrolls under a still pointer (otherwise a label could stay behind over other content).
      const update = (t: Element | null) => {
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
      const move = (e: PointerEvent) => {
        px = e.clientX;
        py = e.clientY;
        x(px);
        y(py);
        gsap.to(el, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
        update(e.target as Element | null);
      };
      // Re-read once the page settles, not every scrolled frame: a hit test per frame forced a
      // style pass in the middle of the stories scrub.
      let settle = 0;
      const scrolled = () => {
        if (px < 0) return;
        window.clearTimeout(settle);
        settle = window.setTimeout(() => update(document.elementFromPoint(px, py)), 120);
      };
      const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("scroll", scrolled, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.clearTimeout(settle);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("scroll", scrolled);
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
      {/* One label style everywhere: a solid safelight disc, the darkroom's red. A see-through
          ring read grey over light photos and as a bare outline over the dark rows. */}
      <span data-ring className="absolute inset-0 rounded-full bg-sindoor/90 shadow-[0_6px_24px_-8px_rgb(0_0_0/0.6)]" />
      <span data-label className="caption absolute inset-0 grid place-items-center text-[0.65rem] text-bone" />
    </div>
  );
}
