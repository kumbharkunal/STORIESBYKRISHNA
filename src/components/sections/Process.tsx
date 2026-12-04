"use client";

import Image from "next/image";
import clsx from "clsx";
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
 *
 * Darkroom to daylight: the cards go from the safelight (the first message) through the
 * amber of the developer to the finished print on paper (delivery), the same arc as the
 * hero's develop. Bone text reads at 10:1 or more on every dark tone; the paper card
 * takes ink text and a sindoor numeral (haldi fails on bone).
 */
const TONES = [
  "border-sindoor/30 bg-darkroom bg-[radial-gradient(130%_100%_at_0%_0%,color-mix(in_oklab,var(--color-sindoor)_38%,transparent),transparent_70%)]",
  "border-sindoor/20 bg-safelight bg-[radial-gradient(130%_100%_at_0%_0%,color-mix(in_oklab,var(--color-sindoor)_20%,transparent),transparent_70%)]",
  "border-haldi/25 bg-developer bg-[radial-gradient(130%_100%_at_0%_0%,color-mix(in_oklab,var(--color-haldi)_20%,transparent),transparent_70%)]",
  "paper border-ink/10",
];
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
        // Dim with an overlay so the card stays opaque and never shows the one beneath. At
        // 0.35 the covered card's body text still reads at 5.2:1 (0.6 took it to 2.6:1).
        gsap.to(panel.querySelector("[data-dim]"), { opacity: 0.35, ease: "none", scrollTrigger: { ...st } });
      });
    });
  });

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative px-gutter py-section">
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="process-title" chapter={chapterOf("process")} />
        <ol className="mt-10 lg:mt-14">
          {copy.process.steps.map((step, i, all) => {
            const tone = Math.round((i / Math.max(1, all.length - 1)) * (TONES.length - 1));
            const paper = tone === TONES.length - 1;
            return (
            <li
              key={step.title}
              data-panel
              className="sticky pb-4 lg:pb-6"
              style={{ top: `calc(max(5.5rem, 10svh) + ${i} * 1.1rem)` }}
            >
              <div
                data-card
                className={clsx(
                  "relative grid origin-top gap-x-10 gap-y-4 overflow-hidden border px-[clamp(1.25rem,4vw,4rem)] py-[clamp(1.5rem,3.2vw,3.25rem)] lg:grid-cols-[minmax(0,6rem)_minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline",
                  TONES[tone],
                )}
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
                <span
                  lang="mr"
                  aria-hidden
                  className={clsx("relative text-[clamp(2.75rem,6vw,5rem)] leading-none", paper ? "text-sindoor" : "text-haldi")}
                >
                  {deva(i + 1)}
                </span>
                {/* Under the chapter heading's size (h2), so the step titles never outrank it. */}
                <h3 className="display relative text-[clamp(1.875rem,3.4vw,3.25rem)] leading-[1] font-[240]">{step.title}</h3>
                {/* Every description starts on the same column line (right-aligned blocks of
                    different lengths started at different x). */}
                <p className={clsx("relative max-w-[40ch] text-lead", paper ? "text-ink/75" : "text-bone/85")}>
                  {step.body}
                </p>
                <div data-dim aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
              </div>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
