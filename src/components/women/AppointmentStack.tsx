"use client";

import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { GemMark } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import { clamp, easeOut } from "@/components/women/handoff";
import { appointmentSteps, looks } from "@/content/women";
import { cn } from "@/lib/cn";
import { useDesktop } from "@/lib/use-desktop";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Scroll distance the pinned stage is held for, in svh. */
const TRAVEL = 380;

type Slot = [number, number];
/** The first card rises while the section is still scrolling into view, so the stage is never empty. */
const APPROACH: Slot = [0.3, 1];
/** Slices of the pinned scroll in which the second and third cards rise into the stack. */
const slots: Slot[] = [
  [0.04, 0.19],
  [0.23, 0.38],
];
/** The closing card rises like a fourth step… */
const RISE: Slot = [0.42, 0.56];
/** …then turns over and grows until it is the whole screen. */
const FLIP: Slot = [0.6, 0.96];

const skins = [
  "bg-emerald-800 text-cream-50",
  "bg-gold-300 text-emerald-950",
  "bg-emerald-600 text-cream-50",
];
const tilts = [-3, 2.5, -1.5];

const through = (value: number, [from, to]: Slot) => clamp((value - from) / (to - from));

type CardProps = {
  index: number;
  /** 0–1 while the section scrolls into view. */
  approach: MotionValue<number>;
  /** 0–1 across the pinned scroll. */
  progress: MotionValue<number>;
  /** Reduced motion: cards appear in place instead of travelling. */
  still: boolean;
};

function StepCard({ index, approach, progress, still }: CardProps) {
  const step = appointmentSteps[index];
  // How far this card has arrived (0–1), and how many cards have landed on top of it.
  const arrived = (a: number, p: number) => {
    if (index === 0) return still ? 1 : easeOut(through(a, APPROACH));
    const t = through(p, slots[index - 1]);
    return still ? (t > 0.5 ? 1 : 0) : easeOut(t);
  };
  const later = [...slots.slice(index), RISE];
  const covered = (p: number) => later.reduce((sum, slot) => sum + through(p, slot), 0);

  const y = useTransform<number, string>(
    [approach, progress],
    ([a, p]) => `calc(${((1 - arrived(a, p)) * 105).toFixed(2)}svh - ${(covered(p) * 15).toFixed(1)}px)`,
  );
  const rotate = useTransform<number, number>([approach, progress], ([a, p]) => {
    const from = index % 2 ? -10 : 10;
    return still ? tilts[index] : from + (tilts[index] - from) * arrived(a, p);
  });
  const scale = useTransform(progress, (p) => 1 - covered(p) * 0.045);
  const opacity = useTransform<number, number>([approach, progress], ([a, p]) =>
    still ? arrived(a, p) : 1,
  );

  return (
    <motion.article
      style={{ y, rotate, scale, opacity, zIndex: index + 1 }}
      className={cn(
        "absolute left-1/2 top-[60%] h-[min(52svh,25.5rem)] w-[min(88vw,43rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] shadow-[0_34px_70px_-34px_rgba(2,18,13,0.7)] will-change-transform",
        skins[index],
      )}
    >
      <div className="grid h-full grid-rows-[40%_1fr] lg:grid-cols-[1fr_41%] lg:grid-rows-1">
        <div className="relative overflow-hidden lg:order-2">
          <Image
            src={step.image}
            alt={step.alt}
            fill
            sizes="(min-width: 1024px) 600px, 130vw"
            placeholder="blur"
            className={`object-cover ${
              "focusWide" in step ? "object-(--focus) lg:object-(--focus-wide)" : ""
            } ${
              "zoom" in step
                ? "origin-[50%_24%] scale-[1.45] lg:origin-[26%_8%] lg:scale-[1.95]"
                : ""
            }`}
            style={
              "focusWide" in step
                ? ({ "--focus": step.focus, "--focus-wide": step.focusWide } as CSSProperties)
                : { objectPosition: step.focus }
            }
          />
          {"credit" in step && (
            <p className="absolute right-3 top-3 rounded-full bg-emerald-950/55 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-cream-50/90 lg:hidden">
              {step.credit}
            </p>
          )}
        </div>
        <div className="flex flex-col justify-center p-5 lg:p-9">
          <p className="font-serif text-[1.6rem] italic leading-none opacity-70 lg:text-[2rem]">
            {step.numeral}
          </p>
          <h3 className="display mt-3 text-[clamp(1.45rem,2.3vw,2.15rem)] leading-[1.05] lg:mt-4">
            {step.title}
          </h3>
          <p className="mt-3 text-[0.88rem] leading-relaxed opacity-80 lg:mt-4 lg:text-[0.96rem]">
            {step.text}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/** What the closing card opens into: the five makeup highlights. */
function LooksPanel() {
  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-[5.25rem] lg:px-[clamp(1.25rem,4vw,4rem)] lg:pb-10 lg:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <Tag tone="emerald">Makeup highlights</Tag>
          <h2
            id="looks-title"
            className="display mt-4 text-[clamp(1.65rem,2.9vw,2.8rem)] text-emerald-900 lg:mt-5"
          >
            Five ways we <em className="text-gold-600">finish</em> a face
          </h2>
        </div>
        <a
          href="#gallery"
          className="group/fill relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-emerald-800 px-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream-50 transition-colors duration-500 hover:text-emerald-950"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-gold-400 transition-transform duration-500 ease-curtain group-hover/fill:scale-y-100"
          />
          <span className="relative">See the gallery</span>
          <span aria-hidden="true" className="relative">
            ↓
          </span>
        </a>
      </div>

      <ul className="no-scrollbar -mx-5 mt-6 flex min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mx-0 lg:mt-9 lg:gap-4 lg:overflow-visible lg:px-0">
        {looks.map((look) => (
          <li key={look.title} className="h-full w-[68vw] shrink-0 snap-center lg:w-auto lg:flex-1">
            <Magnetic strength={0.1} className="block size-full">
              <article className="group/look relative size-full overflow-hidden rounded-[1.25rem]">
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1400ms] ease-silk group-hover/look:scale-[1.06]"
                  style={{ objectPosition: look.focus }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/15 to-transparent" />
                {/* A photographer's credit, where the card's crop would cut off the
                    mark on the photograph itself. */}
                {look.credit && (
                  <p className="absolute right-3 top-3 rounded-full bg-emerald-950/55 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-cream-50/90">
                    {look.credit}
                  </p>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 text-cream-50 lg:p-5">
                  <p className="eyebrow text-gold-300">{look.word}</p>
                  <h3 className="mt-1.5 font-serif text-[1.2rem] leading-tight lg:text-[1.3rem]">
                    {look.title}
                  </h3>
                  {/* Always open on touch; on desktop it unfolds on hover. */}
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-silk lg:grid-rows-[0fr] lg:group-hover/look:grid-rows-[1fr]">
                    <p className="overflow-hidden text-[0.84rem] leading-relaxed text-cream-50/80">
                      <span className="block pt-2.5">{look.text}</span>
                    </p>
                  </div>
                </div>
              </article>
            </Magnetic>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * How an appointment goes, then the makeup highlights.
 *
 * The stage pins. Three cards, one per step of an appointment, arrive one
 * after another: each slides up from below and settles at a slight angle on
 * top of the last. The first is already on its way up as the section scrolls
 * into view, so the stage never stands empty. A fourth card follows, and
 * instead of settling it turns over and grows until its back fills the
 * screen: the highlights section, already laid out.
 */
export function AppointmentStack() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const still = Boolean(reduce);
  const desktop = useDesktop();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: approach } = useScroll({ target: ref, offset: ["start end", "start start"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => setOpen(value > 0.93));

  /** Size of the closing card before it grows, as a share of the screen. */
  const small = desktop ? 0.44 : 0.6;
  const flipY = useTransform(
    scrollYProgress,
    [RISE[0], RISE[1], FLIP[0], FLIP[1]],
    ["105svh", "6svh", "6svh", "0svh"],
  );
  const flipScale = useTransform(scrollYProgress, (value) => small + (1 - small) * through(value, FLIP));
  const flipTurn = useTransform(scrollYProgress, (value) => (still ? 0 : 180 * through(value, FLIP)));
  const radius = useTransform(scrollYProgress, (value) => (26 / small) * (1 - through(value, FLIP)));
  // Reduced motion has no turn, so the two faces cross-fade half way instead.
  const front = useTransform(scrollYProgress, (value) => (still ? 1 - through(value, [0.76, 0.82]) : 1));
  const reverse = useTransform(scrollYProgress, (value) => (still ? through(value, [0.76, 0.82]) : 1));
  const titleFade = useTransform(scrollYProgress, [FLIP[0], FLIP[0] + 0.1], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="appointment-title"
      className="relative bg-cream-200 text-ink"
      style={{ height: `${TRAVEL + 100}svh` }}
    >
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <motion.div
          style={{ opacity: titleFade }}
          className="absolute inset-x-0 top-[5.25rem] px-5 text-center lg:top-[9svh]"
        >
          <Tag>Your appointment</Tag>
          <SplitText
            as="h2"
            id="appointment-title"
            by="words"
            spread={0.4}
            className="display mx-auto mt-4 max-w-[26ch] text-[clamp(1.6rem,2.9vw,2.8rem)] leading-[1.05] text-emerald-900 lg:mt-5"
            lines={[
              ["From the first question"],
              [{ text: "to the last look in the mirror.", className: "italic text-gold-600" }],
            ]}
          />
        </motion.div>

        <ol aria-label="How an appointment goes" className="contents">
          {appointmentSteps.map((step, index) => (
            <li key={step.title} className="contents">
              <StepCard index={index} approach={approach} progress={scrollYProgress} still={still} />
            </li>
          ))}
        </ol>

        {/* The closing card. Unclickable until it has finished opening. */}
        <div className="pointer-events-none absolute inset-0 z-20 perspective-[2200px]">
          <motion.div
            style={{
              y: flipY,
              scale: flipScale,
              rotateY: flipTurn,
              pointerEvents: open ? "auto" : "none",
            }}
            className="absolute inset-0 transform-3d will-change-transform"
          >
            <motion.div
              aria-hidden="true"
              style={{ borderRadius: radius, opacity: front }}
              className="absolute inset-0 grid place-items-center overflow-hidden bg-emerald-950 text-cream-50 backface-hidden"
            >
              {/* Counter-scaled, so it reads at normal size while the card is small. */}
              <div className="flex flex-col items-center text-center" style={{ scale: 1 / small }}>
                <GemMark className="h-9 w-auto text-gold-400" />
                <p className="eyebrow mt-4 text-gold-300">Makeup highlights</p>
                <p className="display mt-2.5 text-[1.5rem] leading-[1.08]">
                  Five ways we
                  <br />
                  <em>finish</em> a face
                </p>
                <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-cream-50/55">
                  Keep scrolling ↓
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ borderRadius: radius, opacity: reverse }}
              className={cn(
                "absolute inset-0 overflow-hidden bg-cream-50 text-ink backface-hidden",
                !still && "[transform:rotateY(180deg)]",
              )}
            >
              <LooksPanel />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
