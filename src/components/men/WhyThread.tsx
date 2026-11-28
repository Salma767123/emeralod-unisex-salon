"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Lines } from "@/components/ui/Lines";
import { MaskImage } from "@/components/ui/MaskImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { menReasons } from "@/content/men";
import { cut, men } from "@/lib/images";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * "Why choose Emerald" for the men's edit: five points strung on a single
 * gold thread that draws itself down the page as you read.
 */
export function WhyThread() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.55"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section className="overflow-x-clip bg-emerald-950 py-28 text-cream-50 lg:py-40">
      <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow text-gold-400">Why choose Emerald</p>
            </Reveal>
            <Lines
              className="display-bold mt-6 text-[clamp(2.1rem,4.4vw,4.6rem)]"
              lines={["Reasons", "to sit", <span key="d" className="text-gold-400">down.</span>]}
            />
            <div className="relative mt-12 w-[78%]">
              <MaskImage
                src={men.salonFloor}
                alt="Barber in an apron working on a seated client in a dark, modern salon"
                sizes="(min-width: 1024px) 30vw, 70vw"
                className="aspect-[4/5] w-full"
                imageClassName="grayscale contrast-[1.05]"
                parallax={30}
              />
              <Parallax distance={-70} rotate={10} className="absolute -right-[24%] bottom-[8%] w-[42%] lg:-right-[32%] lg:w-[46%]">
                <Image
                  src={cut.shavingBrush}
                  alt=""
                  sizes="180px"
                  className="motion-pause h-auto w-full rotate-12 animate-drift drop-shadow-[0_18px_22px_rgba(0,0,0,0.5)]"
                />
              </Parallax>
            </div>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-cream-50/15">
            <motion.span style={{ scaleY }} className="block size-full origin-top bg-gold-400" />
          </span>
          {menReasons.map((reason, index) => (
            <Reveal as="li" key={reason.title} className="relative py-10 pl-12 lg:py-14 lg:pl-20">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[2.95rem] size-[11px] rotate-45 bg-gold-400 lg:top-[3.95rem]"
              />
              <p className="font-serif text-lg italic text-gold-400">0{index + 1}</p>
              <h3 className="display-bold mt-3 text-[clamp(1.45rem,2.5vw,2.6rem)]">{reason.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-cream-50/70 lg:text-[1.06rem]">{reason.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
