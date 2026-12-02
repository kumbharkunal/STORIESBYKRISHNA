"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { images } from "@/content/images.generated";
import { chapters, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const [before, after] = splitAt(copy.manifesto.text, copy.manifesto.pillAfter);
  const pill = images["ig-18"];
  const backdrop = (images as Record<string, (typeof images)[keyof typeof images]>)["ai-darkroom"];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: `(prefers-reduced-motion: no-preference)` }, () => {
        const para = root.current!.querySelector<HTMLElement>("[data-words]")!;
        const split = SplitText.create(para, { type: "words", aria: "none" });
        gsap.fromTo(
          split.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: para, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        return () => split.revert();
      });
      void MQ;
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="story"
      aria-labelledby="story-title"
      className="grain vignette relative isolate overflow-clip px-gutter py-section"
    >
      {backdrop ? (
        <Image
          src={backdrop.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-[0.1]"
          aria-hidden
        />
      ) : null}
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="story-title" chapter={chapters[0]} />
        <p className="sr-only">{copy.manifesto.text}</p>
        <p
          data-words
          aria-hidden
          className="display mt-10 max-w-[24ch] text-[clamp(2rem,4.6vw,4.75rem)] leading-[1.08] font-[260] text-bone lg:mt-14"
        >
          {before}{" "}
          <span className="relative mx-[0.12em] inline-block h-[0.9em] w-[1.9em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline">
            <Image
              src={pill.src}
              alt=""
              fill
              sizes="160px"
              placeholder="blur"
              blurDataURL={pill.blurDataURL}
              className="object-cover"
            />
          </span>{" "}
          {after}
        </p>
      </div>
    </section>
  );
}

function splitAt(text: string, word: string): [string, string] {
  const i = text.indexOf(word);
  if (i < 0) return [text, ""];
  const end = i + word.length;
  return [text.slice(0, end), text.slice(end).trim()];
}
