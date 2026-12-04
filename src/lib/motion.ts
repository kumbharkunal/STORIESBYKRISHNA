"use client";

import { useEffect, type RefObject } from "react";
import type * as GsapModule from "./gsap";

/**
 * GSAP (with ScrollTrigger) is not part of first-load JS, and nothing in the first frame
 * waits for it: the intro is CSS. It loads at the first sign of a person (pointer, touch,
 * wheel, key, scroll), or once the page has been idle a while.
 *
 * The setup work is spread out so that a swipe never stalls on a mid-range phone, one job
 * per frame:
 *  1. GSAP core and ScrollTrigger are evaluated in separate frames, then html gets
 *     .motion-ready (CSS keyed to it, like the stories runway, applies in that frame);
 *  2. what lives outside the page's sections (smooth scroll, cursor) sets up next;
 *  3. each section waits until it is within most of a screen of the viewport. Then it
 *     leaves its content-visibility deferral and its components set up, after every
 *     earlier section, so ScrollTrigger always measures a settled layout above it.
 * A section the person never scrolls near costs nothing.
 */
export type Motion = typeof GsapModule;

/** The sections globals.css defers with content-visibility until they are lifted here. */
export const DEFERRED = "#story, #stories, #services, #films, #about, #process, #gallery, #instagram, #contact, body > footer";
/** Every section, in page order: the hero, then the deferred ones. */
const SECTIONS = `#top, ${DEFERRED}`;

// One job per frame: wait until the browser has produced a frame, then run the next job in
// a fresh task. (Chrome runs scheduler.yield() continuations ahead of rendering, so jobs
// chained that way still shared one 180 ms frame on a throttled phone.) Hidden tabs make
// no frames, so there a plain task stands in.
const jobs: Array<() => void> = [];
let pumping = false;
const nextFrame = (): Promise<void> =>
  new Promise((resolve) => {
    if (document.hidden) setTimeout(resolve, 0);
    else requestAnimationFrame(() => setTimeout(resolve, 0));
  });
async function pump() {
  if (pumping) return;
  pumping = true;
  while (jobs.length) {
    await nextFrame();
    const job = jobs.shift()!;
    try {
      job();
    } catch (e) {
      console.error(e);
    }
  }
  pumping = false;
}
function enqueue(job: () => void) {
  jobs.push(job);
  void pump();
}

let promise: Promise<Motion> | null = null;
let resolveReady: (m: Motion) => void = () => {};
const ready: Promise<Motion> | null =
  typeof window === "undefined" ? null : new Promise<Motion>((resolve) => (resolveReady = resolve));

/** Load GSAP now, for something the person has just asked for (like opening the menu). */
export function loadMotion(): Promise<Motion> {
  // GSAP core and ScrollTrigger are evaluated in two separate frames.
  promise ??= import("gsap")
    .then(nextFrame)
    .then(() => import("./gsap"))
    .then((m) => {
      enqueue(() => {
        document.documentElement.classList.add("motion-ready");
        resolveReady(m);
        watchSections();
      });
      return m;
    });
  return promise;
}

// Sections whose lift and setups are queued, and setups still waiting for their section.
const started = new Set<Element>();
const waiting = new Map<Element, Array<() => void>>();
let near: IntersectionObserver | undefined;

/** Queue this section's lift and setups, after those of every earlier section. */
function start(section: Element) {
  const all = [...document.querySelectorAll(SECTIONS)];
  for (const s of all.slice(0, all.indexOf(section) + 1)) {
    if (started.has(s)) continue;
    started.add(s);
    near?.unobserve(s);
    if (s instanceof HTMLElement && s.matches(DEFERRED))
      enqueue(() => {
        s.dataset.live = "";
        void s.offsetHeight; // pay this section's style and layout now, in this job
      });
    waiting.get(s)?.forEach(enqueue);
    waiting.delete(s);
  }
}

function watchSections() {
  // Near: within three quarters of a screen below the viewport (a quarter above, after a
  // jump). Chrome itself starts rendering a deferred section at one and a half screens.
  near = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && start(e.target)), {
    rootMargin: "25% 0px 75% 0px",
  });
  document.querySelectorAll(SECTIONS).forEach((s) => near!.observe(s));
}

/**
 * Before a jump to `target` (menu, nav link, anchor): lift every deferred section above it,
 * and its own, right now, so its position is final when the scroll is planned, and queue
 * their setups. The sections it passes over also render the rows that otherwise wait until
 * they come near (data-passed, see globals.css). One longer task at the moment someone asks
 * to jump, instead of a landing that misses by whatever the placeholders were off.
 */
export function prepareJump(target: Element) {
  const section = target.closest(SECTIONS);
  if (!section) return;
  const all = [...document.querySelectorAll<HTMLElement>(SECTIONS)];
  for (const s of all.slice(0, all.indexOf(section as HTMLElement) + 1)) {
    if (s.matches(DEFERRED) && s.dataset.live === undefined) s.dataset.live = "";
    if (s !== section) s.dataset.passed = "";
  }
  start(section);
}

/** Run `job` once the section holding `el` is near (at once if it is in no section). */
function whenNear(el: Element, job: () => void) {
  const section = el.closest(SECTIONS);
  if (!section || started.has(section)) enqueue(job);
  else waiting.set(section, [...(waiting.get(section) ?? []), job]);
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

/**
 * Resolves once GSAP has loaded and the page is ready for it, without loading it any earlier
 * than scheduleMotion would. Each caller resumes in its own frame, in the order it asked.
 */
export function whenMotion(): Promise<Motion> {
  scheduleMotion();
  return ready!.then((m) => new Promise<Motion>((resolve) => enqueue(() => resolve(m))));
}

/**
 * Run a component's GSAP setup once GSAP is available and its section is near, inside a
 * gsap.context scoped to the component, reverted on unmount. The setup may return a cleanup.
 */
export function useMotion(scope: RefObject<HTMLElement | null>, setup: (m: Motion) => void | (() => void)) {
  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    scheduleMotion();
    ready!.then((m) => {
      if (dead || !scope.current) return;
      whenNear(scope.current, () => {
        if (dead || !scope.current) return;
        ctx = m.gsap.context(() => setup(m), scope.current);
      });
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
    // Setup runs once per mount by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
