"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { onReveal } from "@/lib/intro";
import { DevelopImage } from "@/components/motion/DevelopImage";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/content/images.generated";
import { copy, marathiLine, whatsappLink } from "@/content/site";

const CENTRE_SIZES = "(min-width: 1024px) min(34vw, 520px), calc(100vw - 2.5rem)";
const SIDE_SIZES = "(min-width: 1024px) min(22vw, 340px), 1px";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: MQ.desktop, touch: MQ.touch, reduce: MQ.reduce, fine: MQ.fine },
        (ctx) => {
          const { desktop, touch, reduce, fine } = ctx.conditions as Record<string, boolean>;
          const el = root.current!;
          if (reduce) {
            gsap.set(el.querySelectorAll("[data-hide]"), { autoAlpha: 1 });
            return;
          }

          // Entrance, played when the antarpat drops (or at once on return visits).
          const word = el.querySelector<HTMLElement>("[data-word]")!;
          const split = SplitText.create(word, { type: "chars,lines", mask: "lines", aria: "auto" });
          gsap.set(el.querySelectorAll("[data-hide]"), { autoAlpha: 1 });
          gsap.set(split.chars, { yPercent: 110 });
          gsap.set(el.querySelectorAll("[data-side]"), { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(el.querySelectorAll("[data-fade]"), { autoAlpha: 0, y: 14 });

          const intro = gsap.timeline({ paused: true });
          intro
            .to(split.chars, { yPercent: 0, duration: 1.1, ease: "outExpo", stagger: { each: 0.03, ease: "power2.out" } }, 0.15)
            .to(el.querySelectorAll("[data-side]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "outExpo", stagger: 0.12 }, 0.35)
            .to(el.querySelectorAll("[data-fade]"), { autoAlpha: 1, y: 0, duration: 0.6, ease: "outQuint", stagger: 0.06 }, 0.9);
          const off = onReveal(() => intro.play());

          // Scrubbed scroll parallax on the inner wrappers (never on the mouse layers).
          const speeds = desktop ? [-14, -6, -20] : [-6];
          el.querySelectorAll<HTMLElement>("[data-scroll]").forEach((node, i) => {
            gsap.to(node, {
              yPercent: speeds[i] ?? -6,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
            });
          });
          gsap.to(el.querySelector("[data-title]"), {
            yPercent: desktop ? -30 : -12,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          });

          // Mouse parallax, desktop with a fine pointer only (12 px at most).
          let removeMove: (() => void) | undefined;
          if (desktop && fine) {
            const layers = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-depth]")).map((node) => ({
              d: parseFloat(node.dataset.depth || "1"),
              x: gsap.quickTo(node, "x", { duration: 0.8, ease: "power3" }),
              y: gsap.quickTo(node, "y", { duration: 0.8, ease: "power3" }),
            }));
            const move = (e: PointerEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              layers.forEach((l) => {
                l.x(nx * 24 * l.d);
                l.y(ny * 24 * l.d);
              });
            };
            window.addEventListener("pointermove", move, { passive: true });
            removeMove = () => window.removeEventListener("pointermove", move);
          }

          // Mobile: every 5 s the next print wipes up over the last (no double exposure),
          // cycling back to the developed hero frame; paused offscreen.
          let stopCycle: (() => void) | undefined;
          if (touch) {
            const slides = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-slide]"));
            let i = 0;
            let call: gsap.core.Tween | undefined;
            const step = () => {
              const next = (i + 1) % (slides.length + 1); // 0 = the developed hero frame
              if (next === 0) {
                // Wipe the top print away to uncover the hero frame underneath.
                const top = slides[slides.length - 1];
                gsap.to(top, {
                  clipPath: "inset(0% 0% 100% 0%)",
                  duration: 1.2,
                  ease: "inOutQuart",
                  onComplete: () => slides.forEach((s) => gsap.set(s, { autoAlpha: 0, clipPath: "inset(0% 0% 0% 0%)" })),
                });
              } else {
                const incoming = slides[next - 1];
                gsap.fromTo(
                  incoming,
                  { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
                  { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "inOutQuart" },
                );
              }
              i = next;
              call = gsap.delayedCall(5, step);
            };
            const st = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                onToggle: (self) => {
                  call?.kill();
                  if (self.isActive) call = gsap.delayedCall(5, step);
                },
              },
            });
            stopCycle = () => {
              call?.kill();
              st.kill();
            };
          }

          return () => {
            off();
            removeMove?.();
            stopCycle?.();
            split.revert();
          };
        },
      );
    },
    { scope: root },
  );

  const wa = whatsappLink("Hi Stories By Krishna! I'd like to check your availability for my wedding date.");

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="grain relative isolate flex min-h-svh flex-col overflow-clip px-gutter pt-24 pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Corner dateline (deliberately not a kicker above the title) */}
      <p data-fade className="caption relative z-30 max-w-[22rem] text-smoke lg:absolute lg:top-28 lg:left-gutter">
        {copy.hero.dateline}
      </p>

      <div className="relative mt-5 flex flex-1 flex-col lg:mt-0">
        {/* Stage: three prints on desktop, one on phones */}
        <div className="relative mx-auto w-full max-w-[1440px] flex-1 lg:min-h-[640px]">
          {/* left print */}
          <div className="absolute bottom-[6%] left-[4%] z-0 hidden w-[min(22vw,340px)] lg:block" data-depth="0.6">
            <div data-scroll>
              <div data-side className="aspect-[4/5] overflow-hidden bg-ink-2">
                <Image
                  src={images["ig-02"].src}
                  width={images["ig-02"].width}
                  height={images["ig-02"].height}
                  alt={images["ig-02"].alt}
                  sizes={SIDE_SIZES}
                  placeholder="blur"
                  blurDataURL={images["ig-02"].blurDataURL}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* centre print: the LCP image, shared by both breakpoints */}
          <div
            className="relative z-20 mx-auto w-full max-w-[calc(74svh*0.8)] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[min(34vw,520px)] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-[46%]"
          >
            <div data-depth="1">
              <div data-scroll className="relative">
                <DevelopImage
                  image={images["ig-01"]}
                  sizes={CENTRE_SIZES}
                  priority
                  className="aspect-[4/5]"
                />
                {/* phone crossfade frames (never loaded on desktop) */}
                {(["ig-04", "ig-03"] as const).map((id) => (
                  <div key={id} data-slide className="invisible absolute inset-0 opacity-0 lg:hidden">
                    <Image
                      src={images[id].src}
                      width={images[id].width}
                      height={images[id].height}
                      alt=""
                      sizes="calc(100vw - 2.5rem)"
                      loading="lazy"
                      fetchPriority="low"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/85 to-transparent lg:hidden" />
              </div>
            </div>
          </div>

          {/* right print */}
          <div className="absolute top-[6%] right-[4%] z-0 hidden w-[min(22vw,340px)] lg:block" data-depth="0.8">
            <div data-scroll>
              <div data-side className="aspect-[4/5] overflow-hidden bg-ink-2">
                <Image
                  src={images["ig-03"].src}
                  width={images["ig-03"].width}
                  height={images["ig-03"].height}
                  alt={images["ig-03"].alt}
                  sizes={SIDE_SIZES}
                  placeholder="blur"
                  blurDataURL={images["ig-03"].blurDataURL}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Masthead: over the prints on phones, behind the centre print on desktop */}
          <h1
            data-title
            className="pointer-events-none absolute inset-x-0 bottom-3 z-30 px-4 text-bone lg:bottom-auto lg:top-[52%] lg:z-10 lg:-translate-y-1/2 lg:px-0 lg:text-center"
          >
            <span
              data-word
              data-hide
              className="display invisible block text-[clamp(4.5rem,22vw,7rem)] leading-[0.82] font-[160] tracking-[-0.03em] lg:text-display-2xl lg:font-[130]"
            >
              {copy.hero.title}
            </span>
            <span className="sr-only"> {copy.hero.byline}</span>
          </h1>

          {/* Byline sits just right of the centre print, above it in the stack, so it is never covered */}
          <p
            data-fade
            aria-hidden
            className="pointer-events-none relative z-30 mt-3 px-1 font-display-italic text-[1.05rem] text-bone/85 italic lg:absolute lg:top-[calc(52%+min(8vw,130px))] lg:left-[calc(50%+min(17vw,260px)+1.25rem)] lg:mt-0 lg:px-0 lg:text-[1.35rem]"
          >
            {copy.hero.byline}
          </p>
        </div>

        {/* Bottom row: bio, CTAs, Marathi line */}
        <div className="relative z-30 mt-6 grid gap-6 lg:mt-0 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          <p data-fade className="max-w-[26ch] text-lead text-bone/90">
            {copy.hero.title === "Stories" ? "Capturing moments that last a lifetime." : null}
          </p>
          <div data-fade className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href={wa} target="_blank" rel="noopener noreferrer" data-cursor="Book">
                {copy.hero.primaryCta}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="#stories" variant="outline">
              {copy.hero.secondaryCta}
            </ButtonLink>
          </div>
          <p data-fade lang="mr" className="text-[1.15rem] leading-snug text-bone/85 lg:text-right">
            {marathiLine.lines[0]}
            <br />
            {marathiLine.lines[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
