"use client";

import Image, { type StaticImageData } from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { men } from "@/lib/images";
import { inView, silk } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Step = {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position, so the subject stays in the panel at every width. */
  focus: string;
  /** How far, and which way, this panel's photograph travels against the scroll. */
  depth: number;
};

const steps: Step[] = [
  {
    title: "Consult",
    text: "We look at your hair, ask how you wear it and what you want changed. Two minutes that save twenty.",
    image: men.approachConversation,
    alt: "Barber with scissors and comb talking and laughing with a client in the chair as the client explains what he wants",
    focus: "60% 35%",
    depth: 1,
  },
  {
    title: "Work",
    text: "Scissors, clippers or both. We work methodically, and we show you the back before we call it done.",
    image: men.fadeDetail,
    alt: "Comb and clippers refining the fade at a client's temple",
    focus: "55% 50%",
    depth: -1.4,
  },
  {
    title: "Finish",
    text: "Styled, cleaned up and explained, so you can repeat it tomorrow morning without us.",
    image: men.finishMirror,
    alt: "Stylist holding up a hand mirror so a bearded client can check his finished hairstyle",
    focus: "32% 40%",
    depth: 0.8,
  },
];

// The statement, word by word. The last three words carry the emphasis.
const STATEMENT =
  "Men's grooming at Emerald is not a quick trim between other things. It gets its own chair, its own time and its own attention.".split(
    " ",
  );
const ACCENT_FROM = STATEMENT.length - 3;

type WordProps = {
  word: string;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
};

/** One word of the statement: dim until the scroll reaches it. */
function Word({ word, index, progress, still }: WordProps) {
  const start = index / STATEMENT.length;
  const end = Math.min(1, (index + 3.5) / STATEMENT.length);
  const opacity = useTransform(progress, (value: number) =>
    still ? 1 : 0.2 + 0.8 * Math.min(1, Math.max(0, (value - start) / (end - start))),
  );
  return (
    <motion.span style={{ opacity }} className={index >= ACCENT_FROM ? "italic text-gold-400" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

type CutProps = {
  step: Step;
  index: number;
  open: boolean;
  onOpen: () => void;
  /** 0 → 1 as the band crosses the screen. */
  pass: MotionValue<number>;
  /** Cursor position across the band, -0.5 → 0.5. */
  pointer: MotionValue<number>;
  still: boolean;
};

/**
 * One slanted panel of the band.
 *
 * The slant is a skew on the panel; the photograph and the copy inside are
 * skewed back by the same amount, so they sit upright (and are drawn exactly,
 * with no resampling) inside a slanted window. Wide screens slant the sides
 * of upright panels; narrow ones stack the panels and slant their top and
 * bottom edges instead.
 */
function Cut({ step, index, open, onOpen, pass, pointer, still }: CutProps) {
  // The photograph drifts against the scroll and leans with the cursor; each
  // panel has its own depth, so the three never move together.
  const y = useTransform(() => `${still ? 0 : (pass.get() - 0.5) * step.depth * 10}%`);
  const x = useTransform(() => (still ? 0 : Math.round(pointer.get() * step.depth * -26)));
  const numeralY = useTransform(() => (still ? 0 : Math.round((pass.get() - 0.5) * step.depth * -54)));

  return (
    <motion.li
      data-open={open}
      onMouseEnter={onOpen}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 1.15, ease: silk, delay: index * 0.13 }}
      className="group/cut relative h-[5.5rem] min-w-0 transition-[height,flex-grow] duration-[900ms] ease-curtain data-[open=true]:h-[23rem] lg:h-full lg:flex-[1_1_0%] lg:data-[open=true]:h-full lg:data-[open=true]:flex-[2.5_1_0%]"
    >
      <div className="relative size-full -skew-y-[3deg] overflow-hidden bg-emerald-900 lg:skew-y-0 lg:-skew-x-[9deg]">
        {/* Photograph, set upright again and given room to travel */}
        <div className="absolute -inset-y-4 inset-x-0 skew-y-[3deg] lg:inset-y-0 lg:-inset-x-16 lg:skew-x-[9deg] lg:skew-y-0">
          <motion.div style={{ x, y }} className="absolute -inset-x-10 -inset-y-[9%]">
            <Image
              src={step.image}
              alt={step.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              placeholder="blur"
              className="object-cover grayscale transition-[filter] duration-[1100ms] ease-silk group-data-[open=true]/cut:grayscale-[0.3]"
              style={{ objectPosition: step.focus }}
            />
          </motion.div>
          {/* Closed panels sit in shadow; every panel darkens toward its caption */}
          <div className="absolute inset-0 bg-emerald-950/65 transition-opacity duration-[900ms] group-data-[open=true]/cut:opacity-0" />
          <div className="absolute inset-0 bg-linear-to-t from-emerald-950/90 via-emerald-950/25 to-transparent" />
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gold-400 transition-transform duration-[900ms] ease-curtain group-data-[open=true]/cut:scale-x-100"
        />

        {/* Copy, upright. The paddings keep it clear of the slanted corners. */}
        <div className="absolute inset-0 flex skew-y-[3deg] items-center justify-between gap-4 px-6 lg:skew-x-[9deg] lg:skew-y-0 lg:flex-col lg:items-stretch lg:px-0">
          <motion.span
            aria-hidden="true"
            style={{ y: numeralY }}
            className="stroke-text display-bold order-2 text-4xl [--stroke:var(--color-gold-400)] group-data-[open=true]/cut:self-start group-data-[open=true]/cut:pt-6 lg:order-none lg:self-start lg:pl-[4.8rem] lg:pt-7 lg:text-5xl"
          >
            0{index + 1}
          </motion.span>
          <div className="min-w-0 group-data-[open=true]/cut:self-end group-data-[open=true]/cut:pb-7 lg:self-stretch lg:pb-8 lg:pl-8 lg:pr-[4.8rem]">
            <p className="eyebrow hidden text-gold-300 opacity-0 transition-opacity duration-700 group-data-[open=true]/cut:opacity-100 lg:block">
              Step {index + 1} of {steps.length}
            </p>
            <h3 className="display-bold text-xl lg:mt-3 lg:text-[1.7rem]">
              <button
                type="button"
                aria-expanded={open}
                onClick={onOpen}
                onFocus={onOpen}
                className="text-left uppercase after:absolute after:inset-0"
              >
                {step.title}
              </button>
            </h3>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[900ms] ease-curtain group-data-[open=true]/cut:grid-rows-[1fr]">
              <p className="overflow-hidden text-[0.98rem] leading-relaxed text-cream-50/80 lg:max-w-md">
                <span className="block pt-3">{step.text}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

/**
 * Grooming introduction, part two: the statement and the three-step approach.
 * (Part one, the photograph that opens to fill the screen under "A good cut
 * starts with a good question", is the last beat of the hero sequence in
 * Hero.tsx, so that the two can blend into each other.)
 *
 * The statement lights up word by word as it is scrolled through. Under it
 * the three steps are a band of slanted panels, cut on the same diagonal as a
 * barber's pole: the panel in play opens wide and comes into colour while the
 * others stand in shadow. Scrolling moves the play from one step to the next,
 * pointing at (or tapping) a panel takes it there directly, and behind each
 * slanted window the photograph drifts at its own speed.
 */
export function Approach() {
  const statement = useRef<HTMLParagraphElement>(null);
  const band = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const lastFromScroll = useRef(0);

  const { scrollYProgress: reading } = useScroll({ target: statement, offset: ["start 0.86", "end 0.5"] });
  const { scrollYProgress: pass } = useScroll({ target: band, offset: ["start end", "end start"] });
  // The step in play follows the band up the screen. It only acts when the
  // scroll crosses into a new third, so a panel chosen by hand stays chosen
  // until then.
  const { scrollYProgress: play } = useScroll({ target: band, offset: ["start 0.78", "end 0.42"] });
  useMotionValueEvent(play, "change", (value) => {
    const next = Math.min(steps.length - 1, Math.floor(value * steps.length));
    if (next !== lastFromScroll.current) {
      lastFromScroll.current = next;
      setActive(next);
    }
  });

  const px = useMotionValue(0);
  const pointer = useSpring(px, { stiffness: 70, damping: 20, mass: 0.6 });
  const onPointerMove = (event: PointerEvent<HTMLOListElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
  };

  return (
    <section aria-labelledby="approach-title" className="relative z-10 overflow-x-clip bg-emerald-950 text-cream-50">
      {/* The section arrives point-first: a shallow wedge that rises over the
          photo wall above it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[8vw] bg-emerald-950 [clip-path:polygon(0_100%,50%_0,100%_100%)]"
      />

      <div className="shell grid gap-x-12 gap-y-8 pt-24 lg:grid-cols-12 lg:items-end lg:pt-36">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow text-gold-400">How a visit runs</p>
          </Reveal>
          <p
            id="approach-title"
            ref={statement}
            className="display mt-6 max-w-[26ch] text-[clamp(1.6rem,2.7vw,2.8rem)] leading-[1.1]"
          >
            {STATEMENT.map((word, index) => (
              <Word key={`${word}-${index}`} word={word} index={index} progress={reading} still={reduce} />
            ))}
          </p>
        </div>
        <Reveal delay={0.15} className="max-w-xs text-[0.98rem] leading-relaxed text-cream-50/60 lg:col-span-3 lg:col-start-10 lg:pb-2">
          Three steps, in the same order, every time. Choose a panel to open it, or just keep
          scrolling.
        </Reveal>
      </div>

      <div className="shell pb-24 pt-14 lg:pb-32 lg:pt-20">
        <ol
          ref={band}
          onPointerMove={onPointerMove}
          onPointerLeave={() => px.set(0)}
          className="flex flex-col gap-2.5 lg:h-[64vh] lg:max-h-[640px] lg:min-h-[460px] lg:flex-row lg:gap-3 lg:px-[3.2vw]"
        >
          {steps.map((step, index) => (
            <Cut
              key={step.title}
              step={step}
              index={index}
              open={active === index}
              onOpen={() => setActive(index)}
              pass={pass}
              pointer={pointer}
              still={reduce}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
