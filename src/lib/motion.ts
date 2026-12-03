"use client";

import { useEffect, type RefObject } from "react";
import type * as GsapModule from "./gsap";

/**
 * GSAP (with ScrollTrigger, SplitText, CustomEase) is not part of first-load JS, and
 * nothing in the first frame waits for it: the intro is CSS. It loads at the first sign
 * of a person (pointer, touch, wheel, key), or once the page has been idle a while.
 * When it lands, html gets .motion-ready, which also lifts the content-visibility
 * deferral on the sections below the fold, so ScrollTrigger measures the real layout.
 */
export type Motion = typeof GsapModule;

let promise: Promise<Motion> | null = null;
let resolveReady: (m: Motion) => void = () => {};
const ready: Promise<Motion> | null =
  typeof window === "undefined" ? null : new Promise<Motion>((resolve) => (resolveReady = resolve));

/** Load GSAP now, for something the person has just asked for (like opening the menu). */
export function loadMotion(): Promise<Motion> {
  promise ??= import("./gsap").then((m) => {
    document.documentElement.classList.add("motion-ready");
    resolveReady(m);
    return m;
  });
  return promise;
}

let scheduled = false;

export function scheduleMotion() {
  if (scheduled || typeof window === "undefined") return;
  scheduled = true;
  const events = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
  const go = () => {
    events.forEach((e) => window.removeEventListener(e, go));
    void loadMotion();
  };
  events.forEach((e) => window.addEventListener(e, go, { passive: true }));
  const later = () => {
    window.setTimeout(() => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 2000 });
      else go();
    }, 6000);
  };
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
}

/** Resolves once GSAP has loaded, without loading it any earlier than scheduleMotion would. */
export function whenMotion(): Promise<Motion> {
  scheduleMotion();
  return ready!;
}

/**
 * Run a component's GSAP setup once GSAP is available, inside a gsap.context
 * scoped to the component, reverted on unmount. The setup may return a cleanup.
 */
export function useMotion(scope: RefObject<HTMLElement | null>, setup: (m: Motion) => void | (() => void)) {
  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    whenMotion().then((m) => {
      if (dead || !scope.current) return;
      ctx = m.gsap.context(() => setup(m), scope.current);
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
    // Setup runs once per mount by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
