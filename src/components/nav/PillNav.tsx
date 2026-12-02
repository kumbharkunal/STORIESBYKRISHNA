"use client";

import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { LazyMotion, m } from "motion/react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { nav, whatsappLink } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Magnetic } from "@/components/motion/Magnetic";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";

const loadFeatures = () => import("@/lib/motion-features").then((r) => r.default);
const SECTIONS = ["story", "stories", "services", "films", "about", "contact"];
type Phase = "closed" | "opening" | "open" | "closing";

export function PillNav() {
  const pill = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const pendingTarget = useRef<string | null>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [past, setPast] = useState(false);
  const lenis = useLenis();
  const open = phase === "open" || phase === "opening";

  // Which section is in view (drives the indicator and the menu's current chapter).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -55% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Hide on scroll down, return on scroll up (Lenis direction); always visible near the top.
  useLenis(
    (l) => {
      if (phase !== "closed") return;
      setPast(l.scroll > window.innerHeight * 0.8);
      if (l.scroll < 120) setHidden(false);
      else if (l.direction === 1) setHidden(true);
      else if (l.direction === -1) setHidden(false);
    },
    [phase],
  );

  useGSAP(() => {
    if (!pill.current) return;
    gsap.to(pill.current, { yPercent: hidden && !open ? -140 : 0, duration: 0.45, ease: "outExpo" });
  }, [hidden, open]);

  // The sheet timeline: clip-path from the pill's rect to the full sheet.
  const buildTimeline = useCallback(() => {
    const s = sheet.current!;
    const p = pill.current!;
    const sr = s.getBoundingClientRect();
    const pr = p.getBoundingClientRect();
    const from = `inset(${pr.top - sr.top}px ${sr.right - pr.right}px ${sr.bottom - pr.bottom}px ${pr.left - sr.left}px round 999px)`;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = gsap.timeline({ paused: true });
    t.set(s, { visibility: "visible" })
      .fromTo(s, { clipPath: from }, { clipPath: "inset(0px 0px 0px 0px round 28px)", duration: reduce ? 0.01 : 0.6, ease: "drawer" })
      .fromTo(
        s.querySelectorAll("[data-menu-link]"),
        { autoAlpha: 0, y: reduce ? 0 : 18 },
        { autoAlpha: 1, y: 0, duration: reduce ? 0.2 : 0.45, ease: "outQuint", stagger: { each: 0.05, ease: "power2.out" } },
        reduce ? 0 : 0.12,
      );
    return t;
  }, []);

  const lock = useCallback(
    (on: boolean) => {
      const html = document.documentElement;
      const main = document.querySelector("main");
      const footer = document.querySelector("footer");
      if (on) {
        lenis?.stop();
        html.style.overflow = "hidden";
        main?.setAttribute("inert", "");
        footer?.setAttribute("inert", "");
      } else {
        lenis?.start();
        html.style.overflow = "";
        main?.removeAttribute("inert");
        footer?.removeAttribute("inert");
      }
    },
    [lenis],
  );

  const openMenu = useCallback(() => {
    if (phase !== "closed") return; // ignore taps mid-transition
    setPhase("opening");
    lock(true);
    history.pushState({ sbkMenu: true }, "");
    tl.current?.kill();
    const t = buildTimeline();
    tl.current = t;
    t.eventCallback("onComplete", () => {
      setPhase("open");
      sheet.current?.querySelector<HTMLElement>("a")?.focus();
    });
    t.timeScale(1).play(0);
  }, [phase, lock, buildTimeline]);

  const closeMenu = useCallback(
    (fromPopstate = false) => {
      if (phase !== "open" && phase !== "opening") return;
      setPhase("closing");
      const t = tl.current;
      const done = () => {
        gsap.set(sheet.current, { visibility: "hidden" });
        setPhase("closed");
        lock(false);
        button.current?.focus();
        const target = pendingTarget.current;
        pendingTarget.current = null;
        if (target) {
          const el = document.querySelector<HTMLElement>(target);
          if (el) {
            if (lenis) lenis.scrollTo(el, { offset: -16 });
            else el.scrollIntoView();
          }
        }
      };
      if (!fromPopstate && history.state?.sbkMenu) history.back();
      if (t) {
        t.eventCallback("onReverseComplete", done);
        t.timeScale(1.5).reverse(); // exits faster than entrances
      } else done();
    },
    [phase, lock, lenis],
  );

  // Back gesture closes the menu.
  useEffect(() => {
    const onPop = () => {
      if (phase === "open" || phase === "opening") closeMenu(true);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [phase, closeMenu]);

  // Esc closes; Tab stays inside the button + sheet while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
      if (e.key !== "Tab") return;
      const nodes = [
        button.current,
        ...Array.from(sheet.current?.querySelectorAll<HTMLElement>("a, button") ?? []),
      ].filter(Boolean) as HTMLElement[];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  // Close if resized up to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => mq.matches && closeMenu();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [closeMenu]);

  const wa = whatsappLink("Hi Stories By Krishna! I'd like to check your availability for my date.");

  return (
    <LazyMotion features={loadFeatures} strict>
      <header>
        <div
          ref={pill}
          onFocus={() => setHidden(false)}
          className={clsx(
            open ? "z-[75]" : "z-(--z-nav)",
            "fixed left-1/2 flex h-[54px] w-[min(720px,calc(100vw-24px))] -translate-x-1/2 items-center justify-between rounded-full pr-1.5 pl-5",
            "top-[max(12px,env(safe-area-inset-top))] transition-[background-color,border-color,box-shadow] duration-300",
            open ? "border border-transparent bg-transparent" : "glass",
            past && !open && "shadow-[0_14px_40px_-18px_rgb(0_0_0/0.8)]",
          )}
        >
          <a href="#top" aria-label="Stories By Krishna, back to top" className="flex min-h-11 items-center">
            <Wordmark decorative className="h-[24px] w-auto text-bone" />
          </a>

          {/* Desktop links with the sliding indicator */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href} className="relative">
                    {isActive && (
                      <m.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-bone/10"
                        transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                        aria-hidden
                      />
                    )}
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={clsx(
                        "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9rem] transition-colors duration-200",
                        isActive ? "text-bone" : "text-bone/70 hover:text-bone",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <span className="hidden md:inline-flex">
              <Magnetic>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center rounded-full bg-sindoor px-4 text-[0.9rem] font-medium text-bone transition-transform active:scale-[0.97]"
                >
                  Book a date
                </a>
              </Magnetic>
            </span>
            <span className="md:hidden">
              <MenuButton ref={button} open={open} controls="mobile-menu" onClick={() => (open ? closeMenu() : openMenu())} />
            </span>
          </div>
        </div>

        <MobileMenu
          ref={sheet}
          id="mobile-menu"
          active={active}
          onBackdrop={() => closeMenu()}
          onNavigate={(href) => {
            pendingTarget.current = href;
            closeMenu();
          }}
        />
      </header>
    </LazyMotion>
  );
}
