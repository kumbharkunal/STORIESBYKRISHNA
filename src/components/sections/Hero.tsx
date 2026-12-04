"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { useMotion } from "@/lib/motion";
import { DevelopImage } from "@/components/motion/DevelopImage";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { brand, copy, marathiLine, whatsappLink } from "@/content/site";

const CENTRE_SIZES = "(min-width: 1024px) min(34vw, 520px), calc(100vw - 2.5rem)";
const SIDE_SIZES = "(min-width: 1024px) min(22vw, 340px), 1px";
const i = (n: number) => ({ ["--i" as string]: n }) as CSSProperties;

/**
 * The entrance (title chars rising from a mask, side prints clipping in, text fading up,
 * the centre print developing) is CSS keyed to the preloader (globals.css), so it plays
 * without JavaScript. GSAP, loaded lazily, adds the parallax and the phone print cycle.
 */
export function Hero({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  // The phone cycle's prints are only fetched once GSAP (which runs the cycle) is here.
  const [cycle, setCycle] = useState(false);

  useMotion(root, ({ gsap, MQ }) => {
    const mm = gsap.matchMedia();
    mm.add({ desktop: MQ.desktop, touch: MQ.touch, fine: MQ.fine }, (ctx) => {
      const { desktop, touch, fine } = ctx.conditions as Record<string, boolean>;
      const el = root.current!;

      // Scrubbed scroll parallax on the inner wrappers (never on the mouse layers).
      const speeds = desktop ? [-14, -6, -20] : [-6];
      el.querySelectorAll<HTMLElement>("[data-scroll]").forEach((node, k) => {
        gsap.to(node, {
          yPercent: speeds[k] ?? -6,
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

      // Phones: every 5 s the next print wipes up over the last (no double exposure),
      // cycling back to the developed hero frame; paused offscreen.
      let stopCycle: (() => void) | undefined;
      if (touch) {
        setCycle(true);
        const slides = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-slide]"));
        let at = 0;
        let call: gsap.core.Tween | undefined;
        const step = () => {
          const next = (at + 1) % (slides.length + 1); // 0 = the developed hero frame
          if (next === 0) {
            const top = slides[slides.length - 1];
            gsap.to(top, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.2,
              ease: "inOutQuart",
              onComplete: () => slides.forEach((s) => gsap.set(s, { autoAlpha: 0, clipPath: "inset(0% 0% 0% 0%)" })),
            });
          } else {
            gsap.fromTo(
              slides[next - 1],
              { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "inOutQuart" },
            );
          }
          at = next;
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
        removeMove?.();
        stopCycle?.();
      };
    });
  });

  const wa = whatsappLink("Hi Stories By Krishna! I'd like to check your availability for my wedding date.");

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="grain relative isolate flex min-h-svh flex-col overflow-clip px-gutter pt-24 pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Corner dateline (deliberately not a kicker above the title) */}
      <p data-intro="fade" style={i(0)} className="caption relative z-30 max-w-[22rem] text-smoke lg:absolute lg:top-28 lg:left-gutter">
        {copy.hero.dateline}
      </p>

      <div className="relative mt-5 flex flex-1 flex-col lg:mt-0">
        <div className="relative mx-auto w-full max-w-[1440px] flex-1 lg:min-h-[640px]">
          {/* left print */}
          <div className="absolute bottom-[6%] left-[4%] z-0 hidden w-[min(22vw,340px)] lg:block" data-depth="0.6">
            <div data-scroll>
              <div data-intro="side" style={i(0)} className="aspect-[4/5] overflow-hidden bg-ink-2">
                <Image
                  src={images["ig-02"].src}
                  width={images["ig-02"].width}
                  height={images["ig-02"].height}
                  alt={images["ig-02"].alt}
                  sizes={SIDE_SIZES}
                  style={{ backgroundColor: images["ig-02"].tone }}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* centre print: the LCP image, shared by both breakpoints */}
          <div className="relative z-20 mx-auto w-full max-w-[calc(74svh*0.8)] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[min(34vw,520px)] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-[46%]">
            <div data-depth="1">
              <div data-scroll className="relative">
                <DevelopImage image={images["ig-01"]} sizes={CENTRE_SIZES} className="aspect-[4/5]" />
                {/* phone print cycle (fetched once the cycle can run; never on desktop) */}
                {(["ig-04", "ig-03"] as const).map((id) => (
                  <div key={id} data-slide className="invisible absolute inset-0 opacity-0 lg:hidden">
                    {cycle ? (
                      <Image
                        src={images[id].src}
                        width={images[id].width}
                        height={images[id].height}
                        alt=""
                        sizes="calc(100vw - 2.5rem)"
                        fetchPriority="low"
                        style={{ backgroundColor: images[id].tone }}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                ))}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/85 to-transparent lg:hidden" />
              </div>
            </div>
          </div>

          {/* right print */}
          <div className="absolute top-[6%] right-[4%] z-0 hidden w-[min(22vw,340px)] lg:block" data-depth="0.8">
            <div data-scroll>
              <div data-intro="side" style={i(1)} className="aspect-[4/5] overflow-hidden bg-ink-2">
                <Image
                  src={images["ig-03"].src}
                  width={images["ig-03"].width}
                  height={images["ig-03"].height}
                  alt={images["ig-03"].alt}
                  sizes={SIDE_SIZES}
                  style={{ backgroundColor: images["ig-03"].tone }}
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
            <span aria-hidden className="display inline-block overflow-hidden whitespace-nowrap pt-[0.06em] pb-[0.12em] align-top text-[clamp(4.5rem,22vw,7rem)] leading-[0.82] font-[160] tracking-[-0.03em] lg:text-display-2xl lg:font-[130]">
              {/* Each letter is generated content (data-ch), so the heading's own text is the
                  plain phrase below, not "S t o r i e s" plus the phrase. */}
              {Array.from(copy.hero.title).map((ch, k) => (
                <span key={k} data-intro="char" data-ch={ch} style={i(k)} className="inline-block before:content-[attr(data-ch)]" />
              ))}
            </span>
            <span className="sr-only">
              {copy.hero.title} {copy.hero.byline}, {brand.region}
            </span>
          </h1>

          {/* Byline: right of the centre print on desktop, under the masthead on phones */}
          <p
            data-intro="fade"
            style={i(1)}
            aria-hidden
            className="pointer-events-none relative z-30 mt-3 px-1 font-display-italic text-[1.05rem] text-bone/85 italic lg:absolute lg:top-[calc(52%+min(8vw,130px))] lg:left-[calc(50%+min(17vw,260px)+1.25rem)] lg:mt-0 lg:px-0 lg:text-[1.35rem]"
          >
            {copy.hero.byline}
          </p>
        </div>

        {/* Bottom row: bio, CTAs, Marathi line */}
        <div className="relative z-30 mt-6 grid gap-6 lg:mt-0 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          <p data-intro="fade" style={i(2)} className="max-w-[26ch] text-lead text-bone/90">
            {brand.bio}
          </p>
          <div data-intro="fade" style={i(3)} className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href={wa} target="_blank" rel="noopener noreferrer">
                {copy.hero.primaryCta}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="#stories" variant="outline">
              {copy.hero.secondaryCta}
            </ButtonLink>
          </div>
          <p data-intro="fade" style={i(4)} lang="mr" className="text-[1.15rem] leading-snug text-bone/85 lg:text-right">
            {marathiLine.lines[0]}
            <br />
            {marathiLine.lines[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
