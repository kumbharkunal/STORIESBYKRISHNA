"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUp } from "@phosphor-icons/react";
import { useMotion } from "@/lib/motion";
import { scrollToTarget } from "@/lib/scroll";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { contact, copy, nav, socials } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { SocialLink } from "@/components/brand/SocialLink";
import { Button } from "@/components/ui/Button";

export function Footer({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const root = useRef<HTMLElement>(null);
  const silk = images["ai-paithani-silk"];

  // The end card: the logo draws in line by line, once, the way it does on the curtain.
  useMotion(root, ({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const mark = root.current!.querySelector("[data-mark]")!;
      gsap.fromTo(
        mark.querySelectorAll("[data-line]"),
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "outQuint",
          stagger: 0.14,
          scrollTrigger: { trigger: mark, start: "top 90%", once: true },
        },
      );
    });
  });

  const toTop = () => {
    scrollToTarget(0, { duration: 1.6 });
    document.querySelector<HTMLElement>("#top a, #top button")?.focus({ preventScroll: true });
  };

  return (
    <footer ref={root} className="grain relative isolate overflow-clip border-t border-line px-gutter pt-section pb-[max(2rem,env(safe-area-inset-bottom))]">
      {silk ? (
        <Image src={silk.src} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover opacity-30" />
      ) : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink/40" />

      <div className="mx-auto max-w-[1440px]">
        {/* End card: their logo tile with one small line under it, like their photo overlays. */}
        <div className="flex flex-col items-center text-center">
          <div data-mark className="w-[min(70vw,500px)]">
            <Wordmark title="Stories By Krishna" className="h-auto w-full text-bone" />
          </div>
          <p className="display mt-6 text-[clamp(1.25rem,2.2vw,1.75rem)] font-[300] text-bone/85 lg:mt-8">{copy.footer.line}</p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <p className="caption text-smoke">Explore</p>
            <ul className="mt-4 grid gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-line inline-flex min-h-11 items-center text-bone/85 hover:text-bone">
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
                <a href={contact.tel} className="link-line tabular inline-flex min-h-11 items-center text-bone/85 hover:text-bone">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramDm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line inline-flex min-h-11 items-center text-bone/85 hover:text-bone"
                >
                  Message on Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-smoke">{copy.footer.smallPrint}</p>
          <Button type="button" variant="outline" size="sm" onClick={toTop}>
            <ArrowUp aria-hidden weight="light" className="size-4" />
            {copy.footer.backToTop}
          </Button>
        </div>
      </div>
    </footer>
  );
}
