"use client";

import Image from "next/image";
import { useRef } from "react";
import { useMotion } from "@/lib/motion";
import { deva } from "@/lib/numerals";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { chapterOf, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

/**
 * ६ How it works: four cards sized to their words, stacked like prints with CSS sticky
 * (cheap, no extra pins). Each card sticks a little lower than the last, so the steps
 * already read stay visible as a pile of edges. GSAP only scrubs the covered card
 * down to 0.94 and dims it.
 */
export function Process({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const flatlay = images["ai-ritual-flatlay"];

  useMotion(root, ({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(root.current!.querySelectorAll("[data-panel]"));
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        if (!next) return;
        const st = { trigger: next, start: "top bottom", end: "top 25%", scrub: true };
        gsap.to(panel.querySelector("[data-card]"), { scale: 0.94, ease: "none", scrollTrigger: st });
        // Dim with an overlay so the card stays opaque and never shows the one beneath.
        gsap.to(panel.querySelector("[data-dim]"), { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
      });
    });
  });

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative px-gutter py-section">
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="process-title" chapter={chapterOf("process")} />
        <ol className="mt-10 lg:mt-14">
          {copy.process.steps.map((step, i) => (
            <li
              key={step.title}
              data-panel
              className="sticky pb-4 lg:pb-6"
              style={{ top: `calc(max(5.5rem, 10svh) + ${i} * 1.1rem)` }}
            >
              <div
                data-card
                className="relative grid origin-top gap-x-10 gap-y-4 overflow-hidden border border-line bg-ink-2 px-[clamp(1.25rem,4vw,4rem)] py-[clamp(1.5rem,3.2vw,3.25rem)] lg:grid-cols-[minmax(0,6rem)_minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline"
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
                <span lang="mr" aria-hidden className="relative text-[clamp(2.75rem,6vw,5rem)] leading-none text-haldi">
                  {deva(i + 1)}
                </span>
                <h3 className="display relative text-h1 font-[240]">{step.title}</h3>
                <p className="relative max-w-[40ch] text-lead text-bone/85 lg:justify-self-end">{step.body}</p>
                <div data-dim aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
