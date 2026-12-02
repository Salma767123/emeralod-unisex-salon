"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { menHighlights } from "@/content/men";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const tones = [
  "bg-emerald-900 text-cream-50",
  "bg-emerald-800 text-cream-50",
  "bg-cream-100 text-ink",
  "bg-emerald-900 text-cream-50",
  "bg-gold-400 text-emerald-950",
];

type CardProps = {
  index: number;
  progress: MotionValue<number>;
  item: (typeof menHighlights)[number];
};

function Card({ index, progress, item }: CardProps) {
  const total = menHighlights.length;
  const reduce = useReducedMotion();
  // Each sheet settles slightly smaller as the ones after it land on top.
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, reduce ? 1 : 1 - (total - 1 - index) * 0.035],
  );
  const flip = index % 2 === 1;

  return (
    <div className="sticky" style={{ top: `calc(5.5rem + ${index * 1.1}rem)` }}>
      <motion.article
        style={{ scale }}
        className={cn(
          "group/card relative mb-6 grid h-[76svh] min-h-[540px] origin-top grid-rows-[minmax(0,1fr)_auto] overflow-hidden lg:grid-cols-2 lg:grid-rows-1",
          tones[index],
        )}
      >
        <div className={cn("relative overflow-hidden", flip && "lg:order-2")}>
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 46vw, 92vw"
            placeholder="blur"
            className="object-cover grayscale contrast-[1.05] transition-[filter,transform] duration-[1200ms] ease-silk group-hover/card:scale-[1.03] group-hover/card:grayscale-0 max-lg:grayscale-0 [@media(hover:none)]:grayscale-0"
            style={{ objectPosition: item.focus }}
          />
        </div>
        <div className="relative flex flex-col justify-between gap-4 p-6 lg:p-14">
          <p className="flex items-baseline justify-between text-[0.66rem] font-medium uppercase tracking-[0.28em] opacity-70">
            <span>Highlight</span>
            <span>
              0{index + 1} / 0{total}
            </span>
          </p>
          <div>
            <p
              aria-hidden="true"
              className="stroke-text display-bold text-[clamp(3rem,6vw,6rem)] leading-[0.8] opacity-45"
            >
              0{index + 1}
            </p>
            <h3 className="display-bold mt-4 text-[clamp(1.4rem,2.5vw,2.6rem)]">{item.title}</h3>
            <p className="mt-4 max-w-md leading-relaxed opacity-75 lg:text-[1.06rem]">{item.text}</p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Hair & grooming highlights as a stack of sheets. Each one sticks near the
 * top of the screen and the next slides over it, so the five subjects read
 * like prints being laid on a table.
 */
export function Highlights() {
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section className="bg-emerald-950 pb-28 text-cream-50 lg:pb-40">
      <div className="shell">
        <SectionIntro
          voice="bold"
          eyebrow="Hair & grooming highlights"
          lines={["Five frames,", <span key="f" className="text-gold-400">one finish.</span>]}
        >
          What we spend most of our time on, from the cut that suits right now to the details
          that make it last.
        </SectionIntro>
        <div ref={stack} className="mt-16 lg:mt-20">
          {menHighlights.map((item, index) => (
            <Card key={item.title} index={index} progress={scrollYProgress} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
