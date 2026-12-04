"use client";

import clsx from "clsx";
import { forwardRef } from "react";
import { menu, socials, whatsappLink } from "@/content/site";
import { SocialLink } from "@/components/brand/SocialLink";

/**
 * The sheet that grows out of the pill. PillNav owns its timeline and state;
 * this is markup only. Clip-path starts at the pill's measured rect.
 */
export const MobileMenu = forwardRef<
  HTMLDivElement,
  { id: string; active: string | null; armed: boolean; onNavigate: (href: string) => void; onBackdrop: () => void }
>(function MobileMenu({ id, active, armed, onNavigate, onBackdrop }, ref) {
  return (
    <div
      ref={ref}
      id={id}
      // No aria-modal: the close button lives in the pill, outside this sheet, and
      // aria-modal would hide it from screen readers. main and footer are inert instead.
      role="dialog"
      aria-label="Menu"
      className="invisible fixed inset-2 z-(--z-menu) flex flex-col overflow-hidden rounded-[28px] md:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onBackdrop();
      }}
    >
      <div className="glass absolute inset-0 rounded-[28px]" aria-hidden />
      <nav aria-label="Chapters" className="relative flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-7 pt-20 pb-4">
        <ol className="grid">
          {menu.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href} data-menu-link>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className="flex min-h-11 items-baseline gap-4 py-0.5"
                >
                  <span lang="mr" aria-hidden className={clsx("w-7 text-lg", isActive ? "text-haldi" : "text-smoke")}>
                    {item.numeral}
                  </span>
                  <span className={clsx("display text-[clamp(1.6rem,7.6vw,2.4rem)] leading-[1.1] font-[260]", isActive ? "text-bone" : "text-bone/75")}>
                    {item.label}
                  </span>
                  {isActive && <span aria-hidden className="ml-auto h-px w-8 self-center bg-haldi" />}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
      <div data-menu-link className="relative flex items-center justify-between gap-4 px-7 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <a
          href={whatsappLink("Hi Stories By Krishna! I'd like to check your availability.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-full bg-sindoor px-5 text-[0.95rem] font-medium text-bone active:scale-[0.97] forced-colors:border"
        >
          Book a date
        </a>
        {/* Logos load on first open: the closed sheet is invisible but still in the viewport. */}
        <div className="flex gap-2">
          {armed
            ? socials.filter((s) => s.enabled).map((s) => <SocialLink key={s.name} social={s} />)
            : null}
        </div>
      </div>
    </div>
  );
});
