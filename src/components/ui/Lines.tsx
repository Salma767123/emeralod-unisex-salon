"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { inView, silk } from "@/lib/motion";
import { cn } from "@/lib/cn";

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
};

type Props = {
  /** One entry per visual line. Each line rises out of its own mask. */
  lines: ReactNode[];
  as?: keyof typeof tags;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
};

/**
 * Headline reveal: every line slides up from behind a clipping mask.
 * The padding/negative margin pair keeps descenders and italic overhang
 * from being cut off by the mask.
 */
export function Lines({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: Props) {
  const Tag = tags[as];
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: inView };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        <span
          key={i}
          className="-mx-[0.08em] -mb-[0.16em] block overflow-hidden px-[0.08em] pb-[0.16em]"
        >
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            variants={{
              hidden: { y: "118%" },
              show: { y: "0%", transition: { duration: 1.15, ease: silk } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
