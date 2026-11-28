"use client";

import { motion } from "motion/react";
import { back, inView } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Segment = string | { text: string; className?: string };

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
};

type Props = {
  /** One entry per visual line. A line is plain text or a list of styled segments. */
  lines: Array<Segment | Segment[]>;
  as?: keyof typeof tags;
  id?: string;
  className?: string;
  /** Display of each line. Default is one block per line; pass e.g. "block lg:inline" to merge lines on wide screens. */
  lineClassName?: string;
  /** Unit that travels: single letters, or whole words (quieter, for longer lines). */
  by?: "chars" | "words";
  /** Controlled: plays once this turns true. Leave out to play when scrolled into view. */
  active?: boolean;
  delay?: number;
  duration?: number;
  /** Seconds between the first unit starting and the last. */
  spread?: number;
};

const plain = (segment: Segment) => (typeof segment === "string" ? segment : segment.text);

/**
 * Headline that arrives letter by letter: each letter rises out of its
 * word's mask and overshoots a touch before settling.
 *
 * Assistive tech gets the sentence once, through `aria-label`; the split
 * letters themselves are hidden from it.
 */
export function SplitText({
  lines,
  as = "h2",
  id,
  className,
  lineClassName = "block",
  by = "chars",
  active,
  delay = 0,
  duration = 0.75,
  spread = 0.4,
}: Props) {
  const Tag = tags[as];
  const normalised = lines.map((line) => (Array.isArray(line) ? line : [line]));
  const label = normalised.map((line) => line.map(plain).join("")).join(" ");

  // Count the travelling units first so the stagger covers exactly `spread`.
  const total = normalised.reduce(
    (sum, line) =>
      sum +
      line.reduce((n, segment) => {
        const words = plain(segment).split(" ").filter(Boolean);
        return n + (by === "chars" ? words.join("").length : words.length);
      }, 0),
    0,
  );

  let unit = 0;
  const step = total > 1 ? spread / (total - 1) : 0;
  const rise = (index: number) => ({
    hidden: { y: "115%" },
    show: { y: "0%", transition: { duration, ease: back, delay: delay + index * step } },
  });

  const trigger =
    active === undefined
      ? { whileInView: "show", viewport: inView }
      : { animate: active ? "show" : "hidden" };

  return (
    <Tag id={id} className={className} aria-label={label} initial="hidden" {...trigger}>
      {normalised.map((line, lineIndex) => (
        <span key={lineIndex} aria-hidden="true" className={lineClassName}>
          {line.map((segment, segmentIndex) => {
            const words = plain(segment).split(" ");
            const tone = typeof segment === "string" ? undefined : segment.className;
            return words.map((word, wordIndex) => {
              if (!word) return wordIndex < words.length - 1 ? " " : null;
              const key = `${segmentIndex}-${wordIndex}`;
              const space = wordIndex < words.length - 1 ? " " : null;
              return (
                <span key={key}>
                  {/* Padding + negative margin: room for the overshoot, descenders and italics. */}
                  <span className="-mx-[0.06em] -my-[0.14em] inline-block overflow-hidden px-[0.06em] py-[0.14em] align-bottom">
                    {by === "chars" ? (
                      <span className={cn("inline-block whitespace-nowrap", tone)}>
                        {Array.from(word).map((letter, letterIndex) => (
                          <motion.span
                            key={letterIndex}
                            className="inline-block will-change-transform"
                            variants={rise(unit++)}
                          >
                            {letter}
                          </motion.span>
                        ))}
                      </span>
                    ) : (
                      <motion.span
                        className={cn("inline-block will-change-transform", tone)}
                        variants={rise(unit++)}
                      >
                        {word}
                      </motion.span>
                    )}
                  </span>
                  {space}
                </span>
              );
            });
          })}
        </span>
      ))}
    </Tag>
  );
}
