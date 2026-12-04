"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";
import { prepareJump, whenMotion } from "@/lib/motion";
import { setLenis } from "@/lib/scroll";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Lenis, loaded lazily with GSAP and driven by the GSAP ticker (one clock).
 * Native scrolling works until it arrives, and stays under reduced motion.
 * Native touch scrolling is kept (syncTouch: false).
 */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();

  // An in-page link's target only has its final position once the sections above it are
  // lifted, so lift them before the jump is planned (by Lenis's anchors or natively).
  // Capture on window runs ahead of Lenis's own click handler.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (!(a instanceof HTMLAnchorElement) || a.pathname !== location.pathname || a.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!el) return;
      prepareJump(el);
      // Lenis takes the click over to scroll smoothly, so the browser no longer moves focus
      // to the target as a native fragment jump does: the skip link and the chapter links
      // left keyboard focus in the header. Move it here; the scroll stays Lenis's.
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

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
