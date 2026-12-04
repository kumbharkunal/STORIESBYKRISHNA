"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";
import { prepareJump } from "./motion";

// A tiny store for the lazily created Lenis instance (null until it loads,
// and always null under reduced motion, where native scrolling is used).
let current: Lenis | null = null;
const subscribers = new Set<() => void>();

export function setLenis(lenis: Lenis | null) {
  current = lenis;
  subscribers.forEach((fn) => fn());
}

export function getLenis() {
  return current;
}

function subscribe(fn: () => void) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export function useLenis() {
  return useSyncExternalStore(subscribe, getLenis, () => null);
}

/**
 * Smooth with Lenis when it's running, native otherwise. The sections above an element
 * target are lifted first (prepareJump), and a Lenis landing that still drifted (a row or
 * image settling on the way) is corrected once.
 */
export function scrollToTarget(target: HTMLElement | number, opts: { offset?: number; duration?: number } = {}) {
  const offset = opts.offset ?? 0;
  if (typeof target !== "number") prepareJump(target);
  const lenis = getLenis();
  if (lenis) {
    const settle = () => {
      if (typeof target !== "number" && Math.abs(target.getBoundingClientRect().top + offset) > 2)
        lenis.scrollTo(target, { offset, duration: 0.6 });
    };
    lenis.scrollTo(target, { offset, duration: opts.duration, onComplete: settle });
    return;
  }
  const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top });
}

export function stopScroll() {
  getLenis()?.stop();
}

export function startScroll() {
  getLenis()?.start();
}
