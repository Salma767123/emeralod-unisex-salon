"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import type { GalleryItem } from "@/content/women";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { silk } from "@/lib/motion";
import { useStill } from "@/lib/use-reduced-motion";

type Props = { items: GalleryItem[] };

/** How far a frame sinks back (px) and turns (deg) for each place it sits from the centre. */
const DEPTH = 130;
const TURN = 15;
/**
 * A frame within this distance of the centre (in places) faces the screen
 * squarely. It gives each photograph a moment of rest as it arrives, and it
 * matters for sharpness: Chrome resamples anything that is turned in 3D, so a
 * frame that is even slightly rotated looks soft on a retina screen. Flat and
 * on whole pixels, it is drawn exactly.
 */
const REST = 0.22;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const settle = (value: number) => Math.sign(value) * Math.max(0, Math.abs(value) - REST);
const half = (value: number) => Math.round(value * 2) / 2;
const pad = (value: number) => String(value).padStart(2, "0");

/** Frame size for the current screen: `unit` is the width of an upright frame. */
function measure() {
  const { innerWidth: width, innerHeight: height } = window;
  const wide = width >= 1024;
  // Room left for the reel once the page header, section header and caption row are in.
  const byHeight = (height - (wide ? 400 : 370)) / 1.36;
  const unit = Math.round(clamp(Math.min(wide ? width * 0.24 : width * 0.7, byHeight), 170, 400));
  return { unit, gap: Math.round(unit * (wide ? 0.16 : 0.1)), ratio: wide ? 0.5 : 0.7, wide };
}

/** What every piece on the reel needs to know to place itself. */
type Reel = {
  progress: MotionValue<number>;
  /** Where along the reel the screen's centre starts, and how far it travels (px). */
  from: number;
  span: number;
  /** Centre-to-centre distance of two upright frames: the unit `dist` is measured in. */
  pitch: number;
};

/**
 * Places something on the drum. Everything is a function of one number: how
 * many places the piece currently sits from the centre of the screen. As that
 * grows it moves sideways, sinks back and turns away.
 */
function useDrum(reel: Reel, centre: number, order: number, lift = 0) {
  const { progress, from, span, pitch } = reel;
  const offset = () => centre - (from + progress.get() * span);
  const dist = () => offset() / pitch;
  const x = useTransform(() => half(offset()));
  const y = useTransform(() => half(lift + clamp(settle(dist()), -3, 3) * (order % 2 ? -18 : 18)));
  const z = useTransform(() => -Math.min(Math.abs(settle(dist())), 3.4) * DEPTH);
  const rotateY = useTransform(() => clamp(settle(dist()), -3.4, 3.4) * TURN);
  const zIndex = useTransform(() => 100 - Math.round(Math.min(Math.abs(dist()), 9) * 10));
  const visibility = useTransform(() => (Math.abs(dist()) > 4.4 ? "hidden" : "visible"));
  return { dist, place: { x, y, z, rotateY, zIndex, visibility } };
}

// No `will-change: transform` here on purpose: with it Chrome keeps the texture
// it drew while a frame was far away and small, and the frame is soft when it
// reaches the centre.
const PLACED = "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2";

type FrameProps = {
  item: GalleryItem;
  index: number;
  reel: Reel;
  /** Position of this frame's centre along the reel, in px. */
  centre: number;
  width: number;
  height: number;
  /** Resting vertical offset, so the frames do not sit on one line. */
  lift: number;
  shown: boolean;
  onOpen: () => void;
  onReach: () => void;
};

/** One photograph on the reel. */
function Frame({ item, index, reel, centre, width, height, lift, shown, onOpen, onReach }: FrameProps) {
  const { dist, place } = useDrum(reel, centre, index, lift);

  // Inside the frame: the picture slides against the frame's travel (a window
  // onto something further away), develops from monochrome into colour at the
  // centre, and falls into shadow at the sides.
  const slide = useTransform(() => `${clamp(dist(), -2.6, 2.6) * -4.6}%`);
  const tone = useTransform(() => `grayscale(${clamp((Math.abs(dist()) - 0.12) / 0.75, 0, 1)})`);
  const shade = useTransform(() => clamp(Math.abs(dist()) * 0.3, 0, 0.6));
  const edge = useTransform(() => 1 - clamp(Math.abs(dist()) * 2.4, 0, 1));

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onFocus={(event) => {
        // Keyboard focus on a frame that is off to the side: bring it round.
        if (event.currentTarget.matches(":focus-visible")) onReach();
      }}
      aria-label={`Open photograph ${index + 1}: ${item.caption}`}
      style={{ ...place, width, height }}
      className={cn(PLACED, "group/frame text-left")}
    >
      {/* Entrance: the frames rise into place when the section arrives. */}
      <motion.span
        className="relative block size-full"
        initial={false}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 110 }}
        transition={{ duration: 1.15, ease: silk, delay: Math.min(index + 1, 6) * 0.09 }}
      >
        <span className="relative block size-full overflow-hidden bg-emerald-950">
          <motion.span style={{ x: slide }} className="absolute inset-y-0 -inset-x-[14%] block">
            <motion.span style={{ filter: tone }} className="absolute inset-0 block">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 36vw, 84vw"
                placeholder="blur"
                draggable={false}
                className="pointer-events-none select-none object-cover transition-[scale] duration-[1200ms] ease-silk group-hover/frame:scale-[1.05]"
              />
            </motion.span>
          </motion.span>
          <motion.span style={{ opacity: shade }} className="absolute inset-0 block bg-emerald-950" />
          <span className="absolute left-0 top-0 bg-emerald-950 px-3 py-2 font-serif text-sm italic text-gold-400">
            {pad(index + 1)}
          </span>
          {/* Only the frame at the centre says it can be opened. */}
          <motion.span
            aria-hidden="true"
            style={{ opacity: edge }}
            className="absolute bottom-0 right-0 flex items-center gap-2 bg-gold-400 px-3 py-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-emerald-950"
          >
            View
            <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 10 10 2M4 2h6v6" />
            </svg>
          </motion.span>
        </span>
        {/* A gold line settles around whichever frame is at the centre. */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: edge }}
          className="pointer-events-none absolute -inset-2.5 block border border-gold-400/70"
        />
      </motion.span>
    </motion.button>
  );
}

type SlateProps = {
  reel: Reel;
  centre: number;
  order: number;
  width: number;
  height: number;
  shown: boolean;
  className?: string;
  children: ReactNode;
};

/** A text panel riding the reel with the photographs: the leader and the end card. */
function Slate({ reel, centre, order, width, height, shown, className, children }: SlateProps) {
  const { dist, place } = useDrum(reel, centre, order);
  const fade = useTransform(() => 1 - clamp((Math.abs(dist()) - 1.25) / 1.1, 0, 0.8));

  return (
    <motion.div style={{ ...place, width, height }} className={PLACED}>
      <motion.div
        className="size-full"
        initial={false}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 110 }}
        transition={{ duration: 1.15, ease: silk, delay: Math.min(order + 1, 6) * 0.09 }}
      >
        <motion.div style={{ opacity: fade }} className={cn("flex size-full flex-col", className)}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Men's gallery: a reel that turns as the page scrolls.
 *
 * The section pins and the photographs travel across the screen on the
 * outside of a wide drum: each one swings round to face you as it reaches the
 * centre, develops from black and white into colour, takes a gold frame, and
 * then turns away and sinks back as it leaves. Inside every frame the picture
 * slides against the frame's own movement. The whole reel slides and swings
 * with the cursor and shears slightly with scroll speed, the caption and counter swap
 * as each frame arrives, and a soft wash of the centre photograph's colours
 * sits behind it all. A leader card opens the reel and a booking card ends it.
 *
 * Under the `still` variant (reduced motion, or a very short screen) the
 * section does not pin: it is a plain strip that scrolls sideways.
 */
export function FilmstripGallery({ items }: Props) {
  const section = useRef<HTMLElement>(null);
  const still = useStill();
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [metrics, setMetrics] = useState({ unit: 300, gap: 44, ratio: 0.5, wide: true });
  const shown = useInView(section, { once: true, margin: "0px 0px -35% 0px" });

  // If the route is hidden (kept alive in the background), close the viewer.
  useLayoutEffect(() => () => setOpen(null), []);

  useEffect(() => {
    const update = () => setMetrics(measure());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Where each frame sits along the reel. Landscape photographs get wider frames.
  const layout = useMemo(() => {
    const { unit, gap } = metrics;
    const sizes = items.map((item) =>
      item.image.width > item.image.height
        ? { width: unit * 1.42, height: unit * 0.95 }
        : { width: unit, height: unit * 1.36 },
    );
    const centres: number[] = [];
    sizes.forEach((size, index) => {
      centres.push(index === 0 ? 0 : centres[index - 1] + (sizes[index - 1].width + size.width) / 2 + gap);
    });
    const last = centres[centres.length - 1];
    // Text cards one place before the first photograph and one after the last.
    const slate = { width: unit * 0.94, height: unit * 1.36 };
    const lead = -(sizes[0].width / 2 + gap + slate.width / 2);
    const trail = last + sizes[sizes.length - 1].width / 2 + gap + slate.width / 2;
    // A wide screen shows a text card beside the first and last photograph, so
    // the reel runs photograph to photograph. A narrow one has room for one
    // thing at a time, so it runs from the leader card to the booking card.
    const from = metrics.wide ? 0 : lead;
    const to = metrics.wide ? last : trail;
    return { sizes, centres, pitch: unit + gap, slate, lead, trail, from, span: to - from || 1 };
  }, [items, metrics]);

  // The page scrolls less than the reel travels, so the reel feels quick.
  const distance = Math.round(layout.span * metrics.ratio);
  const { scrollYProgress: progress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const reel: Reel = { progress, from: layout.from, span: layout.span, pitch: layout.pitch };

  const nearest = (value: number) => {
    const at = layout.from + value * layout.span;
    let best = 0;
    layout.centres.forEach((centre, index) => {
      if (Math.abs(centre - at) < Math.abs(layout.centres[best] - at)) best = index;
    });
    return best;
  };
  useMotionValueEvent(progress, "change", (value) => {
    const next = nearest(value);
    if (next !== active) setActive(next);
  });

  const goTo = (index: number) => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = clamp(index, 0, items.length - 1);
    window.scrollTo({
      top:
        top +
        ((layout.centres[target] - layout.from) / layout.span) * (el.offsetHeight - window.innerHeight),
      behavior: "smooth",
    });
  };

  // Motion that only exists while something is moving, so the reel is square
  // to the screen (and sharp) whenever it is at rest: it shears with scroll
  // speed and swings with the speed of the cursor. `calm` drops the last
  // fraction of a degree so it settles to exactly zero.
  const calm = (value: number, floor: number) => (Math.abs(value) < floor ? 0 : value);
  const speed = useSpring(useVelocity(progress), { stiffness: 140, damping: 30, mass: 0.6 });
  const skewX = useTransform(() => calm(clamp((speed.get() * distance) / -620, -3.5, 3.5), 0.06));
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.7 });
  const swingX = useSpring(useVelocity(sx), { stiffness: 90, damping: 18, mass: 0.6 });
  const swingY = useSpring(useVelocity(sy), { stiffness: 90, damping: 18, mass: 0.6 });
  const tiltY = useTransform(() => calm(clamp(swingX.get() * 3.2, -7, 7), 0.05));
  const tiltX = useTransform(() => calm(clamp(swingY.get() * -2.6, -5, 5), 0.05));
  // The cursor's position only slides things, in whole pixels: the reel one
  // way and the heading the other.
  const shiftX = useTransform(() => Math.round(sx.get() * -40));
  const shiftY = useTransform(() => Math.round(sy.get() * -18));
  const headingX = useTransform(() => Math.round(sx.get() * 22));

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    px.set(event.clientX / window.innerWidth - 0.5);
    py.set(event.clientY / window.innerHeight - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const current = items[active];

  /* ── Plain strip: reduced motion, or a screen too short to pin ───── */
  if (still) {
    return (
      <section id="gallery" className="overflow-clip bg-emerald-900 py-24 text-cream-50">
        <div className="shell">
          <p className="eyebrow text-gold-400">Men&apos;s gallery</p>
          <h2 className="display-bold mt-5 text-[clamp(2.1rem,4.4vw,4.6rem)]">
            From <span className="text-gold-400">the chair.</span>
          </h2>
        </div>
        <div className="no-scrollbar mt-12 flex snap-x items-end gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)]">
          {items.map((item, index) => (
            <button
              key={item.caption}
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open photograph ${index + 1}: ${item.caption}`}
              className={cn(
                "relative shrink-0 snap-start overflow-hidden text-left",
                item.image.width > item.image.height ? "h-56 w-80" : "h-80 w-60",
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="340px"
                placeholder="blur"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-emerald-950/85 px-4 py-3 font-serif text-lg leading-tight">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
        <Lightbox items={items} index={open} onChange={setOpen} />
      </section>
    );
  }

  /* ── The reel ─────────────────────────────────────────────────── */
  return (
    <section
      id="gallery"
      ref={section}
      className="relative bg-emerald-900 text-cream-50"
      // Tall section = the scroll distance the reel turns over.
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="sticky top-0 flex h-[100svh] flex-col overflow-clip"
      >
        {/* Ambient: the centre photograph's own colours, out of focus. Its
            tiny blur placeholder is simply stretched, so this costs nothing
            to load. */}
        <div aria-hidden="true" className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              className="absolute -inset-[12%] bg-cover bg-center blur-3xl"
              style={{ backgroundImage: `url("${current.image.blurDataURL ?? ""}")` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "linear" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-emerald-900/65" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_55%,transparent,rgba(4,28,21,0.7))]" />
        </div>

        {/* Header */}
        <motion.div style={{ x: headingX }} className="shell relative pt-24 lg:pt-28">
          <Reveal>
            <p className="eyebrow text-gold-400">Men&apos;s gallery</p>
          </Reveal>
          <Lines
            className="display-bold mt-4 text-[clamp(2.1rem,4.4vw,4.6rem)] lg:mt-5"
            lines={[
              <>
                From <span className="text-gold-400">the chair.</span>
              </>,
            ]}
          />
        </motion.div>

        {/* Reel: everything on it shares one 3D space, so it sorts by depth. */}
        <div className="relative min-h-0 flex-1 [perspective:1500px]">
          {/* The floor under the frame at the centre */}
          <div
            aria-hidden="true"
            className="absolute bottom-[2%] left-1/2 h-10 w-[min(46%,34rem)] -translate-x-1/2 rounded-[50%] bg-emerald-950/80 blur-2xl"
          />
          <motion.div
            style={{ x: shiftX, y: shiftY, rotateX: tiltX, rotateY: tiltY, skewX }}
            className="absolute inset-0 [transform-style:preserve-3d]"
          >
            <Slate
              reel={reel}
              centre={layout.lead}
              order={-1}
              width={layout.slate.width}
              height={layout.slate.height}
              shown={shown}
              className="justify-center border-l border-gold-400/50 pl-6 lg:pl-8"
            >
              <p className="eyebrow text-gold-400">The reel</p>
              <p className="mt-4 font-serif text-[1.55rem] italic leading-[1.15] lg:text-[2.1rem]">
                {items.length} frames, straight from the floor.
              </p>
              <p className="mt-6 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.26em] text-cream-50/60">
                Scroll to turn it
                <span aria-hidden="true" className="h-px w-10 bg-gold-400" />
              </p>
            </Slate>

            {items.map((item, index) => (
              <Frame
                key={item.caption}
                item={item}
                index={index}
                reel={reel}
                centre={layout.centres[index]}
                width={layout.sizes[index].width}
                height={layout.sizes[index].height}
                lift={((index % 3) - 1) * metrics.unit * 0.06}
                shown={shown}
                onOpen={() => setOpen(index)}
                onReach={() => goTo(index)}
              />
            ))}

            <Slate
              reel={reel}
              centre={layout.trail}
              order={items.length}
              width={layout.slate.width}
              height={layout.slate.height}
              shown={shown}
              className="justify-between border border-gold-400/50 p-6 lg:p-8"
            >
              <p className="eyebrow text-gold-400">End of the reel</p>
              <p className="font-serif text-[1.7rem] italic leading-[1.1] lg:text-[2.4rem]">
                Your turn in the chair.
              </p>
              <a
                href={whatsappLink("Hello Emerald, I would like to book a men's grooming appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 bg-gold-400 px-4 py-3.5 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-emerald-950 transition-colors duration-500 hover:bg-cream-50 lg:px-5 lg:py-4 lg:text-[0.68rem]"
              >
                Book an appointment
                <span aria-hidden="true">→</span>
              </a>
            </Slate>
          </motion.div>
        </div>

        {/* Caption, counter and controls */}
        <div className="shell relative pb-6 lg:pb-9">
          <div className="flex items-end justify-between gap-6">
            <div className="flex min-w-0 flex-1 items-end gap-5 lg:gap-7">
              <p className="flex shrink-0 items-baseline font-serif italic leading-none text-gold-400" aria-hidden="true">
                <span className="relative inline-block overflow-hidden text-[2.6rem] tabular-nums lg:text-6xl">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      className="block"
                      initial={{ y: "70%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-70%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: silk }}
                    >
                      {pad(active + 1)}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="ml-2 text-base text-cream-50/40 lg:text-xl">/ {pad(items.length)}</span>
              </p>
              <div className="relative h-[3.4rem] min-w-0 flex-1 lg:h-[4.2rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    className="absolute inset-x-0 bottom-0"
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.32, ease: silk }}
                  >
                    <p className="eyebrow text-gold-300">{current.category}</p>
                    <p className="mt-1 truncate font-serif text-[1.45rem] leading-tight lg:text-[2rem]">
                      {current.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-3 sm:flex lg:gap-4">
              {[-1, 1].map((step) => {
                const disabled = step < 0 ? active === 0 : active === items.length - 1;
                return (
                  <button
                    key={step}
                    type="button"
                    disabled={disabled}
                    aria-label={step < 0 ? "Previous photograph" : "Next photograph"}
                    onClick={() => goTo(active + step)}
                    className="grid size-11 place-items-center border border-cream-50/25 transition-colors duration-500 hover:border-gold-400 hover:bg-gold-400 hover:text-emerald-950 disabled:pointer-events-none disabled:opacity-30 lg:size-14"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className={cn("size-4", step < 0 && "rotate-180")}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      aria-hidden="true"
                    >
                      <path d="M2 8h11M9 4l4 4-4 4" />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 h-px bg-cream-50/15 lg:mt-7">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-gold-400" />
          </div>
        </div>
      </div>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  );
}
