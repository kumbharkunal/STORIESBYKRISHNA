"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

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

/** Smooth with Lenis when it's running, native otherwise. */
export function scrollToTarget(target: HTMLElement | number, opts: { offset?: number; duration?: number } = {}) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: opts.offset ?? 0, duration: opts.duration });
    return;
  }
  const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0);
  window.scrollTo({ top });
}

export function stopScroll() {
  getLenis()?.stop();
}

export function startScroll() {
  getLenis()?.start();
}
