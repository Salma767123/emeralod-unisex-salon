"use client";

import Image from "next/image";
import { animate, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { InlineScript } from "@/components/ui/InlineScript";
import { GemMark } from "@/components/ui/Logo";
import { cut } from "@/lib/images";
import { finishIntro } from "@/lib/intro";
import { back, curtain, silk } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const INTRO_ID = "intro";
const INTRO_KEY = "emerald-intro";

// Decides, before the first paint, whether the opening card plays: once per
// browser session, and never for visitors who prefer reduced motion. It only
// runs on a direct page load; scripts added by client-side navigation do not
// execute, which is exactly the behaviour wanted here.
const boot = `(function(){try{var e=document.getElementById(${JSON.stringify(INTRO_ID)});if(!e)return;if(sessionStorage.getItem(${JSON.stringify(INTRO_KEY)}))return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;e.setAttribute("data-state","play")}catch(_){}})();`;

/** Seconds the counter takes to reach 100. */
const COUNT = 1.9;

type Mode = "pending" | "play" | "skip";
type Phase = "idle" | "in" | "out" | "gone";

const never = () => () => {};
const readMode = (): Mode =>
  document.getElementById(INTRO_ID)?.dataset.state === "play" ? "play" : "skip";

/**
 * Counts to 100 the way a real loader does: in a few uneven pushes with
 * short stalls between them, rather than one smooth sweep.
 */
function runCounter(node: HTMLElement, seconds: number) {
  const steps = 4;
  const stall = (seconds * 0.2) / (steps - 1);
  const run = seconds * 0.8;
  const time = Array.from({ length: steps }, () => 0.6 + Math.random() * 0.8);
  const share = Array.from({ length: steps }, () => 0.6 + Math.random() * 0.8);
  const timeSum = time.reduce((a, b) => a + b, 0);
  const shareSum = share.reduce((a, b) => a + b, 0);

  let stopped = false;
  let current: { stop: () => void } | null = null;
  let timer = 0;

  (async () => {
    let value = 0;
    for (let i = 0; i < steps && !stopped; i++) {
      const target = i === steps - 1 ? 100 : value + (100 * share[i]) / shareSum;
      const controls = animate(value, target, {
        duration: (run * time[i]) / timeSum,
        ease: "easeInOut",
        onUpdate: (v) => {
          node.textContent = `${Math.round(v)}%`;
        },
      });
      current = controls;
      await controls;
      value = target;
      if (i < steps - 1 && !stopped) {
        await new Promise<void>((resolve) => {
          timer = window.setTimeout(resolve, stall * 1000);
        });
      }
    }
  })();

  return () => {
    stopped = true;
    current?.stop();
    window.clearTimeout(timer);
  };
}

/**
 * Opening card for the women's page, shown once per browser session on a
 * direct visit. A cream card holds the logo and a counter while four
 * cut-outs slide in from the corners; at 100 they slide back out, the card
 * lifts like a blind and the hero underneath begins its own entrance.
 *
 * Whether it plays is decided before first paint by the inline script at the
 * end of this component, which marks the card `data-state="play"`. Without
 * that mark (repeat visit, reduced motion, or arriving from the men's page,
 * where the page curtain is already the transition) it renders nothing.
 */
export function Preloader() {
  const mode = useSyncExternalStore<Mode>(never, readMode, () => "pending");
  const counter = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (mode === "pending") return;
    if (mode === "skip") {
      finishIntro();
      return;
    }

    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Private mode: the intro simply plays again next time.
    }

    lockScroll();
    const stopCounter = counter.current ? runCounter(counter.current, COUNT) : () => {};
    const start = requestAnimationFrame(() => setPhase("in"));
    const timers = [
      window.setTimeout(() => setPhase("out"), COUNT * 1000 + 200),
      // The hero starts as the card begins to lift.
      window.setTimeout(finishIntro, COUNT * 1000 + 750),
      window.setTimeout(() => {
        unlockScroll();
        setPhase("gone");
      }, COUNT * 1000 + 2000),
    ];

    return () => {
      cancelAnimationFrame(start);
      timers.forEach((id) => window.clearTimeout(id));
      stopCounter();
      unlockScroll();
    };
  }, [mode]);

  if (mode === "skip" || phase === "gone") return null;

  const shown = phase === "in";
  const leaving = phase === "out";
  const slide = (from: number) => ({
    initial: { x: `${from}vw` },
    animate: { x: shown ? "0vw" : `${from}vw` },
    transition: { duration: leaving ? 0.7 : 1, ease: back },
  });

  return (
    <>
      <div
        id={INTRO_ID}
        aria-hidden="true"
        suppressHydrationWarning
        className="intro fixed inset-0 z-[80]"
      >
        {/* Same colour as the hero, so lifting the card reads as one move. */}
        <motion.div
          className="absolute inset-0 bg-emerald-800"
          initial={false}
          animate={{ opacity: leaving ? 0 : 1 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: leaving ? 0.95 : 0 }}
        />

        <motion.div
          className="absolute inset-2.5 overflow-hidden bg-cream-100 text-emerald-900 lg:inset-3.5"
          initial={false}
          animate={{
            clipPath: leaving
              ? "inset(0% 0% 100% 0% round 22px)"
              : "inset(0% 0% 0% 0% round 22px)",
          }}
          transition={{ duration: 0.9, ease: curtain, delay: leaving ? 0.45 : 0 }}
        >
          {/* Corner still life */}
          <motion.div {...slide(-45)} className="absolute -left-[3vw] -top-[22vw] w-[21vw] lg:-top-[11vw] lg:w-[11vw]">
            <Image src={cut.brushPowderBlack} alt="" sizes="(min-width: 1024px) 12vw, 22vw" className="h-auto w-full -rotate-[34deg]" />
          </motion.div>
          <motion.div {...slide(45)} className="absolute -top-[5vw] right-[3vw] w-[26vw] lg:-top-[3vw] lg:right-[5vw] lg:w-[13vw]">
            <Image src={cut.jhumka} alt="" sizes="(min-width: 1024px) 14vw, 26vw" className="h-auto w-full rotate-[14deg]" />
          </motion.div>
          <motion.div {...slide(-45)} className="absolute -bottom-[5vw] left-[1vw] w-[36vw] lg:-bottom-[3vw] lg:left-[4vw] lg:w-[19vw]">
            <Image src={cut.lipstickRed} alt="" sizes="(min-width: 1024px) 20vw, 36vw" className="h-auto w-full -rotate-[14deg]" />
          </motion.div>
          <motion.div {...slide(45)} className="absolute -bottom-[26vw] -right-[2vw] w-[17vw] lg:-bottom-[13vw] lg:right-[3vw] lg:w-[8.5vw]">
            <Image src={cut.brushBufferBlack} alt="" sizes="(min-width: 1024px) 9vw, 17vw" className="h-auto w-full rotate-[158deg]" />
          </motion.div>

          {/* Mark */}
          <div className="absolute inset-0 grid place-items-center">
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : leaving ? -18 : 18 }}
              transition={{ duration: 0.8, ease: silk, delay: shown ? 0.15 : 0 }}
            >
              <GemMark className="h-12 w-auto text-gold-500" />
              <p className="mt-5 font-serif text-[2.1rem] leading-none tracking-[-0.02em]">Emerald</p>
              <p className="eyebrow mt-3 text-emerald-900/60">Unisex Salon</p>
            </motion.div>
          </div>

          {/* Counter */}
          <motion.div
            className="absolute inset-x-0 bottom-[7svh] text-center"
            initial={false}
            animate={{ scale: leaving ? 0 : 1 }}
            transition={{ duration: 0.45, ease: back }}
          >
            <span
              ref={counter}
              className="font-serif text-[clamp(1.4rem,2.2vw,2rem)] tabular-nums text-emerald-800"
            >
              0%
            </span>
          </motion.div>
        </motion.div>
      </div>
      <InlineScript html={boot} />
    </>
  );
}
