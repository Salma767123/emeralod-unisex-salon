"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { RoundCta } from "@/components/ui/RoundCta";
import { Tag } from "@/components/ui/Tag";
import { BrideInFrame } from "@/components/women/BridePortrait";
import {
  BrideTraveller,
  type BridePhase,
} from "@/components/women/BrideTraveller";
import { TurnBrideInFrame } from "@/components/women/BrideTurn";
import {
  BEATS,
  clamp,
  easeInOut,
  easeOut,
  HANDOFF,
  HERO_ARCH_BOX,
  OUTRO,
  through,
} from "@/components/women/handoff";
import { womenServices } from "@/content/women";
import { whatsappLink } from "@/config/site";
import { useTurnAway } from "@/lib/bride-handoff";
import { cn } from "@/lib/cn";
import { back, silk } from "@/lib/motion";
import { useDesktop } from "@/lib/use-desktop";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const services = womenServices;
/** Scroll distance given to each service, in svh. */
const STEP = 70;
const COUNT = services.length;
const LAST = COUNT - 1;
/**
 * Scroll distance the stage stays pinned for: the hand-off from the hero,
 * every service, then the stretch in which the last bride steps out.
 */
const TRAVEL = HANDOFF + COUNT * STEP + OUTRO;

/** One palette per service, light and dark by turns; the stage repaints as the service changes. */
const tones = [
  { bg: "#f6f1e6", fg: "#0b3b2b", dark: false },
  { bg: "#072c20", fg: "#fcfaf5", dark: true },
  { bg: "#e7d8b5", fg: "#072c20", dark: false },
  { bg: "#114a36", fg: "#fcfaf5", dark: true },
  { bg: "#ede5d3", fg: "#0b3b2b", dark: false },
  { bg: "#041c15", fg: "#fcfaf5", dark: true },
  { bg: "#d9c393", fg: "#072c20", dark: false },
] as const;

const tilts = [-2.5, 2, -1.5, 2.5, -2, 1.5, -2];
/** The first four are built around the wedding; the rest are for other occasions. */
const group = (index: number) =>
  index < 4 ? "Around the wedding" : "Occasion & creative";
const word = (name: string) => name.replace(" Makeup", "");

/**
 * The doorway. The stage is on screen from the very top of the page, but
 * clipped to the shape of the hero's gold arch and invisible; as the hand-off
 * plays, that arch grows from behind the bride until it is the whole screen,
 * and the stage is what is inside it. A second layer clipped a hair larger
 * sits underneath in gold, which gives the doorway its rim.
 *
 * Reduced motion: the stage simply appears, half way through.
 */
function usePortal(
  progress: MotionValue<number>,
  box: RefObject<HTMLElement | null>,
  arch: RefObject<HTMLElement | null>,
  still: boolean,
) {
  const size = useRef<{
    width: number;
    height: number;
    archWidth: number;
    archHeight: number;
  } | null>(null);
  const measured = useMotionValue(0);

  useEffect(() => {
    const measure = () => {
      if (!box.current || !arch.current) return;
      size.current = {
        width: box.current.clientWidth,
        height: box.current.clientHeight,
        archWidth: arch.current.offsetWidth,
        archHeight: arch.current.offsetHeight,
      };
      measured.set(measured.get() + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [box, arch, measured]);

  const grown = (value: number) =>
    still
      ? value >= 0.5
        ? 1
        : 0
      : easeInOut(through(value, BEATS.portal[0], BEATS.portal[1]));

  /** The arch as a clip-path, `grow` of the way from its hero size to covering the screen. */
  const shape = (grow: number, rim: number) => {
    if (grow >= 1) return "inset(0px)";
    const s = size.current;
    if (!s) return "inset(100% 0px 0px 0px)";
    // Big enough that the arch's straight sides, not its curve, reach the screen's top corners.
    const endWidth = s.width * 1.1;
    const endHeight = s.height + endWidth / 2 + 8;
    const width = s.archWidth + (endWidth - s.archWidth) * grow + rim * 2;
    const height = s.archHeight + (endHeight - s.archHeight) * grow + rim;
    const side = ((s.width - width) / 2).toFixed(1);
    const radius = (width / 2).toFixed(1);
    return `inset(${(s.height - height).toFixed(1)}px ${side}px 0px ${side}px round ${radius}px ${radius}px 0px 0px)`;
  };

  const stage = useTransform<number, string>([progress, measured], ([value]) =>
    shape(grown(value), 0),
  );
  const rim = useTransform<number, string>([progress, measured], ([value]) =>
    shape(grown(value), 1.5),
  );
  // Fades in inside the arch just before it starts to grow.
  const opacity = useTransform(progress, (value) =>
    still
      ? value >= 0.5
        ? 1
        : 0
      : through(value, 0.012, BEATS.portal[0] + 0.02),
  );
  return { stage, rim, opacity };
}

type EnterProps = {
  progress: MotionValue<number>;
  /** Stretch of the hand-off over which this arrives. */
  from: number;
  to: number;
  /** Where it comes from, in px, and how small it starts. */
  x?: number;
  y?: number;
  scale?: number;
  still: boolean;
  className?: string;
  children: ReactNode;
};

/** A piece of the stage arriving, tied to the scroll rather than to a clock. */
function Enter({
  progress,
  from,
  to,
  x = 0,
  y = 0,
  scale = 1,
  still,
  className,
  children,
}: EnterProps) {
  const arrived = (value: number) =>
    still ? 1 : easeOut(through(value, from, to));
  const opacity = useTransform(progress, arrived);
  const dx = useTransform(progress, (value) => (1 - arrived(value)) * x);
  const dy = useTransform(progress, (value) => (1 - arrived(value)) * y);
  const size = useTransform(
    progress,
    (value) => scale + (1 - scale) * arrived(value),
  );
  return (
    <motion.div
      style={{ opacity, x: dx, y: dy, scale: size }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * All seven services as a pinned slider.
 *
 * It opens out of the hero. The stage lies over the hero from the top of the
 * page, hidden; scrolling grows the arch behind the hero's bride into a
 * doorway onto it (`usePortal`). The bride stays where she is and settles
 * into the first service's frame (`BrideTraveller`), and the heading,
 * description and index slide in around her. From there every stretch of
 * scrolling swaps the service: the portrait card swings out and the next
 * swings in, the stage changes colour, and the labels and description follow.
 *
 * It ends the way it began, with a bride changing hands. The last service's
 * portrait is a cut-out in an arch frame; in a final stretch of scrolling the
 * labels clear and she steps out of the frame, to turn and walk on into the
 * About section (`BrideTurn`, which draws her from that point).
 *
 * Deep links still work: each service owns an invisible anchor placed at the
 * scroll position where it is the one on stage.
 */
export function ServiceSlider() {
  const ref = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const arch = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const previous = useRef(0);
  const [active, setActive] = useState(0);
  // The stage only takes clicks once the doorway is most of the way open.
  const [open, setOpen] = useState(false);
  // Where the hero bride is on her way into the first card's frame.
  const [bridePhase, setBridePhase] = useState<BridePhase>("rest");
  const onBridePhase = useCallback(
    (phase: BridePhase) => setBridePhase(phase),
    [],
  );
  const reduce = useReducedMotion();
  const still = Boolean(reduce);
  // Phones stack the description under the frame, in the bride's path (see below).
  const desktop = useDesktop();
  // True once the last service's bride has stepped out of her frame.
  const turnAway = useTurnAway();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // 0–1 across the hand-off from the hero; stays at 1 while the services play.
  const handoff = useTransform(scrollYProgress, (value) =>
    clamp((value * TRAVEL) / HANDOFF),
  );
  const portal = usePortal(handoff, pinned, arch, still);
  // 0–1 across the closing stretch; the copy around the frame fades as she leaves it.
  const staying = useTransform(scrollYProgress, (value) =>
    still
      ? 1
      : 1 -
        through((value * TRAVEL - HANDOFF - COUNT * STEP) / OUTRO, 0.04, 0.4),
  );
  // Two arch outlines behind the card lean against each other as the page scrolls.
  const lean = useTransform(scrollYProgress, (value) =>
    reduce ? 0 : -7 + 14 * value,
  );
  const counterLean = useTransform(scrollYProgress, (value) =>
    reduce ? 0 : 5 - 10 * value,
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setOpen((value * TRAVEL) / HANDOFF > 0.62);
    const played = (value * TRAVEL - HANDOFF) / (COUNT * STEP);
    const next = Math.min(COUNT - 1, Math.max(0, Math.floor(played * COUNT)));
    if (next === previous.current) return;
    previous.current = next;
    setActive(next);
  });

  const goTo = (index: number) => {
    const el = ref.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const share = (HANDOFF + (index + 0.5) * STEP) / TRAVEL;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY + share * travel,
      behavior: "smooth",
    });
  };

  const service = services[active];
  const tone = tones[active];
  // Reduced motion: nobody travels, so the frame simply holds her from the start.
  const brideLanded = still || bridePhase === "landed";
  // The first card's stickers wait for the hero bride: she lands, then they are stuck on.
  // The last card's come off again when its bride steps out.
  const stickersOn = (active !== 0 || brideLanded) && !(turnAway && !still);

  return (
    <section
      ref={ref}
      aria-labelledby="services-title"
      // Laid over the hero from the top of the page; only the opened stage takes clicks.
      className="pointer-events-none relative z-10"
      style={{
        marginTop: `-${100 + HANDOFF}svh`,
        height: `${TRAVEL + 100}svh`,
      }}
    >
      {/* Anchors: the section as a whole, then one per service where it is on stage. */}
      <span
        id="services"
        aria-hidden="true"
        className="absolute left-0 size-px"
        style={{ top: `calc(${HANDOFF}svh + 72px)` }}
      />
      {services.map((item, index) => (
        <span
          key={item.id}
          id={item.id}
          aria-hidden="true"
          className="absolute left-0 size-px"
          style={{ top: `calc(${HANDOFF + (index + 0.5) * STEP}svh + 72px)` }}
        />
      ))}

      <div
        ref={pinned}
        data-pinned
        className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden"
      >
        {/* Measuring stick: the hero's arch, so the doorway starts from exactly its shape. */}
        <div
          ref={arch}
          aria-hidden="true"
          className={cn("invisible", HERO_ARCH_BOX)}
        />

        {/* The doorway's gold rim */}
        <motion.div
          aria-hidden="true"
          style={{ clipPath: portal.rim, opacity: portal.opacity }}
          className="absolute inset-0 bg-gold-400"
        />

        <motion.div
          style={{
            clipPath: portal.stage,
            opacity: portal.opacity,
            pointerEvents: open ? "auto" : "none",
          }}
          className="absolute inset-0 flex flex-col overflow-hidden"
          initial={false}
          animate={{ backgroundColor: tone.bg, color: tone.fg }}
          transition={{ duration: 0.8, ease: silk }}
        >
          {/* Section heading */}
          <div className="shell relative z-10 flex items-end justify-between gap-8 pt-[5.25rem] lg:pt-28">
            <Enter
              progress={handoff}
              from={0.44}
              to={0.78}
              x={-70}
              still={still}
            >
              <p className="eyebrow opacity-60">
                Women&apos;s services <span aria-hidden="true">·</span>{" "}
                {group(active)}
              </p>
              <h2
                id="services-title"
                className="display mt-2.5 text-[clamp(1.55rem,2.5vw,2.3rem)] lg:mt-3"
              >
                Seven ways <em>to be ready.</em>
              </h2>
            </Enter>
            <Enter
              progress={handoff}
              from={0.5}
              to={0.84}
              x={70}
              still={still}
              className="hidden max-w-[21rem] lg:block"
            >
              <p className="text-[0.92rem] leading-relaxed opacity-70">
                Makeup for the wedding itself, the events around it and the
                occasions in between. Each one is planned with you before a
                single brush is picked up.
              </p>
            </Enter>
          </div>

          {/* Stage */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-5 lg:gap-0">
            {/* Not wrapped in anything that moves: both travelling brides measure this box. */}
            <div
              ref={frame}
              data-turn-frame
              data-turn-tilt={tilts[LAST]}
              className="relative aspect-[3/4] h-[min(37svh,22rem)] lg:h-[min(52svh,33rem)]"
            >
              <Enter
                progress={handoff}
                from={0.46}
                to={0.88}
                scale={0.8}
                still={still}
                className="absolute inset-0"
              >
                {/* Arch outlines echoing the hero's, tone on tone */}
                <motion.div
                  aria-hidden="true"
                  style={{ rotate: lean }}
                  className="arch absolute -inset-x-[13%] -bottom-[3%] -top-[8%] border border-current/15"
                />
                <motion.div
                  aria-hidden="true"
                  style={{ rotate: counterLean }}
                  className="arch absolute -inset-x-[27%] -bottom-[6%] -top-[17%] border border-current/[0.08]"
                />
                {/* Contact shadow, so the card reads as standing on the stage */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-7 left-1/2 h-4 w-[72%] -translate-x-1/2 rounded-[100%] bg-black/45 blur-md"
                />
              </Enter>

              {/* Portrait cards: all mounted, so every photograph is ready before its turn */}
              {services.map((item, index) => {
                const state =
                  index === active ? "on" : index < active ? "before" : "after";
                return (
                  <motion.div
                    key={item.id}
                    aria-hidden={index !== active}
                    // The first card stays out of sight until the bride has landed in it.
                    style={{
                      visibility:
                        index === 0 && !brideLanded ? "hidden" : "visible",
                    }}
                    className="arch absolute inset-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(2,18,13,0.7)]"
                    initial={false}
                    animate={state}
                    variants={
                      reduce
                        ? // Position is spelled out too: the first render happens before the
                          // preference is known, and would otherwise leave cards parked off to the side.
                          {
                            before: { x: "0%", rotate: 0, opacity: 0 },
                            on: { x: "0%", rotate: 0, opacity: 1 },
                            after: { x: "0%", rotate: 0, opacity: 0 },
                          }
                        : {
                            before: { x: "-135%", rotate: -16, opacity: 0 },
                            on: { x: "0%", rotate: tilts[index], opacity: 1 },
                            after: { x: "135%", rotate: 16, opacity: 0 },
                          }
                    }
                    transition={{
                      duration: 0.95,
                      ease: [0.68, -0.25, 0.3, 1.25],
                      opacity: { duration: 0.5 },
                    }}
                  >
                    {index === 0 ? (
                      // The first frame is where the hero bride lands.
                      <BrideInFrame />
                    ) : index === LAST ? (
                      // The last frame is the one a bride steps out of.
                      <TurnBrideInFrame shown={still || !turnAway} />
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 40vh, 30vh"
                        placeholder="blur"
                        className="object-cover"
                        style={{ objectPosition: item.focus }}
                      />
                    )}
                  </motion.div>
                );
              })}

              {/* Stickers */}
              <motion.div
                className="absolute -left-3 -top-14 z-20 lg:left-auto lg:right-[calc(100%-2.75rem)] lg:top-[15%]"
                initial={false}
                animate={{
                  opacity: stickersOn ? 1 : 0,
                  scale: stickersOn ? 1 : 0.6,
                  rotate: stickersOn ? 0 : -10,
                }}
                transition={{ duration: 0.55, ease: back }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={service.id}
                    className="flex flex-col items-start lg:items-end"
                    initial={{ opacity: 0, x: -24, rotate: -8 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: back }}
                  >
                    <Tag tone="gold" tilt={-5}>
                      {service.number} · {service.badge}
                    </Tag>
                    <h3
                      className={cn(
                        "-mt-0.5 rotate-[3deg] whitespace-nowrap rounded-[6px] px-4 py-2.5 font-serif text-[clamp(1.2rem,2.1vw,1.95rem)] leading-none shadow-[0_16px_30px_-16px_rgba(2,18,13,0.6)] lg:px-5 lg:py-3",
                        tone.dark
                          ? "bg-cream-50 text-emerald-900"
                          : "bg-emerald-800 text-cream-50",
                      )}
                    >
                      {service.name}
                    </h3>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Booking sticker */}
              <motion.div
                className="absolute -bottom-4 -right-6 z-20 lg:-right-14 lg:bottom-8"
                initial={false}
                animate={{
                  opacity: stickersOn ? 1 : 0,
                  scale: stickersOn ? 1 : 0.4,
                }}
                transition={{
                  duration: 0.55,
                  ease: back,
                  delay: stickersOn ? 0.08 : 0,
                }}
              >
                <RoundCta
                  href={whatsappLink(
                    `Hello Emerald, I would like to book ${service.name}.`,
                  )}
                  external
                  lines={["Book this", "look"]}
                  label={`Book ${service.name} on WhatsApp`}
                  tone={tone.dark ? "gold" : "emerald"}
                  className="size-[5.5rem] lg:size-[7rem]"
                />
              </motion.div>
            </div>

            {/* Description */}
            <Enter
              progress={handoff}
              // On phones it waits until she has landed, so she never passes over the words.
              from={desktop ? 0.6 : 0.9}
              to={desktop ? 0.94 : 1}
              x={desktop ? 60 : 0}
              y={desktop ? 0 : 20}
              still={still}
              className="relative w-full max-w-[26rem] text-center lg:absolute lg:left-[calc(50%+min(19.5svh,12.4rem)+4.75rem)] lg:top-1/2 lg:w-[min(22vw,19.5rem)] lg:-translate-y-1/2 lg:text-left"
            >
              <motion.div style={{ opacity: staying }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: silk, delay: 0.1 }}
                  >
                    <p className="text-[0.92rem] leading-relaxed opacity-80 lg:text-[1rem]">
                      {service.blurb}
                    </p>
                    {service.notes && (
                      <ul className="mt-5 hidden space-y-2.5 border-t border-current/15 pt-5 text-[0.86rem] leading-snug opacity-75 lg:block">
                        {service.notes.map((note) => (
                          <li key={note} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.5em] size-1 shrink-0 rounded-full bg-gold-500"
                            />
                            {note}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </Enter>
          </div>

          {/* Index */}
          <nav
            aria-label="Women's services"
            className="shell relative z-10 pb-6 lg:pb-8"
          >
            <Enter progress={handoff} from={0.7} to={1} y={36} still={still}>
              <motion.ol
                style={{ opacity: staying }}
                className="flex items-center justify-center gap-1.5 lg:gap-2.5"
              >
                {services.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={index === active ? "true" : undefined}
                      className="group/step flex items-center gap-2 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em]"
                    >
                      <span
                        className={cn(
                          "block h-[3px] rounded-full bg-current transition-[width,opacity] duration-700 ease-silk",
                          index === active
                            ? "w-8 opacity-100 lg:w-12"
                            : "w-4 opacity-25 group-hover/step:opacity-60",
                        )}
                      />
                      {/* Seven names do not fit in one row, so only the current one is written out
                          until the screen is wide. */}
                      <span
                        className={cn(
                          "transition-opacity duration-500",
                          index === active
                            ? "hidden opacity-100 lg:inline"
                            : "hidden opacity-40 group-hover/step:opacity-80 2xl:inline",
                        )}
                      >
                        {item.number} {word(item.name)}
                      </span>
                      <span
                        className={cn(
                          "sr-only",
                          index === active ? "lg:hidden" : "2xl:hidden",
                        )}
                      >
                        {item.number} {word(item.name)}
                      </span>
                    </button>
                  </li>
                ))}
              </motion.ol>
            </Enter>
          </nav>
        </motion.div>

        {!still && (
          <BrideTraveller
            progress={handoff}
            container={pinned}
            frame={frame}
            tilt={tilts[0]}
            onPhase={onBridePhase}
          />
        )}
      </div>
    </section>
  );
}
