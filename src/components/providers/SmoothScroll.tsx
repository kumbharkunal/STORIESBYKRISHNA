"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Lenis in root mode, driven by the GSAP ticker (one clock).
 * Mounted as a sibling of the page so switching it off under reduced motion
 * never remounts the page; useLenis() finds the instance through the root store.
 * Native touch scrolling is kept (syncTouch: false).
 */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();
  const lenis = useLenis();

  // The instance appears after ReactLenis mounts; wire it to the GSAP ticker then.
  useEffect(() => {
    if (reduce || !lenis) return;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);
    ScrollTrigger.refresh();
    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, [reduce, lenis]);

  if (reduce) return null;
  return (
    <ReactLenis
      root
      options={{ autoRaf: false, anchors: { offset: -16 }, syncTouch: false, lerp: 0.1, wheelMultiplier: 1 }}
    />
  );
}
