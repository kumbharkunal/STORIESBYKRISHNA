"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { useMotion } from "@/lib/motion";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { chapterOf, copy } from "@/content/site";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

export function Manifesto({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const [before, after] = splitAt(copy.manifesto.text, copy.manifesto.pillAfter);
  const pill = images["ig-18"];
  const backdrop = images["ai-darkroom"];

  useMotion(root, ({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const para = root.current!.querySelector<HTMLElement>("[data-words]")!;
      // Unread words start at 0.4: bone at 0.4 on ink is 3.3:1, above the 3:1 floor for large text.
      gsap.fromTo(
        para.querySelectorAll("[data-w]"),
        { opacity: 0.4 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: para, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        },
      );
    });
  });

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
          className="-z-10 object-cover opacity-[0.2] [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)]"
          aria-hidden
        />
      ) : null}
      <div className="mx-auto max-w-[1440px]">
        <ChapterHeading id="story-title" chapter={chapterOf("story")} />
        <p className="sr-only">{copy.manifesto.text}</p>
        {/* The decorative copy (split words for the scrub) is a div, not a second paragraph:
            the text itself is the sr-only <p> above. */}
        <div
          data-words
          aria-hidden
          className="display mt-10 max-w-[24ch] text-[clamp(2rem,4.6vw,4.75rem)] leading-[1.08] font-[260] text-bone lg:mt-14"
        >
          {/* Words are split here, on the server, so the scrub needs no SplitText. */}
          <Words text={before} trailingSpace />
          <span className="relative mx-[0.12em] inline-block h-[0.9em] w-[1.9em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline">
            <Image
              src={pill.src}
              alt=""
              width={160}
              height={76}
              style={{ backgroundColor: pill.tone }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </span>{" "}
          <Words text={after} />
        </div>
      </div>
    </section>
  );
}

function Words({ text, trailingSpace = false }: { text: string; trailingSpace?: boolean }) {
  const list = text.split(/\s+/).filter(Boolean);
  return list.map((w, k) => (
    <Fragment key={k}>
      <span data-w className="inline-block">
        {w}
      </span>
      {k < list.length - 1 || trailingSpace ? " " : null}
    </Fragment>
  ));
}

function splitAt(text: string, word: string): [string, string] {
  const i = text.indexOf(word);
  if (i < 0) return [text, ""];
  const end = i + word.length;
  return [text.slice(0, end), text.slice(end).trim()];
}
