"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import { BrideTurn, PHONE_SCREEN, TurnBrideStill } from "@/components/women/BrideTurn";
import { about, womenReasons } from "@/content/women";
import { cn } from "@/lib/cn";
import { useDesktop } from "@/lib/use-desktop";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const COUNT = womenReasons.length;
/** Scroll distance given to each panel, in svh. */
const STEP = 58;
/** Width of a panel's spine, as a share of the panel. */
const SPINE = 4.6;
/** How far a panel still has to travel when it is waiting at the right edge. */
const TRAVEL = 100 - COUNT * SPINE;

const skins = [
  "bg-emerald-800 text-cream-50",
  "bg-gold-300 text-emerald-950",
  "bg-cream-200 text-emerald-900",
  "bg-emerald-600 text-cream-50",
  "bg-emerald-950 text-cream-50",
];

type PanelProps = {
  index: number;
  progress: MotionValue<number>;
  /** Reduced motion: panels switch in one step instead of sliding. */
  still: boolean;
};

function Panel({ index, progress, still }: PanelProps) {
  const reason = womenReasons[index];
  // Each panel owns one slice of the scroll; the first is already half way in.
  const start = 0.04 + (index / COUNT) * 0.9;
  const end = 0.04 + ((index + 1) / COUNT) * 0.9;
  const rest = index * SPINE;
  const waiting = rest + TRAVEL;
  const desktop = useDesktop();
  const x = useTransform(progress, (value) => {
    // Phones: the first panel is in place from the start, so its half of the screen is never blank.
    if (!desktop && index === 0) return `${rest}%`;
    const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
    // Ease out, so a panel lands rather than stops.
    const eased = still ? (t > 0.5 ? 1 : 0) : 1 - Math.pow(1 - t, 3);
    return `${waiting + (rest - waiting) * eased}%`;
  });

  return (
    <motion.li
      style={{ x, zIndex: index + 1 }}
      className={cn(
        "absolute inset-0 shadow-[-24px_0_50px_-30px_rgba(2,18,13,0.55)] will-change-transform",
        skins[index],
      )}
    >
      {/* Spine: what stays visible once the next panel has covered this one */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex flex-col items-center justify-between py-6 lg:py-9"
        style={{ width: `${SPINE}%` }}
      >
        <span className="text-[0.52rem] font-semibold tracking-normal opacity-80 lg:text-[0.62rem] lg:tracking-[0.12em]">
          0{index + 1}
        </span>
        <span className="rotate-180 whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.22em] opacity-65 [writing-mode:vertical-rl]">
          {reason.short}
        </span>
      </div>

      {/* On desktop the copy starts well in from the edge: the bride stands in front of that strip. */}
      <div className="flex h-full flex-col justify-center pl-[9.6%] pr-[24%] lg:pl-[20%] lg:pr-[25%]">
        <div className="relative size-20 overflow-hidden rounded-full ring-1 ring-current/15 lg:size-[6.5rem]">
          <Image
            src={reason.image}
            alt={reason.alt}
            fill
            sizes="110px"
            className="object-cover"
            style={{ objectPosition: reason.focus }}
          />
        </div>
        <p className="mt-5 font-serif text-lg italic opacity-70 lg:mt-7">
          0{index + 1}
        </p>
        <h3 className="display mt-2 max-w-[16ch] text-[clamp(1.4rem,2.2vw,2.1rem)] leading-[1.08]">
          {reason.title}
        </h3>
        <p className="mt-3.5 max-w-[30ch] text-[0.9rem] leading-relaxed opacity-80 lg:mt-5 lg:text-[0.98rem]">
          {reason.text}
        </p>
      </div>
    </motion.li>
  );
}

/**
 * About the salon, and what to expect in its chair.
 *
 * The stage pins. On the left the statement stays put; on the right five
 * coloured panels wait as thin spines at the edge and slide across one after
 * another as the page scrolls, each landing on top of the last and leaving
 * its own spine showing. Between the two, in front of the panels, stands the
 * bride from the last service: she walks in from the slider, turning on the
 * way (`BrideTurn`), and stays for the whole section.
 */
export function AboutPanels() {
  const ref = useRef<HTMLElement>(null);
  // The pinned part on its own: on phones the bride's screen comes before it.
  const pinned = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: pinned,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={ref}
      aria-labelledby="about-title"
      // z-10: the bride's rail reaches up over the end of the slider, which is z-10 too.
      className="relative z-10 bg-cream-50 text-ink"
    >
      {!reduce && <BrideTurn section={ref} />}

      {/* Phones: the bride's own screen. She is drawn into it by BrideTurn (or, with
          reduced motion, simply stands there). Desktop has her beside the text instead. */}
      <div className="relative lg:hidden" style={{ height: PHONE_SCREEN }}>
        <p className="absolute inset-x-0 top-[5.5rem] px-5 text-center">
          <Tag>Front to back</Tag>
          <span className="display mx-auto mt-4 block max-w-[16ch] text-[1.5rem] leading-[1.1] text-emerald-900">
            Every side <em className="text-gold-600">considered.</em>
          </span>
        </p>
        {reduce && <TurnBrideStill />}
      </div>

      {/* "About Us" links land here, on the text. */}
      <div
        ref={pinned}
        id="about"
        // Phones: tucked up under the faded hem of her photograph.
        className="relative -mt-12 lg:mt-0"
        style={{ height: `${COUNT * STEP + 100}svh` }}
      >
        <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
          {/* Statement */}
          <div className="absolute inset-x-0 top-0 px-5 pt-[5.5rem] lg:inset-y-0 lg:left-[clamp(1.25rem,4vw,4rem)] lg:right-auto lg:flex lg:w-[25vw] lg:flex-col lg:justify-center lg:px-0 lg:pt-16">
            <Reveal>
              <Tag tone="emerald" tilt={-3}>
                About Emerald
              </Tag>
            </Reveal>
            <SplitText
              as="h2"
              id="about-title"
              by="words"
              spread={0.35}
              className="display mt-5 text-[clamp(1.7rem,3vw,2.9rem)] leading-[1.04] text-emerald-900 lg:mt-7"
              lines={[
                ["Looking your best"],
                [
                  "should feel ",
                  { text: "personal.", className: "italic text-gold-600" },
                ],
              ]}
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[34rem] text-[0.92rem] leading-relaxed text-ink/75 lg:mt-6 lg:text-[1rem]">
                {about.lead}
              </p>
            </Reveal>
            <Reveal delay={0.18} className="hidden lg:block">
              <p className="mt-4 text-[0.92rem] leading-relaxed text-ink/60">
                {about.women}
              </p>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/60">
                {about.men}
              </p>
            </Reveal>
          </div>

          {/* Reduced motion: nobody walks in, so she simply stands in her place (desktop). */}
          {reduce && <TurnBrideStill className="z-10 hidden lg:block" />}

          {/* Panels */}
          <div className="absolute inset-x-0 bottom-0 h-[52svh] overflow-hidden lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[51vw]">
            <p className="eyebrow absolute left-[20%] top-28 z-0 hidden text-emerald-900/45 lg:block">
              What to expect in our chair
            </p>
            <ol
              aria-label="What to expect in our chair"
              className="absolute inset-0"
            >
              {womenReasons.map((reason, index) => (
                <Panel
                  key={reason.title}
                  index={index}
                  progress={scrollYProgress}
                  still={Boolean(reduce)}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
