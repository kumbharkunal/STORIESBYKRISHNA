"use client";

import Image from "next/image";
import { useRef } from "react";
import { useMotion } from "@/lib/motion";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { copy } from "@/content/site";

/**
 * How it works: four panels stack with CSS sticky (cheap, no extra pins);
 * GSAP only scrubs the covered panel down to 0.94 and dims it.
 */
export function Process({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const flatlay = images["ai-ritual-flatlay"];

  useMotion(root, ({ gsap }) => {
    {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(root.current!.querySelectorAll("[data-panel]"));
        panels.forEach((panel, i) => {
          const next = panels[i + 1];
          if (!next) return;
          const st = { trigger: next, start: "top bottom", end: "top 15%", scrub: true };
          gsap.to(panel.querySelector("[data-card]"), { scale: 0.94, ease: "none", scrollTrigger: st });
          // Dim with an overlay so the card stays opaque and never shows the one beneath.
          gsap.to(panel.querySelector("[data-dim]"), { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
        });
      });
    }
  });

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative px-gutter py-section">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="process-title" className="display text-h2 font-[300]">
          {copy.process.title}
        </h2>
        <ol className="mt-12 lg:mt-16">
          {copy.process.steps.map((step, i) => (
            <li key={step.title} data-panel className="sticky top-[max(5.5rem,10svh)] pb-6 lg:pb-10">
              <div
                data-card
                className="relative flex min-h-[58svh] origin-top flex-col justify-between overflow-hidden border border-line bg-ink-2 p-[clamp(1.5rem,4vw,4rem)] lg:min-h-[64svh]"
              >
                {i === 1 && flatlay ? (
                  <Image
                    src={flatlay.src}
                    alt=""
                    fill
                    sizes="100vw"
                    aria-hidden
                    className="pointer-events-none object-cover opacity-[0.16]"
                  />
                ) : null}
                <span className="display relative text-[clamp(3.5rem,9vw,8rem)] leading-none font-[120] text-haldi tabular">
                  {i + 1}
                </span>
                <div className="relative grid gap-4 lg:grid-cols-2 lg:items-end">
                  <h3 className="display text-h1 font-[240]">{step.title}</h3>
                  <p className="max-w-[40ch] text-lead text-bone/85 lg:justify-self-end">{step.body}</p>
                </div>
                <div data-dim aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
