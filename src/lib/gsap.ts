"use client";

// Loaded lazily through src/lib/motion.ts, after GSAP core (a separate chunk, evaluated in its
// own task). Registers ScrollTrigger and the easing tokens once. No SplitText (the manifesto
// words are split on the server) and no CustomEase (src/lib/ease.ts solves the CSS curves).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cubicBezier } from "./ease";

gsap.registerPlugin(ScrollTrigger);

// Easing tokens: the same curves as the CSS --ease-* variables.
gsap.registerEase("outExpo", cubicBezier(0.16, 1, 0.3, 1));
gsap.registerEase("outQuint", cubicBezier(0.22, 1, 0.36, 1));
gsap.registerEase("inOutQuart", cubicBezier(0.76, 0, 0.24, 1));
gsap.registerEase("drawer", cubicBezier(0.32, 0.72, 0, 1));

gsap.defaults({ ease: "outExpo", duration: 0.9 });
ScrollTrigger.config({ ignoreMobileResize: true });

if (typeof window !== "undefined") {
  // Visible to devtools and motion analyzers, the way GSAP's own script build is.
  Object.assign(window, { gsap, ScrollTrigger });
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

export { gsap, ScrollTrigger };
