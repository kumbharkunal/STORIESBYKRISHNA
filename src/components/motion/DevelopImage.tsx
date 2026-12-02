"use client";

import Image from "next/image";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { onReveal } from "@/lib/intro";
import type { SiteImage } from "@/content/images.generated";

type Props = {
  image: SiteImage;
  sizes: string;
  /** LCP image: eager, high fetch priority, marked for the preloader to decode. */
  priority?: boolean;
  /** Start on the intro reveal (hero) or when scrolled into view. */
  trigger?: "reveal" | "inview";
  duration?: number;
  className?: string;
  imgClassName?: string;
};

/**
 * The colour photograph is always painted (so LCP is never delayed). On top sits
 * its safelight copy: the same file with a static CSS filter, never animated.
 * The OGL shader (lazy chunk) takes over from the copy and develops the print;
 * without WebGL, or under reduced motion, the copy simply crossfades away.
 */
export function DevelopImage({
  image,
  sizes,
  priority = false,
  trigger = "reveal",
  duration = 1.6,
  className,
  imgClassName,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    const cp = copy.current;
    if (!el || !cv || !cp) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      cp.remove();
      cv.remove();
      return;
    }

    let disposed = false;
    let glApi: { setProgress: (p: number) => void; dispose: () => void } | null = null;
    const state = { p: 0 };
    const colour = el.querySelector<HTMLImageElement>("img[data-colour]");

    // Prepare the shader early (lazy chunk) so it's ready when the cloth drops.
    const prepare = (async () => {
      if (!colour) return null;
      if (!colour.complete) await new Promise((r) => colour.addEventListener("load", r, { once: true }));
      const { createDevelop } = await import("./develop-gl");
      if (disposed) return null;
      const tex = new window.Image();
      tex.decoding = "async";
      tex.src = colour.currentSrc || colour.src;
      await tex.decode().catch(() => undefined);
      if (disposed || !tex.naturalWidth) return null;
      return createDevelop(cv, tex);
    })().catch(() => null);

    const run = async () => {
      const api = await Promise.race([prepare, new Promise<null>((r) => setTimeout(() => r(null), 350))]);
      if (disposed) return;
      if (api) {
        glApi = api;
        cv.style.opacity = "1";
        cp.style.opacity = "0";
        gsap.to(state, {
          p: 1,
          duration,
          ease: "outExpo",
          onUpdate: () => api.setProgress(state.p),
          onComplete: () => {
            api.dispose();
            cv.remove();
            cp.remove();
          },
        });
      } else {
        // CSS fallback: crossfade the static safelight copy (opacity only).
        gsap.to(cp, { opacity: 0, duration, ease: "outExpo", onComplete: () => cp.remove() });
        prepare.then((late) => late?.dispose());
      }
    };

    let stop: (() => void) | undefined;
    if (trigger === "reveal") {
      stop = onReveal(run);
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            run();
          }
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      io.observe(el);
      stop = () => io.disconnect();
    }

    return () => {
      disposed = true;
      stop?.();
      glApi?.dispose();
      prepare.then((p) => p?.dispose());
    };
  }, [trigger, duration]);

  return (
    <div ref={wrap} className={clsx("relative overflow-hidden bg-ink-2", className)}>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={sizes}
        placeholder={priority ? "empty" : "blur"}
        blurDataURL={image.blurDataURL}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        data-colour=""
        {...(priority ? { "data-hero-lcp": "" } : {})}
        className={clsx("h-full w-full object-cover", imgClassName)}
      />
      <div ref={copy} aria-hidden className="absolute inset-0 motion-reduce:hidden">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          className={clsx("safelight h-full w-full object-cover", imgClassName)}
        />
      </div>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-0" />
    </div>
  );
}
