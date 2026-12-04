"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "@phosphor-icons/react";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { films } from "@/content/services";
import { chapterOf, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Button } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * ४ Films. All five reels are 16:9 (two were posted sideways and are shown upright).
 * Muted loops play only while at least half in view; a visible toggle pauses them all
 * (WCAG 2.2.2). Under reduced motion only posters show. Each card opens the reel.
 * The row scrolls sideways by swipe or trackpad; with a mouse, the arrows step one film.
 */
export function Films({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const section = root.current;
    if (!section || reduce) return;
    const videos = Array.from(section.querySelectorAll<HTMLVideoElement>("video"));
    // A loop starts only once its film has stayed half in view for a moment, so scrolling
    // past the row never wakes the video decoders.
    const timers = new Map<HTMLVideoElement, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          window.clearTimeout(timers.get(v));
          if (e.isIntersecting && e.intersectionRatio >= 0.5 && !paused) {
            timers.set(
              v,
              window.setTimeout(() => {
                if (v.preload === "none") v.preload = "auto";
                v.play().catch(() => undefined);
              }, 600),
            );
          } else v.pause();
        });
      },
      { threshold: [0, 0.5, 1] },
    );
    videos.forEach((v) => io.observe(v));
    if (paused) videos.forEach((v) => v.pause());
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [paused, reduce]);

  // Which ends of the row are reached, so the arrows can say there is nothing further.
  useEffect(() => {
    const ul = row.current;
    if (!ul) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = ul.scrollWidth - ul.clientWidth;
      setEdge({ start: ul.scrollLeft <= 4, end: ul.scrollLeft >= max - 4 });
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    ul.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      ul.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const ul = row.current;
    const card = ul?.firstElementChild as HTMLElement | null;
    if (!ul || !card) return;
    const gap = parseFloat(getComputedStyle(ul).columnGap) || 0;
    ul.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  // Keyboard: mandatory snapping pulled the row back after the browser's own focus scroll,
  // leaving a focused film mostly off screen. A film that takes focus outside the row's
  // view is brought to its snap position (WCAG 2.4.11).
  const reveal = (e: React.FocusEvent<HTMLUListElement>) => {
    const ul = row.current;
    const li = (e.target as HTMLElement).closest("li");
    if (!ul || !li) return;
    requestAnimationFrame(() => {
      const r = li.getBoundingClientRect();
      const u = ul.getBoundingClientRect();
      if (r.left >= u.left && r.right <= u.right) return;
      const pad = parseFloat(getComputedStyle(ul).scrollPaddingLeft) || 0;
      ul.scrollBy({ left: r.left - u.left - pad, behavior: reduce ? "auto" : "smooth" });
    });
  };

  return (
    <section ref={root} id="films" aria-labelledby="films-title" className="relative overflow-clip pt-[clamp(2.5rem,4.5vw,4.5rem)] pb-section">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-gutter">
        <div>
          <ChapterHeading id="films-title" chapter={chapterOf("films")} />
          <p className="mt-4 max-w-[40ch] text-smoke">{copy.films.note}</p>
        </div>
        <div className="flex items-center gap-2">
          {!reduce && (
            // The label names the action (Pause / Play), so no aria-pressed on top of it.
            <Button type="button" variant="outline" size="sm" onClick={() => setPaused((p) => !p)}>
              {paused ? <Play aria-hidden weight="light" className="size-4" /> : <Pause aria-hidden weight="light" className="size-4" />}
              {paused ? "Play films" : "Pause films"}
            </Button>
          )}
          <div className="hidden gap-2 pointer-fine:flex">
            {([-1, 1] as const).map((dir) => (
              <Button
                key={dir}
                type="button"
                variant="outline"
                size="sm"
                aria-label={dir < 0 ? "Previous films" : "Next films"}
                disabled={dir < 0 ? edge.start : edge.end}
                onClick={() => step(dir)}
                className="w-11 px-0! disabled:pointer-events-none disabled:opacity-35"
              >
                {dir < 0 ? <ArrowLeft aria-hidden weight="light" className="size-4" /> : <ArrowRight aria-hidden weight="light" className="size-4" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={row}
        onFocus={reveal}
        className="mt-10 flex snap-x snap-mandatory scroll-px-gutter gap-[clamp(1rem,2vw,2rem)] overflow-x-auto overflow-y-hidden overscroll-x-contain px-gutter pb-4 [scrollbar-width:none] lg:mt-14 [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-horizontal
      >
        {films.map((f) => {
          const poster = images[f.poster];
          return (
            <li key={f.reelUrl} className="w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[min(44vw,640px)]">
              <a href={f.reelUrl} target="_blank" rel="noopener noreferrer" data-cursor="Play" className="group block">
                <div className="relative aspect-video overflow-hidden bg-ink-2">
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    fill
                    sizes="(min-width: 1024px) min(44vw, 640px), 82vw"
                    style={{ backgroundColor: poster.tone }}
                    className="object-cover"
                  />
                  {!reduce && (
                    <video
                      src={f.video}
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden
                      tabIndex={-1}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-(--ease-out-quint) group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="caption absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/75 px-3 py-1.5 text-bone/90">
                    <Play aria-hidden weight="fill" className="size-3" />
                    {copy.films.watch}
                  </span>
                </div>
                <p className="display mt-4 text-[clamp(1.35rem,2.2vw,2rem)] leading-tight font-[280]">{f.names ?? f.line}</p>
                {f.names && f.line ? <p className="mt-1 font-display-italic text-bone/75 italic">{f.line}</p> : null}
                {/* Separators as on the story cards: the dot is drawn, a comma is spoken. */}
                <p className="caption mt-2 text-smoke">
                  {f.meta.split(" · ").map((part, k) => (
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
                  <span className="sr-only"> (opens in a new tab)</span>
                </p>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
