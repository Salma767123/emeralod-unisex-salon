"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FloatScene, type FloatItem } from "@/components/ui/FloatScene";
import {
  bride,
  BRIDE_ASPECT,
  BRIDE_MASK,
  BrideShadow,
} from "@/components/women/BridePortrait";
import {
  BEATS,
  easeOut,
  HANDOFF,
  HERO_ARCH_BOX,
  HERO_BRIDE_BOX,
  through,
} from "@/components/women/handoff";
import { RoundCta } from "@/components/ui/RoundCta";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import { whatsappLink } from "@/config/site";
import { useBrideAway } from "@/lib/bride-handoff";
import { cn } from "@/lib/cn";
import { cut } from "@/lib/images";
import { useIntroDone } from "@/lib/intro";
import { back, curtain, silk } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The still life around the bride: a small eyeshadow palette
 * high on the left, lipstick at mid-height on the right, and two brushes
 * entering from the top and bottom edges. The brushes' handles run out of
 * the photograph they were cut from, so they are placed with that end off
 * screen. `layer` is depth: a higher value reacts more strongly to the cursor.
 */
const stillLife: FloatItem[] = [
  {
    src: cut.eyeshadowPalette,
    className:
      "left-[3vw] top-[39%] w-[18vw] lg:left-[4.5vw] lg:top-[calc(33%-4.2vw)] lg:w-[7.8vw]",
    layer: 0.5,
    rot: -14,
    sizes: "(min-width: 1024px) 8vw, 18vw",
  },
  {
    src: cut.lipstickRed,
    className:
      "right-[2vw] top-[37%] w-[23vw] lg:right-[5vw] lg:top-[calc(50%-4.1vw)] lg:w-[10.5vw]",
    layer: 0.6,
    rot: 12,
    sizes: "(min-width: 1024px) 11vw, 24vw",
  },
  {
    src: cut.brushPowderBlack,
    className: "right-[5vw] top-[-22vw] w-[13vw] lg:right-[20.5vw] lg:top-[-10.5vw] lg:w-[6.2vw]",
    layer: 0.8,
    rot: 20,
    sizes: "(min-width: 1024px) 7vw, 14vw",
  },
  {
    src: cut.brushBufferBlack,
    className: "bottom-[-14vw] left-[27vw] hidden w-[5.4vw] lg:block",
    layer: 0.85,
    rot: 192,
    blur: 2.5,
    sizes: "6vw",
  },
];

/**
 * Women's hero.
 *
 * A full-screen emerald stage: the headline arriving letter by letter, the
 * bride rising in front of a gold arch, and a still life of makeup tools
 * that floats and leans away from the cursor.
 *
 * It stays pinned while the hand-off to the services slider plays
 * (`handoff.ts`). In that stretch the hero clears its own stage: the headline
 * lifts away, the copy and buttons fade, and the still life flies outward
 * past the edges. The gold arch then opens into the slider (which draws that
 * part itself, on top), and the bride is carried into the first service's
 * frame by `BrideTraveller`.
 */
export function WomenHero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const away = useBrideAway();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const k = reduce ? 0 : 1;

  // The section is pinned for exactly the hand-off, so its scroll progress is
  // the hand-off's. Function form on purpose: these depend on `k`, which is
  // only known after hydration, and array ranges can be frozen at mount.
  const leaving = (value: number) => k * easeOut(through(value, BEATS.heroExit[0], BEATS.heroExit[1]));
  const titleY = useTransform(scrollYProgress, (value) => -130 * leaving(value));
  const titleFade = useTransform(scrollYProgress, (value) => 1 - leaving(value));
  // The still life rushes outward past the screen edges, nearest things first.
  const sceneScale = useTransform(scrollYProgress, (value) => 1 + 0.7 * k * through(value, 0, 0.5));
  const sceneFade = useTransform(scrollYProgress, (value) => 1 - k * through(value, 0.14, 0.46));
  // Copy and buttons sink and fade first, and stop taking clicks once gone.
  const chromeFade = useTransform(scrollYProgress, (value) => 1 - k * through(value, 0, 0.18));
  const chromeDrop = useTransform(scrollYProgress, (value) => 36 * k * through(value, 0, 0.18));
  const chromeShown = useTransform(scrollYProgress, (value) =>
    k && value > 0.2 ? "hidden" : "visible",
  );

  const enter = (delay: number, y = 22) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 1.1, ease: silk, delay: ready ? delay : 0 },
  });

  return (
    <section
      ref={ref}
      className="relative bg-emerald-800"
      style={{ height: `${100 + HANDOFF}svh` }}
    >
      <div className="sticky top-0 isolate h-[100svh] min-h-[600px] overflow-hidden bg-emerald-800 text-cream-50">
        {/* Light: a soft pool behind the bride, darker toward the top corners */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_64%_60%_at_50%_66%,var(--color-emerald-600)_0%,transparent_72%)] opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_100%,transparent_45%,var(--color-emerald-950)_125%)]"
        />

        {/* Gold arch she stands in front of. It must not move with the scroll:
            the doorway into the services slider opens from exactly this box. */}
        <div aria-hidden="true" className={cn("z-10", HERO_ARCH_BOX)}>
          <motion.div
            className="arch absolute inset-0 border border-b-0 border-gold-400/40 bg-emerald-700/40"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)" }}
            animate={{
              clipPath: ready
                ? "inset(0% 0% 0% 0% round 999px 999px 0 0)"
                : "inset(100% 0% 0% 0% round 999px 999px 0 0)",
            }}
            transition={{ duration: 1.4, ease: curtain }}
          >
            <div className="arch absolute inset-x-2.5 bottom-0 top-2.5 border border-b-0 border-gold-400/20" />
          </motion.div>
        </div>

        {/* Headline */}
        <motion.div
          style={{ y: titleY, opacity: titleFade }}
          className="absolute inset-x-0 top-[12.5svh] z-20 px-5 text-center lg:top-[14svh]"
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.6, rotate: -14 }}
            transition={{ duration: 0.8, ease: back }}
          >
            <Tag>Makeup &amp; hair for your big day</Tag>
          </motion.p>
          <SplitText
            as="h1"
            active={ready}
            delay={0.12}
            spread={0.5}
            className="display mt-5 text-[clamp(2.5rem,4.9vw,4.75rem)] lg:mt-6 lg:whitespace-nowrap"
            lineClassName="block lg:inline"
            lines={[["Beauty, in its "], [{ text: "finest", className: "italic text-gold-300" }, " detail."]]}
          />
          <motion.p
            {...enter(0.7, 14)}
            className="mx-auto mt-4 max-w-[19rem] text-[0.92rem] leading-relaxed text-cream-50/75 lg:hidden"
          >
            Bridal, occasion and creative makeup, with hairstyling to match.
          </motion.p>
        </motion.div>

        {/* The still life sits behind her and flies outward as the page scrolls */}
        <motion.div
          style={{ scale: sceneScale, opacity: sceneFade }}
          className="absolute inset-0 z-[15]"
        >
          <FloatScene
            items={stillLife}
            active={ready}
            delay={0.45}
            strength={105}
            className="absolute inset-0"
          />
        </motion.div>

        {/* The bride. Once the page starts to scroll she is handed to the
            traveller layer (BrideTraveller), which keeps her in front of the
            opening doorway and settles her into the first service's frame;
            this copy hides for as long as she is away. */}
        <div
          style={{ visibility: away ? "hidden" : "visible" }}
          className={cn("z-30", HERO_BRIDE_BOX, BRIDE_ASPECT)}
        >
          <motion.div
            className="relative size-full"
            initial={{ opacity: 0, y: "9%" }}
            animate={ready ? { opacity: 1, y: "0%" } : { opacity: 0, y: "9%" }}
            transition={{ duration: 1.5, ease: silk, delay: ready ? 0.2 : 0 }}
          >
            <BrideShadow />
            <Image
              src={bride.src}
              alt={bride.alt}
              fill
              preload
              quality={bride.quality}
              sizes={bride.sizes}
              className={cn("object-cover", BRIDE_MASK)}
            />
          </motion.div>
        </div>

        {/* Copy and buttons: one layer, so they leave together on scroll */}
        <motion.div
          style={{ opacity: chromeFade, y: chromeDrop, visibility: chromeShown }}
          className="pointer-events-none absolute inset-0 z-40"
        >
          {/* Supporting copy (desktop) */}
          <motion.div
            {...enter(0.85)}
            className="pointer-events-auto absolute bottom-[8svh] left-[clamp(1.25rem,4vw,4rem)] hidden max-w-[18.5rem] lg:block"
          >
            <p className="text-[0.98rem] leading-relaxed text-cream-50/78">
              Bridal, occasion and creative makeup, with hairstyling to match. Every look is
              shaped around your features, your outfit and your day.
            </p>
            <a
              href="#services"
              className="group/link mt-6 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em]"
            >
              <span className="border-b border-cream-50/35 pb-1 transition-colors duration-500 group-hover/link:border-gold-400 group-hover/link:text-gold-300">
                Explore the services
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-500 ease-back group-hover/link:translate-y-1"
              >
                ↓
              </span>
            </a>
          </motion.div>

          {/* Booking sticker */}
          <motion.div
            className="pointer-events-auto absolute bottom-[4svh] right-4 lg:bottom-[20svh] lg:left-[calc(50%+min(15vw,14rem))] lg:right-auto"
            initial={{ scale: 0, rotate: -50 }}
            animate={ready ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -50 }}
            transition={{ duration: 0.9, ease: back, delay: ready ? 1 : 0 }}
          >
            <RoundCta
              href={whatsappLink()}
              external
              lines={["Book your", "look"]}
              label="Book an appointment on WhatsApp"
              className="size-[6.25rem] lg:size-[7.5rem]"
            />
          </motion.div>

          {/* Scroll cue (desktop) */}
          <motion.p
            {...enter(1.1, 0)}
            className="eyebrow absolute bottom-[8svh] right-[clamp(1.25rem,4vw,4rem)] hidden items-center gap-3 text-cream-50/60 lg:flex"
          >
            Scroll
            <span aria-hidden="true" className="relative block h-px w-12 overflow-hidden bg-cream-50/20">
              <span className="motion-pause absolute inset-y-0 left-0 w-1/2 animate-scan bg-gold-400" />
            </span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
