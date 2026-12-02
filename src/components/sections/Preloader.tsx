"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { reveal } from "@/lib/intro";
import { WORDMARK } from "@/components/brand/wordmark-paths";

const CAP = 1.4; // seconds, the counter never runs longer than this
const SEEN = "sbk-seen";

/**
 * "The first look": a sindoor silk antarpat with the wordmark drawn in.
 * When fonts and the hero image are ready (capped at 1.4 s) it is lowered,
 * the way the antarpat drops at the end of the mangalashtak, and the hero
 * develops behind it. Rendered on the server so it covers the first paint;
 * the hero underneath is server-rendered too, so LCP is never delayed.
 * Hidden before paint on return visits (html.seen) and under reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = document.documentElement.classList.contains("seen");
    if (!el || reduce || seen) {
      el?.remove();
      reveal();
      return;
    }

    const html = document.documentElement;
    html.style.overflow = "hidden";
    const lines = el.querySelectorAll<SVGPathElement>("[data-line]");
    const progress = { v: 0 };
    let exiting = false;

    const render = () => {
      if (counter.current) counter.current.textContent = String(Math.round(progress.v)).padStart(3, "0");
    };

    const draw = gsap.timeline();
    draw.fromTo(
      lines,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "outQuint", stagger: 0.12 },
    );
    const count = gsap.to(progress, { v: 90, duration: 1, ease: "outQuint", onUpdate: render });

    const exit = () => {
      if (exiting) return;
      exiting = true;
      count.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = "";
          try {
            sessionStorage.setItem(SEEN, "1");
          } catch {}
          el.remove();
        },
      });
      tl.to(progress, { v: 100, duration: 0.25, ease: "none", onUpdate: render })
        .to(el, { yPercent: 100, duration: 0.8, ease: "inOutQuart" })
        // The hero starts developing while the cloth is still on its way down.
        .add(() => reveal(), "-=0.4");
    };

    const hero = document.querySelector<HTMLImageElement>("img[data-hero-lcp]");
    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      hero ? hero.decode().catch(() => undefined) : Promise.resolve(),
    ]);
    const minShow = gsap.delayedCall(0.75, () => undefined); // let the wordmark finish drawing
    const cap = gsap.delayedCall(CAP, exit);
    ready.then(() => {
      if (minShow.isActive()) minShow.eventCallback("onComplete", exit);
      else exit();
    });

    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      exit();
    };
    el.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);

    return () => {
      el.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      cap.kill();
      minShow.kill();
      draw.kill();
      count.kill();
      html.style.overflow = "";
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
      {/* silk sheen + grain */}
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
          <path key={i} d={d} data-line={i} style={{ clipPath: "inset(0 100% 0 0)" }} />
        ))}
      </svg>

      <p className="caption absolute bottom-[calc(9%+3rem)] left-[max(1.25rem,var(--spacing-gutter))] text-bone/80">
        Stories by Krishna Ghodmare · Maharashtra
      </p>
      <span
        ref={counter}
        className="tabular caption absolute right-[max(1.25rem,var(--spacing-gutter))] bottom-[calc(9%+3rem)] text-bone/80"
      >
        000
      </span>
    </div>
  );
}
