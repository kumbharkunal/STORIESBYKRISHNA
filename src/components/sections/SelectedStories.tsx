"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useMotion } from "@/lib/motion";
import { deva } from "@/lib/numerals";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { stories } from "@/content/stories";
import { chapterOf, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

export function SelectedStories({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);

  useMotion(root, ({ gsap, MQ, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add({ desktop: MQ.desktop, touch: MQ.touch }, (ctx) => {
      const { desktop } = ctx.conditions as Record<string, boolean>;
      const section = root.current!;
      const track = section.querySelector<HTMLElement>("[data-track]")!;
      const bar = section.querySelector<HTMLElement>("[data-bar]")!;
      const count = section.querySelector<HTMLElement>("[data-count]")!;
      const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-card]"));
      const inners = cards.map((c) => c.querySelector<HTMLElement>("[data-inner]")!);
      const negs = cards.map((c) => c.querySelector<HTMLElement>("[data-safelight]")!);
      const setInner = inners.map((el) => gsap.quickSetter(el, "xPercent"));
      const setNeg = negs.map((el) => gsap.quickSetter(el, "opacity"));
      const runway = section.parentElement!;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      // CSS sticky holds the section while its runway scrolls past (no pin: no pin-spacer,
      // no reparenting, no fixed positioning, no full refresh queued). The runway's tail is
      // sized in CSS from the same card and gap values, so the scroll it adds is the travel.
      const travel = () => runway.offsetHeight - section.offsetHeight;

      // One trigger drives the whole section. Each card's place on the untransformed track
      // is read once per refresh; every frame after that is arithmetic plus two setters per
      // card (no per-card ScrollTriggers, no layout reads while scrolling).
      let lefts: number[] = [];
      let widths: number[] = [];
      const measure = () => {
        lefts = cards.map((c) => c.offsetLeft);
        widths = cards.map((c) => c.offsetWidth);
      };
      const paint = () => {
        const x = gsap.getProperty(track, "x") as number;
        const w = window.innerWidth;
        cards.forEach((_, i) => {
          const left = lefts[i] + x;
          // Inner parallax: -6% to 6% while the card crosses the screen.
          setInner[i](-6 + 12 * gsap.utils.clamp(0, 1, (w - left) / (w + widths[i])));
          // The print arrives as its safelight negative and develops into colour as it
          // crosses the right half of the screen (the hero's develop, carried through).
          setNeg[i](1 - gsap.utils.clamp(0, 1, (0.96 * w - left) / (0.48 * w)));
        });
      };

      measure();
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        onUpdate: paint,
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: () => `+=${travel()}`,
          scrub: desktop ? 1 : 0.6,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measure();
            paint();
          },
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
            const i = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
            count.textContent = `${deva(i)} / ${deva(cards.length)}`;
          },
        },
      });
      paint();

      return () => {
        // quickSetter values are not part of the context: reset them by hand.
        gsap.set(negs, { opacity: 0 });
        gsap.set(inners, { clearProps: "transform" });
        ScrollTrigger.refresh();
      };
    });
  });

  return (
    // The runway: the section, then (once GSAP has landed) a tail as long as the track's
    // travel. Card width, gap and tail length live in globals.css ([data-runway]).
    <div data-runway className="relative" style={{ "--n": stories.length } as CSSProperties}>
      <section
        ref={root}
        id="stories"
        aria-labelledby="stories-title"
        // The top padding keeps the held header clear of the pill nav (which ends ~4.2rem down).
        className="relative flex min-h-svh flex-col justify-center overflow-clip bg-ink pt-24 pb-12 scrub:sticky scrub:top-0 lg:pt-[5.75rem] lg:pb-6"
      >
        <div className="mx-auto w-full max-w-[1440px] px-gutter">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <ChapterHeading id="stories-title" chapter={chapterOf("stories")} />
            <p className="max-w-[34ch] text-smoke">{copy.stories.note}</p>
          </div>
        </div>

        {/* Reduced motion, no-JS and until GSAP lands: a native scroll-snap row. Then (scrub:)
          the section is held (sticky) and the track is scrubbed. */}
        <div
          className="mt-10 snap-x snap-mandatory scroll-px-gutter overflow-x-auto overscroll-x-contain [scrollbar-width:none] scrub:snap-none scrub:overflow-visible lg:mt-8 [&::-webkit-scrollbar]:hidden"
          data-lenis-prevent-touch
        >
          <ol data-track className="flex w-max gap-(--gap) px-gutter">
            {stories.map((s, i) => {
              const img = images[s.image];
              return (
                <li key={s.postUrl} data-card className="w-(--card) shrink-0 snap-start">
                  <a href={s.postUrl} target="_blank" rel="noopener noreferrer" data-cursor="View" className="group block">
                    <div className="@container relative aspect-[4/5] overflow-hidden bg-ink-2">
                      {/* GSAP owns data-inner's transform (parallax); the hover scale lives on the
                        wrapper inside it, so print and safelight copy always move together. */}
                      <div data-inner className="absolute inset-y-0 -inset-x-[8%]">
                        <div className="absolute inset-0 transition-[scale] duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(min-width: 1024px) min(38vw, 560px), 80vw"
                            style={{ backgroundColor: img.tone }}
                            className="object-cover"
                          />
                          {/* Safelight copy: the same file under a static filter. Hidden until GSAP
                            scrubs it (so no-JS and reduced motion show the colour print only). */}
                          <Image
                            data-safelight
                            src={img.src}
                            alt=""
                            aria-hidden
                            fill
                            sizes="(min-width: 1024px) min(38vw, 560px), 80vw"
                            style={{ opacity: 0 }}
                            className="safelight object-cover"
                          />
                        </div>
                      </div>
                      <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent"
                      />
                      <p className="display absolute inset-x-0 bottom-[6%] px-[6%] text-[16cqi] leading-[0.9] font-[140] text-bone [text-shadow:0_1px_24px_rgb(0_0_0/0.35)]">
                        {s.names.map((n, k) => (
                          <span key={n} className="block">
                            {k > 0 && (
                              <span aria-hidden className="mr-[0.18em] align-middle text-[0.45em] text-haldi">
                                ·
                              </span>
                            )}
                            {k > 0 && <span className="sr-only">and </span>}
                            {n}
                          </span>
                        ))}
                      </p>
                    </div>
                    <p className="caption mt-4 text-smoke">
                      <span aria-hidden lang="mr" className="mr-2 text-[1.15em] text-haldi">
                        {deva(i + 1)}
                      </span>{" "}
                      {s.event}
                      {s.place ? ` · ${s.place}` : ""} · {s.date}
                      <span className="sr-only"> (opens Instagram in a new tab)</span>
                    </p>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mx-auto mt-8 hidden w-full max-w-[1440px] items-center gap-4 px-gutter scrub:flex">
          <div className="h-px flex-1 bg-line">
            <div data-bar className="h-px origin-left scale-x-0 bg-haldi" />
          </div>
          <span data-count lang="mr" aria-hidden className="text-sm text-smoke">
            {deva(1)} / {deva(stories.length)}
          </span>
        </div>
      </section>
      <div data-runway-tail aria-hidden />
    </div>
  );
}
