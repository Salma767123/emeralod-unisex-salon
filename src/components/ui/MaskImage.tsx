"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { curtain, inView } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const closed = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
} as const;

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  /** Sizing/aspect classes for the frame, e.g. "aspect-[3/4] w-full". */
  className?: string;
  imageClassName?: string;
  /** Edge the mask opens from. */
  from?: keyof typeof closed;
  delay?: number;
  /** Extra travel (px) the photo drifts inside its frame while scrolling. */
  parallax?: number;
  focus?: string;
  preload?: boolean;
};

/**
 * Photograph revealed by an opening mask while the image inside settles
 * from a slight zoom — the site's default way of introducing a picture.
 */
export function MaskImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  from = "up",
  delay = 0,
  parallax = 0,
  focus,
  preload,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = reduce ? 0 : parallax;
  const y = useTransform(scrollYProgress, [0, 1], [-travel, travel]);

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      initial={{ clipPath: closed[from] }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={inView}
      transition={{ duration: 1.35, ease: curtain, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.22 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: 1.9, ease: curtain, delay }}
      >
        <motion.div
          className="absolute inset-x-0"
          style={{ y, top: -Math.abs(parallax), bottom: -Math.abs(parallax) }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            placeholder="blur"
            preload={preload}
            className={cn("object-cover", imageClassName)}
            style={focus ? { objectPosition: focus } : undefined}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
