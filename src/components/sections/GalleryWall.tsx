"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images, type ImageId } from "@/content/images.generated";
import { copy } from "@/content/site";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";

const ROW_A: ImageId[] = ["ig-27", "ig-28", "ig-29", "ig-30", "ig-31", "ig-32", "ig-33", "ig-34"];
const ROW_B: ImageId[] = ["ig-35", "ig-36", "ig-37", "ig-38", "ig-39", "ig-40", "ig-41", "ig-42"];
const ALL = [...ROW_A, ...ROW_B];

const meta: Partial<Record<ImageId, string>> = {
  "ig-27": "Ganesh & Shruti · Wedding",
  "ig-28": "Pranali · Bridal portraits",
  "ig-29": "Shruti · Bridal portraits",
  "ig-30": "Shivani · Bridal portraits",
  "ig-31": "Rutuj & Priyal · Engagement · Wani",
  "ig-32": "Akshta · Mehndi",
  "ig-33": "Wedding portraits",
  "ig-34": "Ganesh & Shruti · Engagement",
  "ig-35": "Sakshi · Chandrapur",
  "ig-36": "Portrait · Wani",
  "ig-37": "Maternity · Wani",
  "ig-38": "Pradnya · Warora",
  "ig-39": "Bridal portraits · Warora",
  "ig-40": "Abhijit & Akshra",
  "ig-41": "Aishwarya · Bridal portraits",
  "ig-42": "Getting ready · Amravati",
};

/**
 * Two marquee rows on the GSAP ticker, moving in opposite directions, skewed by Lenis
 * velocity (clamped, eased back). Pauses on hover, offscreen, with the pause button,
 * and becomes a static grid under reduced motion. Click opens the lightbox.
 */
export function GalleryWall() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const velocity = useRef(0);
  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useLenis((lenis) => {
    velocity.current = lenis.velocity;
  });

  useGSAP(
    () => {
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
          const v = velocity.current;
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
    },
    { scope: root },
  );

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
                placeholder="blur"
                blurDataURL={img.blurDataURL}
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
