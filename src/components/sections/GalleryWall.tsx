"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import type { ImageId, ImageMap, SiteImage } from "@/content/image-map";
import { GALLERY_ROW_A as ROW_A, GALLERY_ROW_B as ROW_B, galleryCaptions as meta } from "@/content/gallery";
import { copy } from "@/content/site";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";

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
        const offsets = rows.map(() => 0);
        const speed = desktop ? 40 : 28; // px per second

        const tick = (_t: number, dt: number) => {
          const v = getLenis()?.velocity ?? 0;
          skewers.forEach((s) => s(gsap.utils.clamp(-maxSkew, maxSkew, v * 0.35)));
          if (!visible || hover || pausedRef.current) return;
          rows.forEach((row, i) => {
            const half = row.scrollWidth / 2;
            const dir = i % 2 === 0 ? -1 : 1;
            offsets[i] = gsap.utils.wrap(-half, 0, offsets[i] + dir * speed * (dt / 1000));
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

        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
          section.removeEventListener("pointerenter", enter);
          section.removeEventListener("pointerleave", leave);
        };
      });
    }
  });

  const items: LightboxItem[] = ALL.map((id) => ({ image: images[id], caption: meta[id] ?? "" }));

  const row = (ids: ImageId[], key: string) => (
    <div className="overflow-hidden">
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
              aria-label={dup ? undefined : `Open photo: ${img.alt}`}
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
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="relative overflow-clip py-section">
      <div className="mx-auto mb-10 flex max-w-[1440px] items-end justify-between gap-4 px-gutter lg:mb-14">
        <h2 id="gallery-title" className="display text-h2 font-[300]">
          {copy.gallery.title}
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/25 px-4 text-sm text-bone/85 transition-colors hover:border-bone/60 motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden weight="light" className="size-4" /> : <Pause aria-hidden weight="light" className="size-4" />}
          {paused ? copy.gallery.play : copy.gallery.pause}
        </button>
      </div>
      <div className="flex flex-col gap-3 lg:gap-4">
        {row(ROW_A, "a")}
        {row(ROW_B, "b")}
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
