"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { SectionIntro } from "@/components/ui/SectionIntro";
import type { GalleryItem } from "@/content/women";
import { cn } from "@/lib/cn";
import { justifyRows } from "@/lib/justified-rows";
import { silk } from "@/lib/motion";

type Props = { items: GalleryItem[] };

/**
 * Women's gallery: justified rows, filterable by category. Every photograph
 * keeps its own proportions; the photographs in a row share a height and the
 * row fills the width, so the gallery always ends as a clean block with no
 * gaps (see `lib/justified-rows`). On pointer devices a small "View" disc
 * trails the cursor over the photographs; every tile opens the shared lightbox.
 */
export function EditorialGallery({ items }: Props) {
  const categories = useMemo(
    () => ["All", ...new Set(items.map((item) => item.category))],
    [items],
  );
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [hovering, setHovering] = useState(false);
  const visible = useMemo(
    () =>
      filter === "All"
        ? items
        : items.filter((item) => item.category === filter),
    [filter, items],
  );

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.5 });
  const y = useSpring(my, { stiffness: 320, damping: 30, mass: 0.5 });

  // If the route is hidden (kept alive in the background), close the viewer.
  useLayoutEffect(() => () => setOpen(null), []);

  // The rows depend on the width available. Until it has been measured (the
  // server, and the first client render) a typical desktop width is assumed.
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1320);
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const gap = width < 700 ? 12 : 20;
  const layout = useMemo(() => {
    const ratios = visible.map((item) => item.image.width / item.image.height);
    const ideal = Math.min(400, Math.max(210, width * 0.3));
    const { rows, heights } = justifyRows(ratios, width, gap, ideal);
    // A filter can leave too few photographs to fill the width at a sensible
    // height. Then the single row is held to a maximum height and centred.
    const tallest = ideal * 1.35;
    const single = rows.length === 1 && heights[0] > tallest;
    const sum = single ? rows[0].reduce((total, i) => total + ratios[i], 0) : 0;
    return {
      rows,
      ratios,
      maxWidth: single ? tallest * sum + rows[0].length * gap : undefined,
      // Share of the row each photograph takes, for the browser's choice of image file.
      share: ratios.map((ratio, i) => {
        const row = rows.find((candidate) => candidate.includes(i)) ?? [i];
        return ratio / row.reduce((total, j) => total + ratios[j], 0);
      }),
    };
  }, [visible, width, gap]);

  return (
    <section id="gallery" className="relative bg-cream-100 py-24 lg:py-32">
      <div className="shell">
        <SectionIntro
          eyebrow="Salon gallery"
          lines={["Faces, hair", <em key="r">&amp; the room.</em>]}
        >
          A look through makeup, hairstyling, grooming and the space itself.
          Select any photograph to see it larger.
        </SectionIntro>

        <div
          role="group"
          aria-label="Filter gallery"
          className="mt-12 flex flex-wrap gap-2.5"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500",
                filter === category
                  ? "border-emerald-800 bg-emerald-800 text-cream-50"
                  : "border-emerald-900/20 text-emerald-900 hover:border-gold-500 hover:text-gold-600",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div ref={frame} className="mt-12">
          {/* Tiles carry half a gap of margin on every side; this wrapper takes it back at the edges. */}
          <div style={{ margin: -gap / 2 }}>
            <div
              className="mx-auto flex flex-wrap items-start"
              style={{ maxWidth: layout.maxWidth }}
              onMouseMove={(event) => {
                mx.set(event.clientX);
                my.set(event.clientY);
              }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {/* One flat list: tiles, with a row-ending marker after the last tile of each row. */}
                {layout.rows.flatMap((row, rowIndex) => [
                  ...row.map((index) => {
                    const item = visible[index];
                    const ratio = layout.ratios[index];
                    return (
                      <motion.button
                        key={item.caption}
                        type="button"
                        layout="position"
                        onClick={() => setOpen(index)}
                        onMouseEnter={() => setHovering(true)}
                        onMouseLeave={() => setHovering(false)}
                        aria-label={`Open photograph: ${item.caption}`}
                        // Width in proportion to the photograph's shape; the shape then sets
                        // the height, which makes every tile in the row equally tall.
                        style={{
                          flexGrow: ratio,
                          flexBasis: 0,
                          aspectRatio: ratio,
                          margin: gap / 2,
                        }}
                        className="group/tile relative block min-w-0 overflow-hidden rounded-[1.1rem] text-left lg:cursor-none"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                        transition={{
                          duration: 0.9,
                          ease: silk,
                          delay: (index % 4) * 0.07,
                        }}
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes={`${Math.max(12, Math.ceil(layout.share[index] * 92))}vw`}
                          placeholder="blur"
                          className="object-cover transition-transform duration-[1400ms] ease-silk group-hover/tile:scale-[1.06]"
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-end justify-between gap-3 bg-emerald-950/85 px-4 py-3 text-cream-50 transition-transform duration-700 ease-curtain group-hover/tile:translate-y-0 group-focus-visible/tile:translate-y-0">
                          <span className="font-serif text-lg leading-tight">
                            {item.caption}
                          </span>
                          <span className="text-[0.56rem] uppercase tracking-[0.24em] text-gold-300">
                            {item.category}
                          </span>
                        </span>
                      </motion.button>
                    );
                  }),
                  // A full-width, zero-height item: ends the row.
                  rowIndex < layout.rows.length - 1 ? (
                    <span
                      key={`row-end-${rowIndex}`}
                      aria-hidden="true"
                      className="h-0 basis-full"
                    />
                  ) : null,
                ])}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Cursor companion (fine pointers only) */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      >
        <motion.span
          className="-ml-10 -mt-10 grid size-20 place-items-center rounded-full bg-gold-400 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-emerald-950"
          initial={false}
          animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
          transition={{ duration: 0.45, ease: silk }}
        >
          View
        </motion.span>
      </motion.div>

      <Lightbox items={visible} index={open} onChange={setOpen} />
    </section>
  );
}
