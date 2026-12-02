"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUp } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images, type SiteImage } from "@/content/images.generated";
import { contact, copy, nav, socials } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { SocialLink } from "@/components/brand/SocialLink";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const silk = (images as Record<string, SiteImage>)["ai-paithani-silk"];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          root.current!.querySelector("[data-mark]"),
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom bottom", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>("#top a, #top button")?.focus({ preventScroll: true });
  };

  return (
    <footer ref={root} className="grain relative isolate overflow-clip border-t border-line px-gutter pt-section pb-[max(2rem,env(safe-area-inset-bottom))]">
      {silk ? (
        <Image src={silk.src} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover opacity-30" />
      ) : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink/40" />

      <div className="mx-auto max-w-[1440px]">
        <p className="display max-w-[18ch] text-h2 font-[260] text-bone">{copy.footer.line}</p>

        <div data-mark className="mt-14 lg:mt-20">
          <Wordmark title="Stories By Krishna" className="h-auto w-full text-bone" />
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <p className="caption text-smoke">Explore</p>
            <ul className="mt-4 grid gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-flex min-h-11 items-center text-bone/85 hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="caption text-smoke">Follow</p>
            <div className="mt-4 flex gap-2">
              {socials
                .filter((s) => s.enabled)
                .map((s) => (
                  <SocialLink key={s.name} social={s} />
                ))}
            </div>
          </div>
          <div>
            <p className="caption text-smoke">Contact</p>
            <ul className="mt-4 grid gap-1">
              <li>
                <a href={contact.tel} className="tabular inline-flex min-h-11 items-center text-bone/85 hover:text-bone">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={contact.instagramDm} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-bone/85 hover:text-bone">
                  Message on Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-smoke">{copy.footer.smallPrint}</p>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/25 px-4 text-sm text-bone/85 transition-colors hover:border-bone/60"
          >
            <ArrowUp aria-hidden weight="light" className="size-4" />
            {copy.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
