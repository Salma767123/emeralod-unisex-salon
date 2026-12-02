"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  bride,
  BRIDE_ASPECT,
  BRIDE_MASK,
  BrideShadow,
  FRAME_BACKDROP,
  FRAME_DROP,
  FRAME_SHARE,
  FRAME_ZOOM,
} from "@/components/women/BridePortrait";
import { BEATS, clamp, easeInOut, HERO_BRIDE_BOX, through } from "@/components/women/handoff";
import { setBrideAway } from "@/lib/bride-handoff";
import { cn } from "@/lib/cn";

/** rest: she is the hero's own image · travel: this layer draws her · landed: the frame draws her */
export type BridePhase = "rest" | "travel" | "landed";

type Geometry = {
  /** Offset from her hero position to the frame. */
  tx: number;
  ty: number;
  /** Frame width ÷ her width in the hero. */
  scale: number;
  /** Centre of the frame-shaped part of her box (transform origin), from the box's top. */
  originY: number;
  /** What the frame trims off the bottom of her box, and the arch's radius, both before scaling. */
  trim: number;
  radius: number;
};

type Props = {
  /** Hand-off progress, 0–1 (see `handoff.ts`). */
  progress: MotionValue<number>;
  /** The pinned, screen-sized box this layer lives in, and the first card's arch frame. */
  container: RefObject<HTMLElement | null>;
  frame: RefObject<HTMLElement | null>;
  /** Resting tilt of the frame's card, in degrees. */
  tilt: number;
  onPhase: (phase: BridePhase) => void;
};

/**
 * The bride during the hand-off from hero to services.
 *
 * She is the one thing that does not leave. While the arch behind her opens
 * onto the next scene this layer keeps her in front of it; then it shrinks
 * her into the first service's frame, crops her to its arch and brings up
 * the emerald behind her. Once she is home, the frame's own copy is switched
 * on and this one off; the two are drawn identically (`BridePortrait`), so
 * the swap cannot be seen.
 *
 * Everything is a transform or a clip-path on one element. The start and end
 * boxes are measured from the real layout, so it holds at any screen size.
 */
export function BrideTraveller({ progress, container, frame, tilt, onPhase }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const geometry = useRef<Geometry | null>(null);
  // Bumped after every measurement, so the values below re-run even when the
  // page is not being scrolled (first paint, window resize).
  const measured = useMotionValue(0);
  const [phase, setPhase] = useState<BridePhase>("rest");

  useEffect(() => {
    const measure = () => {
      const containerEl = container.current;
      const frameEl = frame.current;
      const boxEl = box.current;
      if (!containerEl || !frameEl || !boxEl) return;
      const containerBox = containerEl.getBoundingClientRect();
      const frameBox = frameEl.getBoundingClientRect();
      const width = boxEl.offsetWidth;
      const height = boxEl.offsetHeight;
      if (!width || !frameBox.width) return;

      const scale = frameBox.width / width;
      const frameHeight = frameBox.height / scale;
      const originY = frameHeight / 2;
      geometry.current = {
        // She stands centred at the bottom of the screen; the frame sits where the stage puts it.
        tx: frameBox.left - containerBox.left + frameBox.width / 2 - containerEl.clientWidth / 2,
        ty:
          frameBox.top -
          containerBox.top +
          frameBox.height / 2 -
          (containerEl.clientHeight - height + originY),
        scale,
        originY,
        trim: Math.max(0, height - frameHeight),
        radius: width / 2,
      };
      measured.set(measured.get() + 1);
    };

    measure();
    // Watch her own box and the frame as well as the screen: either can change
    // size without the window resizing (a layout change, fonts, a hot reload),
    // and a stale measure makes her travel at the wrong scale, then snap.
    const observer = new ResizeObserver(measure);
    for (const el of [container.current, frame.current, box.current]) {
      if (el) observer.observe(el);
    }
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [container, frame, measured]);

  // 0 → 1 as she moves into the frame, eased so she sets off and settles gently.
  const t = useTransform(progress, (value) => easeInOut(through(value, BEATS.bride[0], BEATS.bride[1])));

  const x = useTransform<number, number>([t, measured], ([p]) => p * (geometry.current?.tx ?? 0));
  const y = useTransform<number, number>([t, measured], ([p]) => p * (geometry.current?.ty ?? 0));
  // A small swell while the doorway opens behind her, before she settles down to size.
  const scale = useTransform<number, number>([t, progress, measured], ([p, value]) => {
    const swell = 1 + 0.035 * Math.sin(Math.PI * through(value, 0.02, BEATS.bride[0] + 0.08));
    return (1 + ((geometry.current?.scale ?? 1) - 1) * p) * swell;
  });
  const rotate = useTransform(t, (p) => p * tilt);
  const clipPath = useTransform<number, string>([t, measured], ([p]) => {
    // Until she sets off nothing is cropped, and her shadow reaches past her box.
    if (p <= 0) return "none";
    const trim = (geometry.current?.trim ?? 0) * p;
    // The arch rounds off early, well before the bottom is trimmed.
    const radius = (geometry.current?.radius ?? 0) * clamp(p / 0.45);
    return `inset(0px 0px ${trim.toFixed(2)}px 0px round ${radius.toFixed(2)}px ${radius.toFixed(2)}px 0px 0px)`;
  });
  const originY = useTransform(measured, () =>
    geometry.current ? `${geometry.current.originY.toFixed(2)}px` : "50%",
  );
  // The emerald behind her is arch-shaped from the start, so as it comes up
  // it already reads as her frame, and the crop that follows has a reason.
  const backdrop = useTransform(t, (p) => clamp((p - 0.06) / 0.4));
  const zoom = useTransform(t, (p) => 1 + (FRAME_ZOOM - 1) * p);
  const drop = useTransform(t, (p) => `${FRAME_DROP * p}%`);
  // Her shadow belongs to the emerald hero: it goes as the cream stage opens behind her.
  const shadow = useTransform(progress, (value) => 1 - through(value, 0.03, 0.14));

  useMotionValueEvent(progress, "change", (value) => {
    const next: BridePhase = value < 0.008 ? "rest" : value < BEATS.landed ? "travel" : "landed";
    setPhase((current) => (current === next ? current : next));
  });

  useEffect(() => {
    onPhase(phase);
    setBrideAway(phase !== "rest");
  }, [phase, onPhase]);
  // Leaving the page: give the hero its bride back.
  useEffect(() => () => setBrideAway(false), []);

  return (
    <motion.div
      ref={box}
      aria-hidden="true"
      style={{
        x,
        y,
        scale,
        rotate,
        clipPath,
        originX: 0.5,
        originY,
        visibility: phase === "travel" ? "visible" : "hidden",
      }}
      className={cn("pointer-events-none z-20 will-change-transform", HERO_BRIDE_BOX, BRIDE_ASPECT)}
    >
      <motion.div
        style={{ opacity: backdrop, height: `${FRAME_SHARE * 100}%` }}
        className={cn("arch absolute inset-x-0 top-0", FRAME_BACKDROP)}
      />
      <motion.div style={{ y: drop, scale: zoom, originY: 0 }} className="absolute inset-0">
        <motion.div style={{ opacity: shadow }} className="absolute inset-0">
          <BrideShadow />
        </motion.div>
        <Image
          src={bride.src}
          alt=""
          fill
          loading="eager"
          quality={bride.quality}
          sizes={bride.sizes}
          className={cn("object-cover", BRIDE_MASK)}
        />
      </motion.div>
    </motion.div>
  );
}
