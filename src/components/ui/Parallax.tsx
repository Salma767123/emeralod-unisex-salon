"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  children: ReactNode;
  className?: string;
  /** Total drift in px across one pass through the viewport. Negative = rises faster. */
  distance?: number;
  /** Optional rotation (deg) gained across the pass. */
  rotate?: number;
};

/** Moves its children at a different speed from the page as they scroll past. */
export function Parallax({ children, className, distance = 80, rotate = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const d = reduce ? 0 : distance;
  const r = reduce ? 0 : rotate;
  const y = useTransform(scrollYProgress, [0, 1], [d, -d]);
  const rot = useTransform(scrollYProgress, [0, 1], [-r, r]);

  return (
    <motion.div ref={ref} className={className} style={{ y, rotate: rot }}>
      {children}
    </motion.div>
  );
}
