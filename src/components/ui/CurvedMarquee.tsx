"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  /** Words set along the wave, in order. They repeat to fill the line. */
  words: string[];
  className?: string;
};

const REPEAT = 6;

/**
 * A line of type riding a wave. It idles forward slowly and picks up speed
 * from the page's scroll: scroll down and it runs ahead, scroll up and it
 * runs back, then eases off. Decorative, so hidden from assistive tech.
 */
export function CurvedMarquee({ words, className }: Props) {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const text = useRef<SVGTextElement>(null);
  const path = useRef<SVGTextPathElement>(null);
  const reduce = useReducedMotion();

  const phrase = `${words.join("  ·  ")}  ·  `;

  useEffect(() => {
    const line = text.current;
    const runner = path.current;
    const root = svg.current;
    if (!line || !runner || !root || reduce) return;

    let loop = 0;
    const measure = () => {
      try {
        loop = line.getComputedTextLength() / REPEAT;
      } catch {
        loop = 0;
      }
    };
    measure();
    // Web fonts change the measure; take it again once they have loaded.
    document.fonts?.ready.then(measure).catch(() => {});

    const IDLE = 0.55;
    const FRICTION = 0.94;
    const GAIN = 0.05;
    const LIMIT = 46;

    let offset = 0;
    let velocity = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let visible = false;

    const tick = () => {
      frame = 0;
      if (!visible) return;
      const y = window.scrollY;
      velocity = Math.max(-LIMIT, Math.min(LIMIT, velocity + (y - lastY) * GAIN));
      lastY = y;
      velocity *= FRICTION;
      offset += velocity + IDLE;
      if (loop > 0) offset = ((offset % loop) + loop) % loop;
      runner.setAttribute("startOffset", `${(-offset).toFixed(2)}`);
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        lastY = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(root);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  return (
    <svg
      ref={svg}
      viewBox="0 12 1440 244"
      aria-hidden="true"
      className={cn("block w-full overflow-visible", className)}
    >
      <path id={id} d="M-120 214C180 46 468 318 742 176S1228 34 1560 196" fill="none" />
      <text
        ref={text}
        className="fill-current font-serif italic"
        style={{ fontSize: 60, letterSpacing: "-0.01em", fontVariationSettings: '"SOFT" 60' }}
      >
        <textPath ref={path} href={`#${id}`} startOffset="0">
          {phrase.repeat(REPEAT)}
        </textPath>
      </text>
    </svg>
  );
}
