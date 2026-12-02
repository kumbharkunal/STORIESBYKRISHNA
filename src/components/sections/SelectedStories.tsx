"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { images } from "@/content/images.generated";
import { stories } from "@/content/stories";
import { chapters, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

const pad = (n: number) => String(n).padStart(2, "0");

export function SelectedStories() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, touch: MQ.touch }, (ctx) => {
        const { desktop } = ctx.conditions as Record<string, boolean>;
        const section = root.current!;
        const track = section.querySelector<HTMLElement>("[data-track]")!;
        const bar = section.querySelector<HTMLElement>("[data-bar]")!;
        const count = section.querySelector<HTMLElement>("[data-count]")!;
        const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-card]"));
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const move = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: desktop ? 1 : 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onUpdate: (self) => {
              gsap.set(bar, { scaleX: self.progress });
              const i = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
              count.textContent = `${pad(i)} / ${pad(cards.length)}`;
            },
          },
        });

        // Inner parallax inside each print's mask, tied to the horizontal track.
        cards.forEach((card) => {
          const inner = card.querySelector("[data-inner]");
          if (!inner) return;
          gsap.fromTo(
            inner,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        return () => ScrollTrigger.refresh();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="stories"
      aria-labelledby="stories-title"
      className="relative flex min-h-svh flex-col justify-center overflow-clip bg-ink py-16 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <ChapterHeading id="stories-title" chapter={chapters[1]} />
          <p className="max-w-[34ch] text-smoke">{copy.stories.note}</p>
        </div>
      </div>

      {/* Reduced motion and no-JS: a native scroll-snap row. With motion, the track is pinned and scrubbed. */}
      <div
        className="mt-10 overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:overflow-visible lg:mt-14 [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-touch
      >
        <ol data-track className="flex w-max snap-x snap-mandatory gap-[clamp(1rem,2.5vw,2.5rem)] px-gutter motion-safe:snap-none">
          {stories.map((s, i) => {
            const img = images[s.image];
            const names = s.names.join(" · ");
            return (
              <li
                key={s.postUrl}
                data-card
                className="w-[min(80vw,calc((100svh-14rem)*0.8))] shrink-0 snap-start sm:w-[min(56vw,calc((100svh-14rem)*0.8))] lg:w-[min(38vw,560px,calc((100svh-17rem)*0.8))]"
              >
                <a
                  href={s.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="View"
                  aria-label={`${names}: ${s.event}${s.place ? `, ${s.place}` : ""}, ${s.date} (opens Instagram in a new tab)`}
                  className="group block"
                >
                  <div className="@container relative aspect-[4/5] overflow-hidden bg-ink-2">
                    <div data-inner className="absolute inset-y-0 -inset-x-[8%]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 1024px) min(38vw, 560px), 80vw"
                        placeholder="blur"
                        blurDataURL={img.blurDataURL}
                        className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
                      />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
                    <p
                      aria-hidden
                      className="display absolute inset-x-0 bottom-[6%] px-[6%] text-[16cqi] leading-[0.9] font-[140] text-bone [text-shadow:0_1px_24px_rgb(0_0_0/0.35)]"
                    >
                      {s.names.map((n, k) => (
                        <span key={n} className="block">
                          {k > 0 && <span className="mr-[0.18em] align-middle text-[0.45em] text-haldi">·</span>}
                          {n}
                        </span>
                      ))}
                    </p>
                    <span aria-hidden className="tabular caption absolute top-4 left-4 text-bone/80">
                      {pad(i + 1)}
                    </span>
                  </div>
                  <p className="caption mt-4 text-smoke">
                    {s.event}
                    {s.place ? ` · ${s.place}` : ""} · {s.date}
                  </p>
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-[1440px] items-center gap-4 px-gutter motion-reduce:hidden">
        <div className="h-px flex-1 bg-line">
          <div data-bar className="h-px origin-left scale-x-0 bg-haldi" />
        </div>
        <span data-count className="tabular caption text-smoke">
          01 / {pad(stories.length)}
        </span>
      </div>
    </section>
  );
}
