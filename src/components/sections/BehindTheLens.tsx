"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { chapterOf, contact, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

/** Behind the lens: a bone "print" section. Verified facts only. */
export function BehindTheLens({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const still = images["ai-camera-still-life"];

  useMotion(root, ({ gsap }) => {
    {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = root.current!;
        const frame = section.querySelector("[data-frame]");
        const inner = section.querySelector("[data-inner]");
        if (!frame || !inner) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: "top 80%", toggleActions: "play none none none" },
        });
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "outExpo" }).fromTo(
          inner,
          { scale: 1.15 },
          { scale: 1, duration: 1.6, ease: "outExpo" },
          0,
        );
        gsap.from(section.querySelectorAll("[data-line]"), {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          ease: "outQuint",
          stagger: { each: 0.06, ease: "power2.out" },
          scrollTrigger: { trigger: section, start: "top 65%" },
        });
      });
    }
  });

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="paper relative overflow-clip px-gutter py-section">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          {still ? (
            <div data-frame className="relative aspect-[4/5] overflow-hidden bg-[#e5dccd]">
              <div data-inner className="absolute inset-0">
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, calc(100vw - 2rem)"
                  style={{ backgroundColor: still.tone }}
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            <div data-frame className="aspect-[4/5] bg-gradient-to-br from-[#e5dccd] to-[#c9bba6]" aria-hidden />
          )}
          {/* Honest labelling: this one is not the studio's photograph. */}
          <p className="mt-3 text-sm text-umber">AI-generated still life, used as an illustration.</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div data-line>
            <ChapterHeading
              id="about-title"
              chapter={{ ...chapterOf("about"), title: copy.about.name }}
              size="h1"
              onPaper
              className="text-ink"
            />
          </div>
          <p data-line className="mt-3 text-lg text-umber">
            {copy.about.role}
          </p>
          {copy.about.paragraphs.map((p) => (
            <p key={p} data-line className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/90">
              {p}
            </p>
          ))}
          <a
            data-line
            href={contact.personalInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-ink/30 pb-1 text-ink transition-colors hover:border-ink"
          >
            {copy.about.personalLink}
            <ArrowUpRight aria-hidden weight="light" className="size-4" />
            <span className="sr-only">(Instagram, opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
