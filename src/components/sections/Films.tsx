"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { images } from "@/content/images.generated";
import { films } from "@/content/services";
import { chapters, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * ४ Films. All five reels are 16:9 (two were posted sideways and are shown upright).
 * Muted loops play only while at least half in view; a visible toggle pauses them all
 * (WCAG 2.2.2). Under reduced motion only posters show. Each card opens the reel.
 */
export function Films() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const section = root.current;
    if (!section || reduce) return;
    const videos = Array.from(section.querySelectorAll<HTMLVideoElement>("video"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && e.intersectionRatio >= 0.5 && !paused) {
            if (v.preload === "none") v.preload = "auto";
            v.play().catch(() => undefined);
          } else v.pause();
        });
      },
      { threshold: [0, 0.5, 1] },
    );
    videos.forEach((v) => io.observe(v));
    if (paused) videos.forEach((v) => v.pause());
    return () => io.disconnect();
  }, [paused, reduce]);

  return (
    <section ref={root} id="films" aria-labelledby="films-title" className="relative overflow-clip py-section">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-gutter">
        <div>
          <ChapterHeading id="films-title" chapter={chapters[3]} />
          <p className="mt-4 max-w-[40ch] text-smoke">{copy.films.note}</p>
        </div>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/25 px-4 text-sm text-bone/85 transition-colors hover:border-bone/60"
          >
            {paused ? <Play aria-hidden weight="light" className="size-4" /> : <Pause aria-hidden weight="light" className="size-4" />}
            {paused ? "Play films" : "Pause films"}
          </button>
        )}
      </div>

      <ul
        className="mt-10 flex snap-x snap-mandatory gap-[clamp(1rem,2vw,2rem)] overflow-x-auto overscroll-x-contain px-gutter pb-4 [scrollbar-width:none] lg:mt-14 [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent
      >
        {films.map((f) => {
          const poster = images[f.poster];
          return (
            <li key={f.reelUrl} className="w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[min(44vw,640px)]">
              <a
                href={f.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Play"
                aria-label={`${f.title}. ${f.couple}, ${f.meta}. ${copy.films.watch} (opens in a new tab)`}
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden bg-ink-2">
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    fill
                    sizes="(min-width: 1024px) min(44vw, 640px), 82vw"
                    placeholder="blur"
                    blurDataURL={poster.blurDataURL}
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
                  <span className="caption absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-bone/90 backdrop-blur-sm">
                    <Play aria-hidden weight="fill" className="size-3" />
                    {copy.films.watch}
                  </span>
                </div>
                <p className="display mt-4 text-[clamp(1.35rem,2.2vw,2rem)] leading-tight font-[280]">{f.title}</p>
                <p className="caption mt-2 text-smoke">
                  {f.couple} · {f.meta}
                </p>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
