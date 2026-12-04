"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { services } from "@/content/services";
import { chapterOf, copy, whatsappLink } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

/**
 * ३ What we capture.
 * Desktop (fine pointer): a floating print follows the cursor and wipes to the next
 * photo in the direction you move, arriving as its negative and developing; the hovered
 * row shifts, the others dim.
 * Touch: an accordion (grid-template-rows 0fr -> 1fr) with a photo and a WhatsApp ask.
 */
export function Services({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  // The panel that is still animating shut. A panel that is neither open nor closing skips
  // layout altogether (content-visibility: hidden), so eight closed panels cost nothing.
  const [closing, setClosing] = useState<number | null>(null);
  const toggle = (i: number) => {
    setClosing(open);
    setOpen(open === i ? null : i);
  };

  useMotion(root, ({ gsap, MQ }) => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.desktop} and ${MQ.fine}`, () => {
      const section = root.current!;
      const float = section.querySelector<HTMLElement>("[data-float]")!;
      const frames = gsap.utils.toArray<HTMLElement>(float.querySelectorAll("[data-frame]"));
      const rows = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-row]"));
      const xTo = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3" });
      const rTo = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3" });
      // The print sits beside the pointer, never under it: to the right, or to the left
      // once the pointer is past the middle of the row (where the descriptor sits).
      const RIGHT = 14;
      const LEFT = -114;
      let side = RIGHT;
      let lastX = 0;
      let current = -1;

      const show = (index: number, x: number, y: number) => {
        rows.forEach((row, i) =>
          gsap.to(row, { opacity: index < 0 || i === index ? 1 : 0.4, x: i === index ? 24 : 0, duration: 0.45, ease: "outQuint" }),
        );
        const idx = frames.findIndex((f) => f.dataset.index === String(index));
        if (idx < 0) {
          gsap.to(float, { autoAlpha: 0, scale: 0.9, duration: 0.3 });
          current = -1;
          return;
        }
        if (current < 0) {
          // Appearing: start at the pointer instead of sliding in from the last spot.
          xTo(x, x);
          yTo(y, y);
          gsap.set(float, { xPercent: side });
        }
        const down = index > current;
        gsap.to(float, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "outQuint" });
        frames.forEach((f, i) => {
          if (i === idx) {
            gsap.fromTo(
              f,
              { clipPath: down ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)", zIndex: 2 },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "outExpo" },
            );
            // The print arrives as its negative and develops over 1.5 s, darkroom to daylight
            // (at 1.1 s it read as a faint warm cast, not a develop).
            const neg = f.querySelector("[data-neg]");
            if (neg) gsap.fromTo(neg, { opacity: 1 }, { opacity: 0, duration: 1.5, delay: 0.1, ease: "sine.inOut", overwrite: true });
          } else gsap.set(f, { zIndex: 1 });
        });
        current = index;
      };

      // Driven by pointermove only: scrolling past a resting pointer fires enter/leave
      // but no move, so the print never appears on its own.
      const move = (e: PointerEvent) => {
        const r = section.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const next = x > r.width * 0.55 ? LEFT : RIGHT;
        if (next !== side) {
          side = next;
          if (current >= 0) gsap.to(float, { xPercent: side, duration: 0.5, ease: "outQuint" });
        }
        const row = (e.target as Element).closest<HTMLElement>("[data-row]");
        const index = row ? rows.indexOf(row) : -1;
        if (index !== current) show(index, x, y);
        xTo(x);
        yTo(y);
        rTo(gsap.utils.clamp(-6, 6, (e.clientX - lastX) * 0.4));
        lastX = e.clientX;
      };

      const leave = () => {
        rows.forEach((row) => gsap.to(row, { opacity: 1, x: 0, duration: 0.45, ease: "outQuint" }));
        gsap.to(float, { autoAlpha: 0, scale: 0.9, duration: 0.3 });
        current = -1;
      };

      gsap.set(float, { autoAlpha: 0, scale: 0.9, xPercent: side, yPercent: -50 });
      const list = section.querySelector<HTMLElement>("[data-list]")!;
      list.addEventListener("pointermove", move);
      list.addEventListener("pointerleave", leave);
      return () => {
        list.removeEventListener("pointermove", move);
        list.removeEventListener("pointerleave", leave);
      };
    });
  });

  return (
    <section ref={root} id="services" aria-labelledby="services-title" className="relative overflow-clip px-gutter pt-section pb-[clamp(2.5rem,4.5vw,4.5rem)]">
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="services-title" chapter={chapterOf("services")} />

        <ul data-list className="mt-12 border-t border-line lg:mt-16">
          {services.map((s, i) => {
            const img = s.image ? images[s.image] : null;
            const isOpen = open === i;
            const panelId = `service-${i}`;
            return (
              <li key={s.title} data-row className="border-b border-line">
                {/* The row's words are rendered once. The control for each layout lies over
                    them: a toggle on phones, a link on desktop. Each carries the title as hidden
                    text, so its name starts with the words it covers. */}
                {/* No item numbers: the Devanagari numerals belong to the chapters alone, and
                    the titles stay under the chapter headings' size, so a row never reads as
                    the next chapter's title. */}
                <div data-head className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-6 [grid-template-areas:'title_icon''line_icon'] lg:grid-cols-[minmax(0,1fr)_minmax(0,30ch)_auto] lg:gap-x-6 lg:py-8 lg:[grid-template-areas:'title_line_icon']">
                  <span
                    className="display text-[clamp(1.75rem,7vw,2.75rem)] leading-[1] font-[260] [grid-area:title] lg:text-[clamp(1.75rem,3.1vw,3rem)]"
                  >
                    {s.title}
                  </span>
                  <span id={`${panelId}-line`} className="mt-2 text-smoke [grid-area:line] lg:mt-0">
                    {s.line}
                  </span>
                  <span aria-hidden className="[grid-area:icon]">
                    <Plus
                      weight="light"
                      className={clsx("size-6 text-bone/70 transition-transform duration-300 ease-(--ease-out-quint) lg:hidden", isOpen && "rotate-45")}
                    />
                    <ArrowUpRight weight="light" className="hidden size-7 text-bone/60 lg:block" />
                  </span>

                  {/* Phones and tablets: the row toggles its panel */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-describedby={`${panelId}-line`}
                    onClick={() => toggle(i)}
                    className="absolute inset-0 lg:hidden"
                  >
                    <span className="sr-only">{s.title}</span>
                  </button>
                  {/* Desktop: the row asks about the service on WhatsApp; hover shows a print */}
                  <a
                    href={whatsappLink(`Hi Stories By Krishna! I'd like to ask about: ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Ask"
                    aria-describedby={`${panelId}-line`}
                    className="absolute inset-0 hidden lg:block"
                  >
                    <span className="sr-only">{`${s.title}, ask on WhatsApp (opens in a new tab)`}</span>
                  </a>
                </div>

                {/* Mobile accordion panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-label={s.title}
                  className={clsx(
                    "grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo) lg:hidden",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                  onTransitionEnd={(e) => {
                    if (e.target === e.currentTarget && !isOpen) setClosing((c) => (c === i ? null : c));
                  }}
                >
                  <div className={clsx("overflow-hidden", !isOpen && closing !== i && "[content-visibility:hidden]")}>
                    <div className="pb-8">
                      {img ? (
                        <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="calc(100vw - 2rem)"
                            style={{ backgroundColor: img.tone }}
                            className="object-cover object-[50%_35%]"
                          />
                        </div>
                      ) : s.glyph ? (
                        <div lang="mr" className="grid aspect-[16/10] place-items-center bg-ink-2 text-[clamp(2.5rem,12vw,4rem)] text-haldi">
                          {s.glyph}
                        </div>
                      ) : null}
                      <p className="mt-4 max-w-[60ch] text-bone/85">{s.body}</p>
                      <a
                        href={whatsappLink(`Hi Stories By Krishna! I'd like to ask about: ${s.title}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sindoor-soft underline decoration-sindoor-soft/40 underline-offset-4"
                      >
                        {copy.services.cta} <ArrowUpRight aria-hidden weight="light" className="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Desktop floating print (fine pointer only; hidden from assistive tech) */}
      <div
        data-float
        aria-hidden
        className="pointer-events-none invisible absolute top-0 left-0 z-20 hidden aspect-[4/5] w-[clamp(220px,20vw,320px)] overflow-hidden bg-ink-2 shadow-2xl lg:block"
      >
        {services.map((s, i) =>
          s.image ? (
            <div key={s.title} data-frame data-index={i} className="absolute inset-0" style={{ clipPath: "inset(100% 0% 0% 0%)" }}>
              {/* Fixed size (at most 320 px): a 1x/2x srcset instead of every width. */}
              <Image src={images[s.image].src} alt="" width={320} height={400} className="h-full w-full object-cover" />
              {/* Its safelight copy (same file, static filter): faded off as the print arrives,
                  so each photo develops under the pointer, like the hero's. */}
              <Image
                src={images[s.image].src}
                alt=""
                width={320}
                height={400}
                data-neg
                className="safelight absolute inset-0 h-full w-full object-cover"
              />
            </div>
          ) : (
            <div
              key={s.title}
              data-frame
              data-index={i}
              lang="mr"
              className="absolute inset-0 grid place-items-center bg-ink-2 text-5xl text-haldi"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              {s.glyph}
            </div>
          ),
        )}
      </div>
    </section>
  );
}
