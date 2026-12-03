"use client";

import Image from "next/image";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import type { SiteImage } from "@/content/images.generated";

type Props = { image: SiteImage; sizes: string; className?: string };

/**
 * The hero print (the LCP image, always painted, high fetch priority).
 * On top sits its safelight copy: the same file with a static CSS filter, never animated.
 * The CSS intro fades that copy away at the hero's start time, so the develop works with
 * no JavaScript at all. When the WebGL chunk is ready before that moment, the shader
 * takes over (darks first, then colour) and the CSS copy is hidden.
 */
export function DevelopImage({ image, sizes, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    const cp = copy.current;
    if (!el || !cv || !cp) return;
    // WebGL only where it can win the race against the CSS develop without costing the
    // main thread: desktop, fine pointer, enough cores, no Save-Data. Phones keep the CSS develop.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const capable =
      window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
        .matches &&
      (navigator.hardwareConcurrency ?? 4) >= 4 &&
      !nav.connection?.saveData;
    if (!capable) {
      cv.remove();
      return;
    }

    // When the CSS develop starts (ms since navigation start).
    const introVar = getComputedStyle(document.documentElement).getPropertyValue("--intro").trim();
    const startAt = (parseFloat(introVar) || 0.15) * 1000;
    let dead = false;
    let stop: (() => void) | undefined;

    (async () => {
      const colour = el.querySelector<HTMLImageElement>("img[data-colour]");
      if (!colour) return;
      if (!colour.complete) await new Promise((r) => colour.addEventListener("load", r, { once: true }));
      const { createDevelop } = await import("./develop-gl");
      const tex = new window.Image();
      tex.src = colour.currentSrc || colour.src;
      await tex.decode().catch(() => undefined);
      if (dead || !tex.naturalWidth) return;
      // Too late: the CSS develop has already begun, so leave it alone.
      if (performance.now() > startAt - 30) return;
      const api = createDevelop(cv, tex);
      if (!api) return;
      const timer = window.setTimeout(() => {
        if (dead) return api.dispose();
        cp.style.animation = "none";
        cp.style.visibility = "hidden";
        cv.style.opacity = "1";
        stop = api.play(1600, () => {
          api.dispose();
          cv.remove();
        });
      }, Math.max(0, startAt - performance.now()));
      stop = () => {
        window.clearTimeout(timer);
        api.dispose();
      };
    })().catch(() => undefined);

    return () => {
      dead = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={wrap} className={clsx("relative overflow-hidden bg-ink-2", className)}>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={sizes}
        loading="eager"
        fetchPriority="high"
        data-colour=""
        data-hero-lcp=""
        className="h-full w-full object-cover"
      />
      <div ref={copy} aria-hidden data-intro="develop" className="absolute inset-0 motion-reduce:hidden">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          sizes={sizes}
          loading="eager"
          className="safelight h-full w-full object-cover"
        />
      </div>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-0" />
    </div>
  );
}
