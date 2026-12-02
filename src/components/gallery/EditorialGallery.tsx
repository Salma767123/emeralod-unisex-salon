"use client";

import Image, { type StaticImageData } from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import type { GalleryItem } from "@/content/women";
import { cn } from "@/lib/cn";
import { justifyRows } from "@/lib/justified-rows";
import { back, curtain, inView, silk } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Props = { items: GalleryItem[] };

/**
 * A tile's photograph. It drifts a little inside its frame as the page scrolls,
 * and when the tile first comes into view it settles back from a closer crop.
 */
function TileImage({
  src,
  alt,
  sizes,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, (value) =>
    reduce ? "0%" : `${(value - 0.5) * 9}%`,
  );

  return (
    <span ref={ref} className="absolute inset-0 block">
      {/* Taller than the frame by the distance it drifts, so no edge ever shows. */}
      <motion.span
        style={{ y }}
        className="absolute -inset-y-[5%] inset-x-0 block"
      >
        <motion.span
          className="absolute inset-0 block"
          variants={{
            hidden: { scale: 1.28 },
            show: { scale: 1, transition: { duration: 1.6, ease: silk } },
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            placeholder="blur"
            className="object-cover transition-transform duration-[1400ms] ease-silk group-hover/tile:scale-[1.07]"
          />
        </motion.span>
      </motion.span>
    </span>
  );
}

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
  const reduce = useReducedMotion();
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
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <Tag tone="gold">Salon gallery</Tag>
            </Reveal>
            <SplitText
              as="h2"
              spread={0.5}
              className="display mt-6 text-[clamp(2rem,3.8vw,3.6rem)]"
              lines={[
                ["Faces, hair"],
                [{ text: "& the room.", className: "italic text-gold-600" }],
              ]}
            />
          </div>
          <motion.p
            className="max-w-md text-[1.06rem] leading-relaxed lg:col-span-4 lg:pb-3"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 0.75, x: 0 }}
            viewport={inView}
            transition={{ duration: 1.1, ease: silk, delay: 0.25 }}
          >
            A look through makeup, hairstyling, grooming and the space itself.
            Select any photograph to see it larger.
          </motion.p>
        </div>

        <motion.div
          role="group"
          aria-label="Filter gallery"
          className="mt-12 flex flex-wrap gap-2.5"
          initial="hidden"
          whileInView="show"
          viewport={inView}
          transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.7 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.6, ease: back },
                },
              }}
              whileTap={{ scale: 0.94 }}
              className={cn(
                "relative rounded-full border px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500",
                filter === category
                  ? "border-emerald-800 text-cream-50"
                  : "border-emerald-900/20 text-emerald-900 hover:border-gold-500 hover:text-gold-600",
              )}
            >
              {/* One pill for the chosen filter: it slides from the old one to the new. */}
              {filter === category && (
                <motion.span
                  layoutId="gallery-filter"
                  aria-hidden="true"
                  className="absolute -inset-px rounded-full bg-emerald-800"
                  transition={{ duration: 0.6, ease: curtain }}
                />
              )}
              <span className="relative">{category}</span>
            </motion.button>
          ))}
        </motion.div>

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
              <AnimatePresence mode="popLayout">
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
                        initial="hidden"
                        whileInView="show"
                        exit={{ opacity: 0, scale: 0.94 }}
                        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                        // Tiles in a row arrive one after another, left to right.
                        transition={{
                          delayChildren: row.indexOf(index) * 0.13,
                        }}
                      >
                        {/* The mask that opens from the bottom. The tile itself is never
                            clipped, so it can still be detected coming into view. */}
                        <motion.span
                          className="absolute inset-0 block overflow-hidden rounded-[1.1rem]"
                          variants={{
                            hidden: reduce
                              ? { opacity: 0 }
                              : {
                                  clipPath: "inset(100% 0% 0% 0% round 18px)",
                                  y: 60,
                                  opacity: 0,
                                },
                            // The first render happens before the motion preference is
                            // known, so this has to undo the mask and the offset too.
                            show: reduce
                              ? {
                                  clipPath: "inset(0% 0% 0% 0% round 18px)",
                                  y: 0,
                                  opacity: 1,
                                  transition: {
                                    clipPath: { duration: 0 },
                                    y: { duration: 0 },
                                  },
                                }
                              : {
                                  clipPath: "inset(0% 0% 0% 0% round 18px)",
                                  y: 0,
                                  opacity: 1,
                                  // Opacity switches on at once: it only hides the sliver
                                  // left over before the mask opens.
                                  transition: {
                                    duration: 1.15,
                                    ease: curtain,
                                    opacity: { duration: 0.01 },
                                  },
                                },
                          }}
                        >
                          <TileImage
                            src={item.image}
                            alt={item.alt}
                            sizes={`${Math.max(12, Math.ceil(layout.share[index] * 92))}vw`}
                          />
                        </motion.span>
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-end justify-between gap-3 bg-emerald-950/85 px-4 py-3 text-cream-50 opacity-0 transition-[translate,opacity] duration-700 ease-curtain group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100">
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
