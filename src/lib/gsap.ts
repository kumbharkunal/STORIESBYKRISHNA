"use client";

// One place to register GSAP plugins and the easing tokens from DESIGN.md.
// Flip is imported lazily by the lightbox chunk, not here.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

// Easing tokens (same curves as the CSS --ease-* variables).
CustomEase.create("outExpo", "0.16,1,0.3,1");
CustomEase.create("outQuint", "0.22,1,0.36,1");
CustomEase.create("inOutQuart", "0.76,0,0.24,1");
CustomEase.create("drawer", "0.32,0.72,0,1");

gsap.defaults({ ease: "outExpo", duration: 0.9 });
ScrollTrigger.config({ ignoreMobileResize: true });

if (typeof window !== "undefined") {
  // Layout settles after webfonts and images; re-measure pins and triggers then.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  if (document.readyState === "complete") ScrollTrigger.refresh();
  else window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

/** gsap.matchMedia contexts. Pointer effects also check `fine` (capability, not width). */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  touch: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  fine: "(hover: hover) and (pointer: fine)",
} as const;

export const DUR = { micro: 0.25, ui: 0.5, reveal: 1, hero: 1.6 } as const;
export const STAGGER = { chars: 0.03, items: 0.06, cards: 0.12 } as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
