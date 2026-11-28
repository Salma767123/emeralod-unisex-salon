"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { inView, silk } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Starting vertical offset in px. */
  y?: number;
  as?: "div" | "li" | "p" | "span";
};

/** Quiet fade-and-rise for supporting copy. */
export function Reveal({ children, className, delay = 0, y = 26, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 1, ease: silk, delay }}
    >
      {children}
    </Tag>
  );
}
