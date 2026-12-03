"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { services } from "@/content/services";
import { chapters, copy, whatsappLink } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

/**
 * ३ What we capture.
 * Desktop (fine pointer): a floating print follows the cursor and wipes to the next
 * photo in the direction you move; the hovered row shifts, the others dim.
 * Touch: an accordion (grid-template-rows 0fr -> 1fr) with a photo and a WhatsApp ask.
 */
export function Services({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useMotion(root, ({ gsap, MQ }) => {
    const contextSafe = <T,>(fn: T) => fn;
    {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.fine}`, () => {
        const section = root.current!;
        const float = section.querySelector<HTMLElement>("[data-float]")!;
        const frames = gsap.utils.toArray<HTMLElement>(float.querySelectorAll("[data-frame]"));
        const rows = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-row]"));
        const xTo = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3" });
        const rTo = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3" });
        let lastX = 0;
        let current = -1;

        const move = contextSafe!((e: PointerEvent) => {
          const r = section.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
          rTo(gsap.utils.clamp(-6, 6, (e.clientX - lastX) * 0.4));
          lastX = e.clientX;
        });

        const show = contextSafe!((index: number) => {
          const idx = frames.findIndex((f) => f.dataset.index === String(index));
          rows.forEach((row, i) =>
            gsap.to(row, { opacity: i === index ? 1 : 0.4, x: i === index ? 24 : 0, duration: 0.45, ease: "outQuint" }),
          );
          if (idx < 0) {
            gsap.to(float, { autoAlpha: 0, scale: 0.9, duration: 0.3 });
            current = -1;
            return;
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
            } else gsap.set(f, { zIndex: 1 });
          });
          current = index;
        });

        const leave = contextSafe!(() => {
          rows.forEach((row) => gsap.to(row, { opacity: 1, x: 0, duration: 0.45, ease: "outQuint" }));
          gsap.to(float, { autoAlpha: 0, scale: 0.9, duration: 0.3 });
          current = -1;
        });

        gsap.set(float, { autoAlpha: 0, scale: 0.9, xPercent: -50, yPercent: -60 });
        const list = section.querySelector<HTMLElement>("[data-list]")!;
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerleave", leave);
        const enters = rows.map((row, i) => {
          const fn = () => show(i);
          row.addEventListener("pointerenter", fn);
          return () => row.removeEventListener("pointerenter", fn);
        });
        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerleave", leave);
          enters.forEach((off) => off());
        };
      });
    }
  });

  return (
    <section ref={root} id="services" aria-labelledby="services-title" className="relative overflow-clip px-gutter py-section">
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="services-title" chapter={chapters[2]} />

        <ul data-list className="mt-12 border-t border-line lg:mt-16">
          {services.map((s, i) => {
            const img = s.image ? images[s.image] : null;
            const isOpen = open === i;
            const panelId = `service-${i}`;
            return (
              <li key={s.title} data-row className="border-b border-line" data-cursor={img ? "View" : undefined}>
                {/* Phones and tablets: accordion trigger */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 py-6 text-left lg:hidden"
                >
                  <span lang="mr" aria-hidden className="w-8 shrink-0 text-xl text-haldi">
                    {s.numeral}
                  </span>
                  <span className="flex-1">
                    <span className="display block text-[clamp(1.75rem,7vw,2.75rem)] leading-[1] font-[260]">{s.title}</span>
                    <span className="mt-2 block text-smoke">{s.line}</span>
                  </span>
                  <Plus
                    aria-hidden
                    weight="light"
                    className={clsx("size-6 shrink-0 text-bone/70 transition-transform duration-300 ease-(--ease-out-quint)", isOpen && "rotate-45")}
                  />
                </button>

                {/* Desktop: the whole row asks about the service on WhatsApp; hover shows a print */}
                <a
                  href={whatsappLink(`Hi Stories By Krishna! I'd like to ask about: ${s.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden w-full items-center gap-6 py-8 lg:flex"
                >
                  <span lang="mr" aria-hidden className="w-14 shrink-0 text-2xl text-haldi">
                    {s.numeral}
                  </span>
                  <span className="display flex-1 text-[clamp(2rem,4.2vw,4rem)] leading-[1] font-[260]">{s.title}</span>
                  <span className="max-w-[30ch] text-smoke">{s.line}</span>
                  <span className="sr-only"> Ask about this on WhatsApp (opens in a new tab)</span>
                  <ArrowUpRight aria-hidden weight="light" className="size-7 shrink-0 text-bone/60" />
                </a>

                {/* Mobile accordion panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-label={s.title}
                  className={clsx(
                    "grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo) lg:hidden",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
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
              <Image src={images[s.image].src} alt="" fill sizes="320px" className="object-cover" />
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
