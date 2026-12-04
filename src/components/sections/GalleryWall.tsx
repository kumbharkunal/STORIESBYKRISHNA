"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import type { ImageId, ImageMap, SiteImage } from "@/content/image-map";
import { GALLERY_ROW_A as ROW_A, GALLERY_ROW_B as ROW_B, galleryCaptions as meta } from "@/content/gallery";
import { chapterOf, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { Button } from "@/components/ui/Button";

const ALL = [...ROW_A, ...ROW_B];


/**
 * Two marquee rows on the GSAP ticker, moving in opposite directions, skewed by Lenis
 * velocity (clamped, eased back). Pauses on hover, offscreen, with the pause button,
 * and becomes a static grid under reduced motion. Click opens the lightbox.
 */
export function GalleryWall({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useMotion(root, ({ gsap }) => {
    {
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)", touch: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)" }, (ctx) => {
        const { desktop } = ctx.conditions as Record<string, boolean>;
        const section = root.current!;
        const rows = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-row]"));
        const skewers = rows.map((r) => gsap.quickTo(r, "skewX", { duration: 0.5, ease: "power3" }));
        const maxSkew = desktop ? 8 : 4;
        let visible = false;
        let hover = false;
        let focused = false;
        const offsets = rows.map(() => 0);
        const speed = desktop ? 40 : 28; // px per second

        // One loop is one set of photos plus the gap before its copy. Measured when a row
        // changes size, never per frame.
        const loops = rows.map(() => 0);
        const ro = new ResizeObserver(() =>
          rows.forEach((row, i) => (loops[i] = (row.scrollWidth + (parseFloat(getComputedStyle(row).columnGap) || 0)) / 2)),
        );
        rows.forEach((row) => ro.observe(row));

        // Nothing runs while the wall is off screen (not even the skew).
        const tick = (_t: number, dt: number) => {
          if (!visible) return;
          const v = getLenis()?.velocity ?? 0;
          skewers.forEach((s) => s(gsap.utils.clamp(-maxSkew, maxSkew, v * 0.35)));
          if (hover || focused || pausedRef.current) return;
          rows.forEach((row, i) => {
            if (!loops[i]) return;
            const dir = i % 2 === 0 ? -1 : 1;
            offsets[i] = gsap.utils.wrap(-loops[i], 0, offsets[i] + dir * speed * (dt / 1000));
            gsap.set(row, { x: offsets[i] });
          });
        };
        gsap.ticker.add(tick);

        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
        io.observe(section);
        const enter = () => (hover = true);
        const leave = () => (hover = false);
        section.addEventListener("pointerenter", enter);
        section.addEventListener("pointerleave", leave);

        // Keyboard: a photo that takes focus holds the wall, and its row slides (0.45 s) until
        // the photo and its focus ring are on screen, 24 px in from the edge where the row
        // allows (WCAG 2.4.7, 2.4.11). The wall moves on once focus leaves the rows.
        const onFocusIn = (e: FocusEvent) => {
          const tile = (e.target as HTMLElement).closest<HTMLElement>("[data-row] > button");
          const i = tile ? rows.findIndex((r) => r.contains(tile)) : -1;
          if (!tile || i < 0) return;
          focused = true;
          const row = rows[i];
          const w = row.parentElement!.clientWidth;
          const local = tile.getBoundingClientRect().left - row.getBoundingClientRect().left;
          const m = 24;
          const x = offsets[i];
          const to = Math.min(0, Math.max(-loops[i], Math.min(w - m - tile.offsetWidth - local, Math.max(m - local, x))));
          if (Math.abs(to - x) < 1) return;
          offsets[i] = to;
          gsap.to(row, { x: to, duration: 0.45, ease: "outQuint", overwrite: "auto" });
        };
        const onFocusOut = (e: FocusEvent) => {
          const next = e.relatedTarget as HTMLElement | null;
          if (!next?.closest("[data-row]")) focused = false;
        };
        section.addEventListener("focusin", onFocusIn);
        section.addEventListener("focusout", onFocusOut);

        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
          ro.disconnect();
          section.removeEventListener("pointerenter", enter);
          section.removeEventListener("pointerleave", leave);
          section.removeEventListener("focusin", onFocusIn);
          section.removeEventListener("focusout", onFocusOut);
        };
      });
    }
  });

  const items: LightboxItem[] = ALL.map((id) => ({ image: images[id], caption: meta[id] ?? "" }));

  // overflow-clip, not hidden: a hidden box can still be scrolled by focus, which would
  // shift the row under the marquee's own offset. The padding leaves room for focus rings.
  const row = (ids: ImageId[], key: string) => (
    <div className="-my-1.5 overflow-clip py-1.5">
      <div data-row className="flex w-max gap-3 will-change-transform motion-reduce:w-auto motion-reduce:flex-wrap lg:gap-4">
        {[...ids, ...ids].map((id, k) => {
          const img = images[id];
          const dup = k >= ids.length;
          return (
            <button
              key={`${key}-${k}`}
              type="button"
              onClick={() => setIndex(ALL.indexOf(id))}
              data-cursor="View"
              aria-label={`Open photo: ${img.alt}`}
              aria-hidden={dup || undefined}
              tabIndex={dup ? -1 : 0}
              className="relative h-[26vh] shrink-0 overflow-hidden bg-ink-2 motion-reduce:[&:nth-child(n+9)]:hidden lg:h-[38vh]"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 45vw"
                style={{ backgroundColor: img.tone }}
                className="object-cover transition-transform duration-500 ease-(--ease-out-quint) hover:scale-[1.03]"
              />
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="relative overflow-clip pt-section pb-[clamp(2.5rem,4.5vw,4.5rem)]">
      <div className="mx-auto mb-10 flex max-w-[1440px] items-end justify-between gap-4 px-gutter lg:mb-14">
        <ChapterHeading id="gallery-title" chapter={chapterOf("gallery")} />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setPaused((p) => !p)}
          className="motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden weight="light" className="size-4" /> : <Pause aria-hidden weight="light" className="size-4" />}
          {paused ? copy.gallery.play : copy.gallery.pause}
        </Button>
      </div>
      <div className="flex flex-col gap-3 lg:gap-4">
        {row(ROW_A, "a")}
        {row(ROW_B, "b")}
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
