"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";
import { whenMotion } from "@/lib/motion";
import { setLenis } from "@/lib/scroll";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Lenis, loaded lazily with GSAP and driven by the GSAP ticker (one clock).
 * Native scrolling works until it arrives, and stays under reduced motion.
 * Native touch scrolling is kept (syncTouch: false).
 */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let dead = false;
    let cleanup: (() => void) | undefined;
    whenMotion()
      .then((m) => Promise.all([import("lenis"), m]))
      .then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (dead) return;
        const lenis = new Lenis({ autoRaf: false, anchors: { offset: -16 }, syncTouch: false, lerp: 0.1 });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        lenis.on("scroll", ScrollTrigger.update);
        setLenis(lenis);
        ScrollTrigger.refresh();
        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          setLenis(null);
        };
      });
    return () => {
      dead = true;
      cleanup?.();
    };
  }, [reduce]);

  return null;
}
