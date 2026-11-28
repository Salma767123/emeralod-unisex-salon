"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { useFinePointer } from "@/lib/use-fine-pointer";

type Props = {
  children: ReactNode;
  className?: string;
  /** Share of the cursor's offset from centre that the element follows. */
  strength?: number;
};

/**
 * Pulls its content toward the cursor while hovered and lets it spring back
 * with a little wobble on leave. Mouse/trackpad only; inert on touch.
 */
export function Magnetic({ children, className, strength = 0.35 }: Props) {
  const fine = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 190, damping: 11, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const follow = (event: MouseEvent<HTMLDivElement>) => {
    if (!fine) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Measure from where the element rests, not where the pull has moved it.
    const cx = rect.left + rect.width / 2 - sx.get();
    const cy = rect.top + rect.height / 2 - sy.get();
    x.set((event.clientX - cx) * strength);
    y.set((event.clientY - cy) * strength);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={className ?? "inline-block"}
      style={{ x: sx, y: sy }}
      onMouseMove={follow}
      onMouseLeave={release}
    >
      {children}
    </motion.div>
  );
}
