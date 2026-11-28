"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { back } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type FloatItem = {
  src: StaticImageData;
  /** Position and width of the object's box inside the scene. */
  className: string;
  /** Depth: 0 sits at the back and barely moves, 1+ is close to the lens. */
  layer: number;
  /** Resting rotation in degrees. */
  rot?: number;
  /** Lens blur for objects off the focal plane: px, or any CSS length (e.g. one that scales with the screen). */
  blur?: number | string;
  flip?: boolean;
  sizes: string;
};

type Props = {
  items: FloatItem[];
  /** Objects pop in once this turns true. */
  active: boolean;
  className?: string;
  /** Cursor parallax, in px of travel for a layer-1 object at the screen edge. */
  strength?: number;
  /** Seconds before the first object appears. */
  delay?: number;
};

const TAU = Math.PI * 2;

/**
 * A still life that never quite holds still. Every object drifts on its own
 * slow orbit, leans away from the cursor according to its depth, and is
 * nudged aside when the cursor comes close.
 *
 * One animation frame loop drives all of it by writing transforms straight
 * to the DOM (no React renders), and it sleeps while the scene is off screen.
 * Reduced motion: the objects are simply placed.
 */
export function FloatScene({ items, active, className, strength = 120, delay = 0 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const scene = root.current;
    if (!scene || reduce) return;

    const things = Array.from(scene.querySelectorAll<HTMLElement>("[data-float]")).map((node) => ({
      node,
      layer: Number(node.dataset.layer ?? 0.5),
      rot: Number(node.dataset.rot ?? 0),
      // Random phases and rates so no two objects move in step.
      phX: Math.random() * TAU,
      phY: Math.random() * TAU,
      phS: Math.random() * TAU,
      phR: Math.random() * TAU,
      kX: 0.85 + Math.random() * 0.3,
      kY: 0.85 + Math.random() * 0.3,
      rate: 0.75 + Math.random() * 0.55,
      pushX: 0,
      pushY: 0,
    }));

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const FLOAT_X = 8;
    const FLOAT_Y = 11;
    const FLOAT_ROT = 3.5;
    const BREATH = 0.013;
    const SPEED = 0.34;
    const LEAN = 3.2;
    const PUSH_RADIUS = 300;
    const PUSH = 36;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let last: number | null = null;
    let elapsed = 0;
    let frame = 0;
    let visible = false;

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
      mouseX = event.clientX;
      mouseY = event.clientY;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      mouseX = -9999;
      mouseY = -9999;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible) return;
      if (last === null) last = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      x += (targetX - x) * 0.055;
      y += (targetY - y) * 0.055;

      // Read every box first, then write, so the browser lays out once per frame.
      const near = mouseX > -9000;
      const boxes = near ? things.map((thing) => thing.node.getBoundingClientRect()) : null;

      things.forEach((thing, index) => {
        const t = elapsed * SPEED * thing.rate;
        const floatY = Math.sin(t + thing.phY) * FLOAT_Y;
        const floatX = Math.sin(t * 0.6 + thing.phX) * FLOAT_X;
        const scale = 1 + Math.sin(t * 0.35 + thing.phS) * BREATH;
        const floatRot = Math.sin(t * 0.5 + thing.phR) * FLOAT_ROT;

        const leanX = x * -strength * thing.layer * thing.kX;
        const leanY = y * -strength * 0.7 * thing.layer * thing.kY;
        const leanRot = (x * LEAN + y * LEAN * 0.6) * thing.layer;

        let pushX = 0;
        let pushY = 0;
        if (boxes) {
          const box = boxes[index];
          const dx = mouseX - (box.left + box.width / 2);
          const dy = mouseY - (box.top + box.height / 2);
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < PUSH_RADIUS) {
            const force = (1 - distance / PUSH_RADIUS) * PUSH;
            pushX = (-dx / distance) * force;
            pushY = (-dy / distance) * force;
          }
        }
        thing.pushX += (pushX - thing.pushX) * 0.04;
        thing.pushY += (pushY - thing.pushY) * 0.04;

        thing.node.style.transform =
          `translate3d(${(leanX + floatX + thing.pushX).toFixed(2)}px, ${(leanY + floatY + thing.pushY).toFixed(2)}px, 0) ` +
          `rotate(${(thing.rot + floatRot + leanRot).toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      });

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = null;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(scene);

    if (fine) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, strength]);

  return (
    <div ref={root} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {items.map((item, index) => (
        <div
          key={index}
          data-float
          data-layer={item.layer}
          data-rot={item.rot ?? 0}
          className={cn("absolute will-change-transform", item.className)}
          style={{ transform: `rotate(${item.rot ?? 0}deg)` }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.9, ease: back, delay: active ? delay + index * 0.07 : 0 }}
          >
            <Image
              src={item.src}
              alt=""
              sizes={item.sizes}
              className={cn(
                "h-auto w-full drop-shadow-[0_22px_26px_rgba(2,18,13,0.45)]",
                item.flip && "-scale-x-100",
              )}
              style={
                item.blur
                  ? { filter: `blur(${typeof item.blur === "number" ? `${item.blur}px` : item.blur})` }
                  : undefined
              }
            />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
