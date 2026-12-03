"use client";

import { useEffect, useRef } from "react";
import { WORDMARK } from "@/components/brand/wordmark-paths";

const SEEN = "sbk-seen";

/**
 * "The first look": a sindoor silk antarpat with the wordmark drawn in, lowered
 * after ~1.15 s like the antarpat at the end of the mangalashtak, while the hero
 * develops behind it. The whole timeline is CSS (see globals.css), so it plays
 * from the first paint without waiting for JavaScript; the hero underneath is
 * server-rendered, so LCP is never delayed. JS only handles skip and cleanup.
 * Hidden before paint on return visits (html.seen) and under reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    if (!el || getComputedStyle(el).display === "none") {
      el?.remove();
      return;
    }
    const html = document.documentElement;
    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      html.classList.add("skip");
    };
    const done = (e: AnimationEvent) => {
      if (e.target === el) el.remove();
    };
    el.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    el.addEventListener("animationend", done);
    // If hydration came after the cloth already dropped, tidy up now.
    const anims = el.getAnimations?.() ?? [];
    if (anims.length && anims.every((a) => a.playState === "finished")) el.remove();
    return () => {
      el.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      el.removeEventListener("animationend", done);
    };
  }, []);

  return (
    <div
      ref={root}
      data-preloader
      aria-hidden
      className="fixed inset-0 z-(--z-preloader) flex cursor-pointer flex-col items-center justify-center overflow-hidden text-bone [.seen_&]:hidden motion-reduce:hidden"
      style={{
        background:
          "linear-gradient(112deg, #7d1714 0%, #9c1f1b 32%, #b0291f 48%, #a3201c 58%, #86191a 78%, #6e1412 100%)",
      }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-90" />
      {/* zari border: two haldi hairlines with a dotted band between, like a saree edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[9%] h-7 border-y border-haldi/70">
        <div
          className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 opacity-70"
          style={{ backgroundImage: "radial-gradient(circle, var(--color-haldi) 1.2px, transparent 1.6px)", backgroundSize: "10px 8px" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[9%] h-px bg-haldi/50" />

      <svg viewBox={WORDMARK.viewBox} className="relative w-[min(62vw,420px)]" fill="currentColor">
        {WORDMARK.lines.map((d, i) => (
          <path key={i} d={d} data-line={i} style={{ ["--i" as string]: i }} />
        ))}
      </svg>

      <p className="caption absolute bottom-[calc(9%+3rem)] left-[max(1.25rem,var(--spacing-gutter))] text-bone/80">
        Stories by Krishna Ghodmare · Maharashtra
      </p>
      <span
        data-counter
        className="tabular caption absolute right-[max(1.25rem,var(--spacing-gutter))] bottom-[calc(9%+3rem)] text-bone/80"
      />
    </div>
  );
}
