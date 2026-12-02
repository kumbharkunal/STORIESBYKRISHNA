"use client";

// A tiny one-shot signal: the preloader (or its absence) tells the hero when to start.
let revealed = false;
const listeners = new Set<() => void>();

export function reveal() {
  if (revealed) return;
  revealed = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

export function onReveal(fn: () => void) {
  if (revealed) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
