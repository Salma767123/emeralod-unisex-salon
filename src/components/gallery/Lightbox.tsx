"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GalleryItem } from "@/content/women";
import { cn } from "@/lib/cn";
import { curtain, silk } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

/**
 * How wide a photograph is actually drawn: it is fitted inside the viewer, so a
 * portrait is far narrower than the screen. Telling the browser the real width
 * makes it fetch a much smaller file, which is most of the wait between photos.
 */
const sizesFor = (item: GalleryItem) =>
  `min(92vw, ${Math.ceil((78 * item.image.width) / item.image.height)}vh)`;

type Props = {
  items: GalleryItem[];
  /** Index of the open photograph, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
};

/**
 * Full-screen viewer shared by both galleries.
 * Keyboard: ←/→ to move, Esc to close, Tab stays inside the dialog.
 * Touch: swipe sideways. Focus returns to the thumbnail that opened it.
 */
export function Lightbox({ items, index, onChange }: Props) {
  const open = index !== null;
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState(1);

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDirection(delta);
      onChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    lockScroll();
    dialog.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      unlockScroll();
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "Tab") {
        const focusable = dialog.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onChange, step]);

  if (typeof document === "undefined") return null;
  const item = index !== null ? items[index] : null;
  // The photographs either side, fetched ahead so stepping to them is instant.
  const neighbours =
    index === null
      ? []
      : [...new Set([1, -1].map((delta) => (index + delta + items.length) % items.length))].filter(
          (other) => other !== index,
        );

  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery — ${item.caption}`}
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col bg-emerald-950/97 text-cream-50 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: silk }}
        >
          <div className="flex items-center justify-between px-5 py-4 lg:px-10 lg:py-6">
            <p className="font-serif text-xl italic text-gold-300">
              {String(index + 1).padStart(2, "0")}
              <span className="text-cream-50/40"> / {String(items.length).padStart(2, "0")}</span>
            </p>
            <button
              type="button"
              data-close
              onClick={() => onChange(null)}
              className="group/x flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.26em]"
            >
              Close
              <span className="relative grid size-10 place-items-center rounded-full border border-cream-50/30 transition-colors duration-500 group-hover/x:border-gold-400 group-hover/x:bg-gold-400 group-hover/x:text-emerald-950">
                <span className="absolute h-px w-4 rotate-45 bg-current" />
                <span className="absolute h-px w-4 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <div className="relative min-h-0 flex-1" onClick={() => onChange(null)}>
            <div aria-hidden="true" className="invisible absolute size-0 overflow-hidden">
              {neighbours.map((other) => (
                <Image
                  key={items[other].caption}
                  src={items[other].image}
                  alt=""
                  sizes={sizesFor(items[other])}
                  quality={85}
                  loading="eager"
                />
              ))}
            </div>

            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                className="absolute inset-0 px-4 lg:px-28"
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir * 70, scale: 0.97 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (dir: number) => ({ opacity: 0, x: dir * -70, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.65, ease: curtain }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) step(1);
                  if (info.offset.x > 70) step(-1);
                }}
              >
                <div className="relative size-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={sizesFor(item)}
                    quality={85}
                    loading="eager"
                    placeholder="blur"
                    draggable={false}
                    className="pointer-events-none select-none"
                    // In `style`, not a class: next/image reads it to give the blurred
                    // placeholder the photograph's own shape instead of filling the screen.
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {[-1, 1].map((delta) => (
              <button
                key={delta}
                type="button"
                aria-label={delta < 0 ? "Previous photograph" : "Next photograph"}
                onClick={(event) => {
                  event.stopPropagation();
                  step(delta);
                }}
                className={cn(
                  "absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 place-items-center rounded-full border border-cream-50/25 transition-colors duration-500 hover:border-gold-400 hover:bg-gold-400 hover:text-emerald-950 lg:grid",
                  delta < 0 ? "left-8" : "right-8",
                )}
              >
                <svg viewBox="0 0 16 16" className={cn("size-4", delta < 0 && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </button>
            ))}
          </div>

          <div className="flex items-end justify-between gap-6 px-5 py-5 lg:px-10 lg:py-7">
            <div>
              <p className="eyebrow text-gold-300">{item.category}</p>
              <p className="mt-1 font-serif text-2xl lg:text-3xl">{item.caption}</p>
            </div>
            <div className="flex gap-2 lg:hidden">
              {[-1, 1].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  aria-label={delta < 0 ? "Previous photograph" : "Next photograph"}
                  onClick={() => step(delta)}
                  className="grid size-12 place-items-center rounded-full border border-cream-50/30"
                >
                  <svg viewBox="0 0 16 16" className={cn("size-4", delta < 0 && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </button>
              ))}
            </div>
            <p className="hidden text-[0.65rem] uppercase tracking-[0.24em] text-cream-50/40 lg:block">
              ← → to browse · Esc to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
