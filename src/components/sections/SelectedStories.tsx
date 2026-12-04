"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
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
      // Per card: the print's parallax layer and the safelight copy's (moved as one).
      const inners = cards.map((c) => gsap.utils.toArray<HTMLElement>(c.querySelectorAll("[data-inner]")));
      const negs = cards.map((c) => c.querySelector<HTMLElement>("[data-neg]")!);
      const negIns = cards.map((c) => c.querySelector<HTMLElement>("[data-neg-in]")!);
      const setInner = inners.map((els) => gsap.quickSetter(els, "xPercent"));
      const setNeg = negs.map((el) => gsap.quickSetter(el, "xPercent"));
      const setNegIn = negIns.map((el) => gsap.quickSetter(el, "xPercent"));
      // Where a print develops: the track's own right edge (the screen less the gutter), so
      // a card develops as it slides into view and every card wholly on screen is a print,
      // the last one included when the scrub ends. The safelight window slides off each card
      // (its left edge feathered over a fifth of the card), so every pixel is either
      // negative or print, never a blend of the two.
      const FEATHER = 0.2;
      let edge = 0;
      gsap.set(negs, { visibility: "visible" });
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
        edge = window.innerWidth - (parseFloat(getComputedStyle(track).paddingRight) || 0);
      };
      // Cards on screen, or within half a screen of it, are "near": only they are updated each
      // frame and only their moving parts get compositor layers (data-near, globals.css), so a
      // frame moves a few layers instead of repainting photos, the safelight filter and mask,
      // and the names' shadows. Off-screen cards keep their last values.
      const near = cards.map(() => false);
      const paint = () => {
        const x = gsap.getProperty(track, "x") as number;
        const w = window.innerWidth;
        cards.forEach((card, i) => {
          const left = lefts[i] + x;
          const isNear = left < w * 1.5 && left + widths[i] > -w * 0.5;
          if (isNear !== near[i]) {
            near[i] = isNear;
            if (isNear) card.dataset.near = "";
            else delete card.dataset.near;
          }
          if (!isNear) return;
          // Inner parallax: -6% to 6% while the card crosses the screen.
          setInner[i](-6 + 12 * gsap.utils.clamp(0, 1, (w - left) / (w + widths[i])));
          // The print arrives as its safelight negative and develops from its left edge as
          // it slides in (the hero's develop, carried through the stories).
          const p = gsap.utils.clamp(0, 1, (edge - left) / widths[i]);
          const off = (p * (1 + FEATHER) - FEATHER) * 100;
          setNeg[i](off);
          setNegIn[i](-off);
        });
      };

      // The photos are lazy by default, so each one loaded and decoded as it slid in, mid-swipe.
      // Ask for all of them now and decode them before they come on screen.
      section.querySelectorAll<HTMLImageElement>("[data-card] img").forEach((img) => {
        img.loading = "eager";
        const decode = () => void img.decode().catch(() => undefined);
        if (img.complete) decode();
        else img.addEventListener("load", decode, { once: true });
      });

      // The counter's text only changes when the card number does (a text write every scroll
      // update forced a layout every frame).
      let shown = 1;

      measure();
      const tween = gsap.to(track, {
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
            if (i !== shown) {
              shown = i;
              count.textContent = `${deva(i)} / ${deva(cards.length)}`;
            }
          },
        },
      });
      paint();

      // Keyboard: the track only moves with the scroll, so a card that takes focus off screen
      // moves the scroll to where the card sits inside the screen, and the scrub catches up
      // at once. Its focus ring is never off screen (WCAG 2.4.7, 2.4.11).
      const onFocus = (e: FocusEvent) => {
        const i = cards.findIndex((c) => c.contains(e.target as Node));
        const st = tween.scrollTrigger;
        if (i < 0 || !st) return;
        // After the browser's own scroll-into-view for this focus.
        requestAnimationFrame(() => {
          const d = distance();
          if (!d) return;
          const w = window.innerWidth;
          const m = Math.min(40, Math.max(0, (w - widths[i]) / 2));
          const x = -st.progress * d;
          const lo = Math.max(-d, m - lefts[i]);
          const hi = Math.min(0, w - m - widths[i] - lefts[i]);
          const to = Math.min(hi, Math.max(lo, x));
          if (Math.abs(to - x) < 1) return;
          const y = st.start + (-to / d) * (st.end - st.start);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
          else window.scrollTo(0, y);
          ScrollTrigger.update();
          st.getTween()?.progress(1);
        });
      };
      section.addEventListener("focusin", onFocus);

      return () => {
        section.removeEventListener("focusin", onFocus);
        cards.forEach((card) => delete card.dataset.near);
        // quickSetter values are not part of the context: reset them by hand.
        gsap.set(negs, { clearProps: "visibility,transform" });
        gsap.set([...negIns, ...inners.flat()], { clearProps: "transform" });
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
                      {/* GSAP owns each data-inner's transform (parallax, the same value for the
                        print and its safelight copy); the hover scale lives on the wrapper inside. */}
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
                        </div>
                      </div>
                      {/* Safelight copy: the same file under a static filter, seen through a window
                        that GSAP slides off the card (data-neg) while its contents slide back
                        (data-neg-in), so the copy stays put. Hidden until the scrub sets up, so
                        no-JS and reduced motion show the colour print only. */}
                      <div
                        data-neg
                        aria-hidden
                        className="invisible absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%)]"
                      >
                        <div data-neg-in className="absolute inset-0">
                          <div data-inner className="absolute inset-y-0 -inset-x-[8%]">
                            <div className="absolute inset-0 transition-[scale] duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]">
                              <Image
                                src={img.src}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) min(38vw, 560px), 80vw"
                                className="safelight object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent"
                      />
                      {/* Decorative marks are generated content (before:), so they stay out of
                          the link's text; screen readers hear "Ganesh and Shruti, Wedding, …". */}
                      <p className="display absolute inset-x-0 bottom-[6%] px-[6%] text-[16cqi] leading-[0.9] font-[140] text-bone [text-shadow:0_1px_3px_rgb(0_0_0/0.5),0_1px_24px_rgb(0_0_0/0.4)]">
                        {s.names.map((n, k) => (
                          <span key={n} className="block">
                            {k > 0 && (
                              <span aria-hidden className="mr-[0.18em] align-middle text-[0.45em] text-haldi before:content-['·']" />
                            )}
                            {k > 0 && <span className="sr-only">and </span>}
                            {n}
                          </span>
                        ))}
                      </p>
                    </div>
                    {/* The numeral hangs in its own column, so a wrapped line starts under the
                        event, not under the numeral. */}
                    <p className="caption mt-4 flex items-baseline gap-2 text-smoke">
                      <span
                        aria-hidden
                        lang="mr"
                        data-n={deva(i + 1)}
                        className="shrink-0 text-[1.15em] text-haldi before:content-[attr(data-n)]"
                      />
                      <span>
                        {[s.event, s.place, s.date].filter(Boolean).map((part, k) => (
                          <span key={k}>
                            {k > 0 && (
                              <>
                                <span className="sr-only">, </span>
                                <span aria-hidden className="before:content-['_·_']" />
                              </>
                            )}
                            {part}
                          </span>
                        ))}
                        <span className="sr-only"> (opens Instagram in a new tab)</span>
                      </span>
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
