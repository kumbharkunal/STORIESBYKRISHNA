"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import { startScroll, stopScroll } from "@/lib/scroll";
import type { SiteImage } from "@/content/images.generated";
import { deva } from "@/lib/numerals";

export type LightboxItem = { image: SiteImage; caption: string };

/**
 * Native <dialog>: focus is trapped and the page goes inert while it's open; Esc closes.
 * Arrow keys and horizontal swipes move between photos. Lenis is paused while open.
 */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const figure = useRef<HTMLElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      stopScroll();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // WAAPI: two small one-shot fades, no need to wait for GSAP.
      d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduce ? 200 : 350, easing: "cubic-bezier(0.22,1,0.36,1)" });
      if (!reduce)
        figure.current?.animate([{ transform: "scale(0.96)" }, { transform: "scale(1)" }], {
          duration: 500,
          easing: "cubic-bezier(0.16,1,0.3,1)",
        });
    } else if (!open && d.open) {
      d.close();
      startScroll();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex(((index ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, items.length, onIndex]);

  // Swipe on touch.
  const start = useRef<{ x: number; y: number } | null>(null);

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-label="Photo viewer"
      className="fixed inset-0 z-(--z-lightbox) m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-bone backdrop:bg-ink/80"
      onPointerDown={(e) => (start.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        if (!start.current || index === null) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) onIndex((index + (dx < 0 ? 1 : -1) + items.length) % items.length);
      }}
    >
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 lg:px-8">
            <span className="text-sm text-smoke">
              <span lang="mr" aria-hidden>
                {deva((index ?? 0) + 1)} / {deva(items.length)}
              </span>
              <span className="sr-only">
                Photo {(index ?? 0) + 1} of {items.length}
              </span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="grid size-11 place-items-center rounded-full border border-bone/20 hover:border-bone/60"
              aria-label="Close photo viewer"
            >
              <X weight="light" className="size-5" aria-hidden />
            </button>
          </div>
          <figure ref={figure} className="relative mx-auto flex min-h-0 w-full flex-1 flex-col items-center justify-center px-4 lg:px-24">
            <div className="relative h-full max-h-[78dvh] w-full">
              <Image
                key={item.image.src}
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="100vw"
                style={{ backgroundColor: item.image.tone }}
                className="object-contain"
              />
            </div>
            <figcaption className="caption mt-4 text-center text-bone/80">{item.caption}</figcaption>
          </figure>
          <div className="flex justify-center gap-3 pb-6">
            <button
              type="button"
              onClick={() => onIndex(((index ?? 0) - 1 + items.length) % items.length)}
              className="grid size-11 place-items-center rounded-full border border-bone/20 hover:border-bone/60"
              aria-label="Previous photo"
            >
              <ArrowLeft weight="light" className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onIndex(((index ?? 0) + 1) % items.length)}
              className="grid size-11 place-items-center rounded-full border border-bone/20 hover:border-bone/60"
              aria-label="Next photo"
            >
              <ArrowRight weight="light" className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
