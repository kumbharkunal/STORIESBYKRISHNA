"use client";

import clsx from "clsx";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { loadMotion, scheduleMotion } from "@/lib/motion";
import { scrollToTarget, startScroll, stopScroll, useLenis } from "@/lib/scroll";
import { chapters, nav, whatsappLink } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";

// Every chapter, so the menu always marks where you are; the desktop indicator hides
// in the chapters that have no link of their own (How it works, Gallery, On Instagram).
const SECTIONS = chapters.map((c) => c.id);
type Phase = "closed" | "opening" | "open" | "closing";

export function PillNav() {
  const pill = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const pendingTarget = useRef<string | null>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [past, setPast] = useState(false);
  const [indicator, setIndicator] = useState<string | null>(null);
  // The link under the pointer or keyboard focus; the indicator follows it, then returns to the chapter in view.
  const [pointed, setPointed] = useState<string | null>(null);
  // The sheet's social logos are only fetched once someone opens the menu.
  const [armed, setArmed] = useState(false);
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

  // Sliding indicator: one highlight layer, windowed with clip-path (cheaper than layout animation).
  const target = pointed ?? active;
  useLayoutEffect(() => {
    const measure = () => {
      const ul = list.current;
      const link = ul?.querySelector<HTMLElement>(`a[href="#${target}"]`);
      if (!ul || !link) return setIndicator(null);
      // Measured on the li: the link's own offsetParent is its (relative) li, not the list.
      const left = link.parentElement!.offsetLeft;
      const right = ul.clientWidth - (left + link.offsetWidth);
      setIndicator(`inset(0px ${right}px 0px ${left}px round 999px)`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  // Hide on scroll down, return on scroll up (Lenis direction); always visible near the top.
  useEffect(() => {
    if (!lenis) return;
    const onScroll = () => {
      if (phase !== "closed") return;
      setPast(lenis.scroll > window.innerHeight * 0.8);
      if (lenis.scroll < 120) setHidden(false);
      else if (lenis.direction === 1) setHidden(true);
      else if (lenis.direction === -1) setHidden(false);
    };
    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis, phase]);

  const lock = useCallback((on: boolean) => {
    const html = document.documentElement;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    if (on) {
      // Where a classic scrollbar takes up width, hold its gutter while overflow is hidden,
      // so the page doesn't shift sideways. Overlay or hidden scrollbars take none.
      const bar = window.innerWidth - html.clientWidth;
      stopScroll();
      if (bar > 0) html.style.scrollbarGutter = "stable";
      html.style.overflow = "hidden";
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
    } else {
      startScroll();
      html.style.overflow = "";
      html.style.scrollbarGutter = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    }
  }, []);

  const openMenu = useCallback(async () => {
    if (phase !== "closed") return; // ignore taps mid-transition
    setPhase("opening");
    setArmed(true);
    lock(true);
    history.pushState({ sbkMenu: true }, "");
    const { gsap } = await loadMotion();
    const s = sheet.current!;
    const p = pill.current!;
    const sr = s.getBoundingClientRect();
    const pr = p.getBoundingClientRect();
    const from = `inset(${pr.top - sr.top}px ${sr.right - pr.right}px ${sr.bottom - pr.bottom}px ${pr.left - sr.left}px round 999px)`;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tl.current?.kill();
    const t = gsap.timeline({
      paused: true,
      onComplete: () => setPhase("open"),
    });
    t.set(s, { visibility: "visible" })
      .fromTo(s, { clipPath: from }, { clipPath: "inset(0px 0px 0px 0px round 28px)", duration: reduce ? 0.01 : 0.6, ease: "drawer" })
      .fromTo(
        s.querySelectorAll("[data-menu-link]"),
        { autoAlpha: 0, y: reduce ? 0 : 18 },
        { autoAlpha: 1, y: 0, duration: reduce ? 0.2 : 0.45, ease: "outQuint", stagger: { each: 0.05, ease: "power2.out" } },
        reduce ? 0 : 0.12,
      )
      // Focus moves in as soon as the first link is showing, not when the last one lands
      // (about 1.1 s): a keyboard or screen-reader user isn't left on the button meanwhile.
      // (Callbacks also fire on the reversed close, hence the check.)
      .call(() => !t.reversed() && sheet.current?.querySelector<HTMLElement>("a")?.focus(), undefined, reduce ? 0.02 : 0.2);
    tl.current = t;
    t.play(0);
  }, [phase, lock]);

  const closeMenu = useCallback(
    (fromPopstate = false) => {
      if (phase !== "open" && phase !== "opening") return;
      setPhase("closing");
      const t = tl.current;
      const done = () => {
        if (sheet.current) sheet.current.style.visibility = "hidden";
        setPhase("closed");
        lock(false);
        button.current?.focus();
        const target = pendingTarget.current;
        pendingTarget.current = null;
        const el = target ? document.querySelector<HTMLElement>(target) : null;
        if (el) scrollToTarget(el, { offset: -16 });
      };
      if (!fromPopstate && history.state?.sbkMenu) history.back();
      if (t) {
        t.eventCallback("onReverseComplete", done);
        t.timeScale(1.5).reverse(); // exits faster than entrances
      } else done();
    },
    [phase, lock],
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
      const nodes = [button.current, ...Array.from(sheet.current?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        Boolean,
      ) as HTMLElement[];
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

  useEffect(() => scheduleMotion(), []);

  const wa = whatsappLink("Hi Stories By Krishna! I'd like to check your availability for my date.");

  return (
    <header>
      <div
        ref={pill}
        onFocus={() => setHidden(false)}
        className={clsx(
          open ? "z-[75]" : "z-(--z-nav)",
          "fixed left-1/2 flex h-[54px] w-[min(720px,calc(100vw-24px))] items-center justify-between rounded-full pr-1.5 pl-5",
          "top-[max(12px,env(safe-area-inset-top))] transition-[translate,background-color,border-color,box-shadow] duration-[450ms] ease-(--ease-out-expo)",
          "-translate-x-1/2",
          hidden && !open ? "-translate-y-[140%]" : "translate-y-0",
          open ? "border border-transparent bg-transparent" : "glass",
          past && !open && "shadow-[0_14px_40px_-18px_rgb(0_0_0/0.8)]",
        )}
      >
        <a href="#top" aria-label="Stories By Krishna, back to top" className="link-line flex min-h-11 items-center rounded-full [--line-at:6px]">
          <Wordmark decorative className="h-[24px] w-auto text-bone" />
        </a>

        {/* Desktop links with the sliding indicator */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul
            ref={list}
            className="relative flex items-center gap-1"
            onPointerLeave={() => setPointed(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPointed(null);
            }}
          >
            <span
              aria-hidden
              className={clsx(
                "pointer-events-none absolute inset-0 rounded-full bg-bone/10 transition-[clip-path,opacity] duration-[350ms] ease-(--ease-out-quint)",
                indicator ? "opacity-100" : "opacity-0",
              )}
              style={{ clipPath: indicator ?? undefined }}
            />
            {nav.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(id)}
                    onFocus={() => setPointed(id)}
                    className={clsx(
                      "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9rem] transition-colors duration-200",
                      isActive || pointed === id ? "text-bone" : "text-bone/70",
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
              <ButtonLink href={wa} target="_blank" rel="noopener noreferrer" size="nav">
                Book a date
              </ButtonLink>
            </Magnetic>
          </span>
          <span className="md:hidden">
            <MenuButton ref={button} open={open} controls="mobile-menu" onClick={() => (open ? closeMenu() : void openMenu())} />
          </span>
        </div>
      </div>

      <MobileMenu
        ref={sheet}
        id="mobile-menu"
        active={active}
        armed={armed}
        onBackdrop={() => closeMenu()}
        onNavigate={(href) => {
          pendingTarget.current = href;
          closeMenu();
        }}
      />
    </header>
  );
}
