"use client";

import Image from "next/image";
import {
  motion,
  transform,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { CtaLink } from "@/components/ui/CtaLink";
import { GemMark } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import { menServices } from "@/content/men";
import { whatsappLink } from "@/config/site";
import { cut, men, salon } from "@/lib/images";
import { useMediaQuery, useReducedMotion, useStill } from "@/lib/use-reduced-motion";

const OPEN = "inset(0% 0% 0% 0%)";
const APPROACH_LINES = ["A good cut", "starts with", "a good question."];

// The photo wall: fresh cuts, three to a column either side of the main picture.
const WALL_LEFT = [men.wall1, men.wall2, men.wall3];
const WALL_RIGHT = [men.wall4, men.wall5, men.wall6];

/**
 * Maps scroll progress onto an output range that may change after hydration
 * (screen size, reduced motion).
 *
 * Deliberately the function form of useTransform. Given plain arrays, Motion
 * hands opacity and clip-path to a native scroll-driven animation whose
 * keyframes are fixed when the element mounts, so a range that changes later
 * (as these do) would be ignored. The function form stays in JavaScript and
 * picks up the new range on the next render.
 */
function useRange<T extends string | number>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
) {
  const map = transform(input, output);
  return useTransform(progress, (value: number) => map(value));
}

/**
 * Men's opening sequence: one pinned screen, one continuous backdrop, five beats.
 *
 * 1. Opening (CSS, on load) — a small neon arch holding the brand mark sits
 *    alone on the dark field, then grows into a tall window.
 *
 * 2. The window (cursor) — inside, the scene is built in depth: an
 *    out-of-focus salon at the back, two portraits standing like pillars, and
 *    the headline between them, lit emerald from the left and gold from the
 *    right. Each plane answers the cursor by a different amount.
 *
 * 3. Opening out (scroll) — the window keeps growing until its neon frame has
 *    passed the edges of the screen. The scene and then the window's own dark
 *    glass fade as it goes, so the backdrop comes through.
 *
 * 4. Hand-off (scroll) — the headline lifts away while a photograph rises
 *    from below and opens to fill the screen under the next statement. The
 *    two beats overlap and move at different speeds, so one becomes the other.
 *
 * 5. The wall (scroll) — the camera pulls back. The statement fades, the
 *    photograph shrinks to a tile and brightens, and a wall of fresh cuts
 *    slides in around it: a column either side, a picture above and below.
 *    The two side columns drift at different speeds, and keep drifting as the
 *    pinned screen finally scrolls away.
 *
 * Two props float in front of the window (gold scissors, a shaving brush):
 * they bob and sway on their own, lean with the cursor more than anything
 * else on screen, and are pushed outward as the window opens.
 *
 * The grid and the drifting dust sit behind everything for the whole
 * sequence; they only disappear once the photograph has covered the screen.
 *
 * Under the `still` variant (reduced motion, or a very short screen) nothing
 * pins: the hero and the photograph are laid out as two ordinary screens.
 */
export function MenHero() {
  const section = useRef<HTMLElement>(null);
  const trackA = useRef<HTMLDivElement>(null);
  const trackB = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const still = useStill();
  const portrait = useMediaQuery("(max-width: 767px)");
  const upright = useMediaQuery("(orientation: portrait)");
  const k = reduce ? 0 : 1;

  // The pinned stretch is measured in two parts, each by an invisible track
  // inside the section, so a beat can be added or re-timed without touching
  // the others:
  //   p — beats 3 and 4 (the first 320svh of scrolling)
  //   q — beat 5, the wall (the next 190svh)
  //   r — the release: the pinned screen scrolling away (the last 100svh)
  const { scrollYProgress: p } = useScroll({ target: trackA, offset: ["start start", "end end"] });
  const { scrollYProgress: q } = useScroll({ target: trackB, offset: ["start start", "end end"] });
  const { scrollYProgress: r } = useScroll({ target: section, offset: ["end end", "end start"] });

  // How far the window must grow for its frame to clear every edge of the
  // screen depends on how big it starts, so measure it.
  const [full, setFull] = useState(2);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const { offsetWidth: width, offsetHeight: height } = el;
      if (!width || !height) return;
      setFull(Math.max((window.innerWidth * 1.03) / width, 1 + 150 / (0.38 * height)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // ── Beat 3: the window opens out ──────────────────────────────────
  const windowScale = useRange(p, [0, 0.32], [1, still ? 1 : full]);
  const sceneOpacity = useRange(p, [0.02, 0.17], [1, still ? 1 : 0]);
  const glassOpacity = useRange(p, [0.1, 0.28], [1, still ? 1 : 0]);
  const tickerOpacity = useRange(p, [0, 0.05], [1, still ? 1 : 0]);
  const gridY = useRange(p, [0, 1], [0, still ? 0 : -150]);

  // Floating props: as the window opens they are pushed outward, turning as
  // they go, and are gone before the window reaches the screen edges.
  const propsOpacity = useRange(p, [0.03, 0.2], [1, still ? 1 : 0]);
  const propsVisibility = useTransform(propsOpacity, (value) => (value < 0.02 ? "hidden" : "visible"));
  const scissorsX = useRange(p, [0, 0.28], ["0vw", still ? "0vw" : "-22vw"]);
  const scissorsY = useRange(p, [0, 0.28], ["0vh", still ? "0vh" : "-16vh"]);
  const scissorsTurn = useRange(p, [0, 0.28], [0, still ? 0 : -32]);
  const brushX = useRange(p, [0, 0.28], ["0vw", still ? "0vw" : "24vw"]);
  const brushY = useRange(p, [0, 0.28], ["0vh", still ? "0vh" : "9vh"]);
  const brushTurn = useRange(p, [0, 0.28], [0, still ? 0 : 26]);

  // ── Beat 4: hero out, photograph in (the ranges overlap on purpose) ──
  // The headline starts to lift just before the photograph appears, and the
  // photograph is still rising after the headline has gone: for a moment both
  // are on screen, moving at different speeds.
  const inkLift = useRange(p, [0.31, 0.46], ["0vh", still ? "0vh" : "-26vh"]);
  const inkOpacity = useRange(p, [0.33, 0.43], [1, still ? 1 : 0]);
  const inkVisibility = useTransform(inkOpacity, (value) => (value < 0.02 ? "hidden" : "visible"));
  const windowOpacity = useRange(p, [0.36, 0.5], [1, still ? 1 : 0]);

  const closed = portrait ? "inset(30% 11% 30% 11%)" : "inset(26% 33% 26% 33%)";
  const photoOpacity = useRange(p, [0.35, 0.45], [still ? 1 : 0, 1]);
  const photoRise = useRange(p, [0.35, 0.53], [still ? "0vh" : "42vh", "0vh"]);
  const photoClip = useRange(p, [0.5, 0.86], [still ? OPEN : closed, OPEN]);
  const photoScale = useRange(p, [0.35, 0.86], [still ? 1 : 1.35, 1]);
  const photoVeil = useRange(p, [0.54, 0.86], [still ? 0.62 : 0.2, 0.62]);
  const eyebrowOpacity = useRange(p, [0.43, 0.5], [still ? 1 : 0, 1]);
  const hidden = still ? "0%" : "115%";
  const lineOne = useRange(p, [0.44, 0.53], [hidden, "0%"]);
  const lineTwo = useRange(p, [0.47, 0.56], [hidden, "0%"]);
  const lineThree = useRange(p, [0.5, 0.59], [hidden, "0%"]);
  const lineY = [lineOne, lineTwo, lineThree];

  // ── Beat 5: the camera pulls back to a wall of photographs ─────────
  // `tile` must match --tile in the markup: how small the main picture ends up.
  const tile = upright ? 0.64 : 0.56;
  const wallScale = useRange(q, [0, 0.62], [1, still ? 1 : tile]);
  const wallOpacity = useRange(q, [0.04, 0.3], [0, still ? 0 : 1]);
  const statementOpacity = useRange(q, [0, 0.13], [1, still ? 1 : 0]);
  // The emerald veil lifts as the picture becomes a tile, so it ends up clear.
  const veilLift = useRange(q, [0, 0.55], [1, still ? 1 : 0.14]);
  const veil = useTransform(() => photoVeil.get() * veilLift.get());
  // Side columns: the left one runs ahead of the scroll, the right one lags
  // behind it. (Distances are in the wall's own space, before it is scaled.)
  const leftDrift = useTransform(() => `${34 - 62 * q.get() - 26 * r.get()}vh`);
  const rightDrift = useTransform(() => `${-16 + 26 * q.get() + 22 * r.get()}vh`);

  // ── Beat 2: cursor depth ──────────────────────────────────────────
  // Pointer: -0.5 … 0.5 from the centre of the screen, eased by a soft spring.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 55, damping: 18, mass: 0.7 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduce) return;
    px.set(event.clientX / window.innerWidth - 0.5);
    py.set(event.clientY / window.innerHeight - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  // The far plane moves least; the near planes move most; the type moves against them.
  const backX = useTransform(() => sx.get() * -22 * k);
  const backY = useTransform(() => sy.get() * -14 * k);
  const pillarX = useTransform(() => sx.get() * -56 * k);
  const pillarY = useTransform(() => sy.get() * -30 * k);
  const inkX = useTransform(() => sx.get() * 16 * k);
  const inkY = useTransform(() => sy.get() * 10 * k);
  const haloX = useTransform(() => sx.get() * 40 * k);
  // The props are the nearest things to the viewer, so they travel furthest.
  const nearX = useTransform(() => sx.get() * -84 * k);
  const nearY = useTransform(() => sy.get() * -52 * k);
  const nearerX = useTransform(() => sx.get() * -112 * k);
  const nearerY = useTransform(() => sy.get() * -68 * k);
  const tiltY = useTransform(() => sx.get() * 5 * k);
  const tiltX = useTransform(() => sy.get() * -4 * k);

  return (
    <section
      ref={section}
      // Tall section = the scroll distance the sequence plays over.
      className="relative h-[610svh] bg-[#03130e] text-cream-50 still:h-auto"
    >
      {/* Scroll tracks (see p and q above): 420svh from the top, then 290svh. */}
      <div
        ref={trackA}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420svh] still:h-full"
      />
      <div
        ref={trackB}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[320svh] h-[290svh] still:top-0 still:h-full"
      />
      {/* "About Us" lands where the photograph has just filled the screen. */}
      <span
        id="about"
        aria-hidden="true"
        className="absolute left-0 top-[calc(280svh+5rem)] still:top-[100svh]"
      />

      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="sticky top-0 isolate h-[100svh] overflow-clip still:static still:h-auto"
      >
        {/* ── Backdrop: shared by every beat ─────────────────────── */}
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
          <motion.div style={{ y: gridY }} className="portal-grid absolute inset-x-0 -bottom-40 top-0" />
          <div className="portal-dust">
            <i />
            <i />
            <i />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_50%_70%_at_50%_100%,rgba(27,90,67,0.35),transparent)]" />
        </div>

        {/* ── Hero ───────────────────────────────────────────────── */}
        <div className="absolute inset-0 z-10 still:relative still:h-[100svh] still:min-h-[620px]">
          {/* Stage: the space between the header and the ticker */}
          <div className="absolute inset-x-0 bottom-[4.5rem] top-[5.5rem] flex items-center justify-center [container-type:size] lg:bottom-20 lg:top-24">
            {/* Beat 1 — opening scale (CSS) */}
            <div
              ref={frame}
              className="motion-safe:animate-portal-open h-full w-[min(88vw,108cqh)] will-change-transform lg:w-[min(52vw,108cqh)]"
            >
              {/* Tilt toward the cursor */}
              <motion.div
                style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1600 }}
                className="relative size-full"
              >
                {/* The window: neon frame + glass + scene. Beat 3 grows this layer. */}
                <motion.div
                  style={{ scale: windowScale, opacity: windowOpacity, transformOrigin: "50% 62%" }}
                  className="absolute inset-0 will-change-transform"
                >
                  {/* Soft light thrown onto the wall behind the sign */}
                  <motion.div
                    aria-hidden="true"
                    style={{ x: haloX }}
                    className="arch absolute -inset-6 bg-[linear-gradient(90deg,rgba(29,251,156,0.55),transparent_30%,transparent_70%,rgba(255,174,61,0.5))] opacity-60 blur-3xl"
                  />

                  {/* Glass + scene, clipped to the arch */}
                  <div className="arch @container absolute inset-0 isolate overflow-hidden">
                    <motion.div style={{ opacity: glassOpacity }} className="absolute inset-0 bg-[#020d0a]" />
                    {/* Light inside the window from the very first frame;
                        it is what remains once the scene has faded */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_0%_75%,rgba(47,154,114,0.5),transparent_70%),radial-gradient(ellipse_70%_90%_at_100%_75%,rgba(216,166,89,0.42),transparent_70%)]"
                    />

                    {/* Scene: fades in with the opening, out with the scroll */}
                    <div className="motion-safe:animate-portal-scene absolute inset-0">
                      <motion.div style={{ opacity: sceneOpacity }} className="absolute inset-0">
                        {/* Far plane: the room, out of focus */}
                        <motion.div style={{ x: backX, y: backY }} className="absolute -inset-[7%]">
                          <Image
                            src={salon.chairsDark}
                            alt=""
                            fill
                            loading="eager"
                            sizes="(min-width: 1024px) 30vw, 50vw"
                            className="object-cover blur-[5px] brightness-50 contrast-[1.15] grayscale"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_50%,rgba(2,13,10,0.9),rgba(2,13,10,0.45)_65%,transparent)]" />

                        {/* Near plane: two portraits, standing like pillars */}
                        <motion.div style={{ x: pillarX, y: pillarY }} className="absolute inset-0">
                          <div className="absolute -bottom-[3%] -left-[16%] aspect-[1167/1700] h-[90cqw] @lg:-left-[25%] @lg:h-[85cqw]">
                            <Image
                              src={cut.heroMan}
                              alt="Man with a full, shaped beard and swept-back hair, chin raised"
                              fill
                              preload
                              sizes="(min-width: 1024px) 34vw, 60vw"
                              className="object-contain object-bottom brightness-105 contrast-[1.15] grayscale"
                            />
                          </div>
                          <div className="absolute -bottom-[3%] -right-[19%] aspect-[1244/1700] h-[92cqw] @lg:-right-[27%] @lg:h-[89cqw]">
                            <Image
                              src={cut.suitMan}
                              alt="Man in a dark suit with slicked-back hair, hand resting on his chin"
                              fill
                              preload
                              sizes="(min-width: 1024px) 36vw, 62vw"
                              className="object-contain object-bottom brightness-[1.12] contrast-[1.1] grayscale"
                            />
                          </div>
                        </motion.div>

                        {/* Light: emerald from the left, gold from the right */}
                        <div className="absolute inset-0 bg-[linear-gradient(90deg,#2f9a72,#2f9a72_32%,#d8a659_68%,#d8a659)] mix-blend-color" />
                        <div className="absolute inset-0 bg-[linear-gradient(90deg,#a5e3c9,#a5e3c9_32%,#f0cf97_68%,#f0cf97)] mix-blend-multiply" />
                        {/* Shade behind the headline, and toward the floor */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_34%_46%_at_50%_52%,rgba(2,13,10,0.84),rgba(2,13,10,0.5)_60%,transparent)]" />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,13,10,0.75),rgba(2,13,10,0.35)_38%,transparent_58%,transparent_82%,rgba(2,13,10,0.9))] @lg:bg-[linear-gradient(180deg,rgba(2,13,10,0.35),transparent_30%,transparent_62%,rgba(2,13,10,0.95))]" />
                        {/* A line of light along the floor */}
                        <div className="absolute inset-x-[10%] bottom-[8%] h-3 bg-[linear-gradient(90deg,transparent,#5fd0a4_25%,#fff_50%,#f0c27a_75%,transparent)] opacity-70 blur-[13px]" />
                      </motion.div>
                    </div>

                    {/* Opening mark: fades as the window opens */}
                    <div
                      aria-hidden="true"
                      className="motion-safe:animate-portal-mark pointer-events-none absolute inset-0 hidden flex-col items-center justify-center gap-[3cqw] motion-safe:flex"
                    >
                      <GemMark className="h-[15cqw] w-auto text-gold-400" />
                      <span className="font-serif text-[13cqw] leading-none tracking-[-0.02em]">
                        Emerald
                      </span>
                    </div>
                  </div>

                  {/* Neon frame. Three passes over the same ring: a wide bloom,
                      a tight bloom, and the near-white tube itself. The blooms
                      are added as light (screen), so they spill onto the scene
                      inside the arch as well as the wall outside it. */}
                  <div aria-hidden="true" className="motion-safe:animate-neon-on absolute inset-0">
                    <div className="motion-pause animate-neon-breathe absolute inset-0 mix-blend-screen blur-[26px]">
                      <div className="neon-ring [--ring:8px]" />
                    </div>
                    <div className="absolute inset-0 mix-blend-screen blur-[7px]">
                      <div className="neon-ring [--ring:4px]" />
                    </div>
                    <div className="neon-ring neon-core [--ring:2px]" />
                  </div>
                </motion.div>

                {/* Headline: same box as the window, but never grows with it.
                    (Padding sits on the inner box: container units on the
                    container element itself would resolve against the stage.) */}
                <motion.div
                  style={{ y: inkLift, opacity: inkOpacity, visibility: inkVisibility }}
                  className="pointer-events-none absolute inset-0"
                >
                  <motion.div style={{ x: inkX, y: inkY }} className="@container absolute inset-0">
                    <div className="motion-safe:animate-portal-ink flex size-full flex-col items-center justify-start px-[6cqw] pt-[25cqw] text-center @lg:justify-center @lg:pt-[8cqw]">
                      <h1>
                        <span className="sr-only">
                          Men&apos;s haircuts, beard styling and grooming at Emerald Unisex Salon
                        </span>
                        <span aria-hidden="true" className="flex flex-col items-center">
                          <span className="-mb-[0.4cqw] mr-[17cqw] font-serif text-[7.5cqw] italic leading-none @lg:mr-[13cqw] @lg:text-[4.8cqw]">
                            Be
                          </span>
                          <span className="display-bold text-[20cqw] @lg:text-[12.5cqw]">Well</span>
                          <span className="my-[1.3cqw] ml-[25cqw] whitespace-nowrap font-sans text-[3cqw] font-medium uppercase leading-none tracking-[0.42em] @lg:ml-[19cqw] @lg:text-[1.9cqw]">
                            &amp; truly
                          </span>
                          <span className="display-bold text-[20cqw] text-gold-400 @lg:text-[12.5cqw]">
                            Kept.
                          </span>
                        </span>
                      </h1>
                      <p className="mt-[5cqw] max-w-[78cqw] text-[clamp(0.95rem,4.3cqw,1.1rem)] leading-relaxed text-cream-50/85 @lg:mt-[3.4cqw] @lg:max-w-[50cqw] @lg:text-[clamp(0.9rem,2.35cqw,1.2rem)]">
                        Haircuts, beard work, colour and care, done with a steady hand.
                      </p>
                      <CtaLink
                        href={whatsappLink(
                          "Hello Emerald, I would like to book a men's grooming appointment.",
                        )}
                        external
                        tone="gold"
                        shape="sharp"
                        className="pointer-events-auto mt-[5.5cqw] @lg:mt-[3.4cqw]"
                      >
                        Book an appointment
                      </CtaLink>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Floating props: scissors and a shaving brush, in front of the
              window. Each motion gets its own wrapper so none overwrites
              another: position → scroll drift → cursor depth → entrance →
              bob → sway → the (statically rotated) image.

              They are meant to read as out-of-focus foreground: dimmed
              (opacity on the sway wrapper, so the glow dims with the object)
              and slightly blurred. The blur is in vw so it stays in
              proportion to the object at every screen size. To make them
              sharp again, remove the blur class and nothing else: any CSS
              filter on an image inside an animated layer makes Chrome
              rasterise it at low resolution, which is why the scissors'
              colour grade is baked into the file and the glow is a separate
              element. On wide screens
              they sit in the margins either side of the window; on narrow
              ones, in the corners above its curve. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
            <div className="absolute left-[13%] top-[17.5%] w-[15vw] -translate-x-1/2 -translate-y-1/2 md:w-[11vw] lg:left-[11.75%] lg:top-[34%] lg:w-[11vw]">
              <motion.div
                style={{
                  x: scissorsX,
                  y: scissorsY,
                  rotate: scissorsTurn,
                  opacity: propsOpacity,
                  visibility: propsVisibility,
                }}
              >
                <motion.div style={{ x: nearX, y: nearY }}>
                  <div className="motion-safe:animate-prop-in-left">
                    <div className="motion-safe:animate-prop-bob will-change-transform">
                      <div className="motion-safe:animate-prop-sway relative opacity-60 will-change-transform">
                        <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(29,251,156,0.3),rgba(29,251,156,0.08)_55%,transparent)] blur-2xl" />
                        <Image
                          src={cut.scissorsGold}
                          alt=""
                          quality={85}
                          sizes="(min-width: 1024px) 16vw, 24vw"
                          className="relative h-auto w-full -rotate-[38deg] blur-[0.09vw]"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="absolute left-[87%] top-[17.5%] w-[17vw] -translate-x-1/2 -translate-y-1/2 md:w-[12vw] lg:left-[89%] lg:top-[60%] lg:w-[13vw]">
              <motion.div
                style={{
                  x: brushX,
                  y: brushY,
                  rotate: brushTurn,
                  opacity: propsOpacity,
                  visibility: propsVisibility,
                }}
              >
                <motion.div style={{ x: nearerX, y: nearerY }}>
                  <div className="motion-safe:animate-prop-in-right">
                    <div className="motion-safe:animate-prop-bob-slow will-change-transform">
                      <div className="motion-safe:animate-prop-sway-slow relative opacity-60 will-change-transform">
                        <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(255,174,61,0.3),rgba(255,174,61,0.08)_55%,transparent)] blur-2xl" />
                        <Image
                          src={cut.shavingBrushWood}
                          alt=""
                          quality={85}
                          sizes="(min-width: 1024px) 18vw, 26vw"
                          className="relative h-auto w-full rotate-[38deg] blur-[0.09vw]"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Service ticker under the window; it steps aside as the window grows */}
          <motion.div style={{ opacity: tickerOpacity }} className="absolute inset-x-0 bottom-0">
            <div className="motion-safe:animate-portal-after flex h-[4.5rem] items-center [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] lg:h-20">
              <Marquee duration={46}>
                {menServices.map((service, index) => (
                  <span key={service.id} className="flex items-center gap-10 pr-10 text-cream-50/55">
                    <span
                      className={
                        index % 2 === 0
                          ? "whitespace-nowrap font-serif text-xl italic"
                          : "whitespace-nowrap text-[0.7rem] font-medium uppercase tracking-[0.32em]"
                      }
                    >
                      {service.name}
                    </span>
                    <span className="size-1.5 rotate-45 bg-gold-400/80" />
                  </span>
                ))}
              </Marquee>
            </div>
          </motion.div>
        </div>

        {/* ── The approach: a photograph rises and opens to fill the screen,
               then the camera pulls back to a wall of photographs ── */}
        {/* --tile: final size of the main picture (must match `tile` above).
            --gap / --side: gutter and side-column width as they end up on
            screen, divided by --tile because they live inside the scaled wall.
            On upright screens the side columns are wider than the margin and
            run off the edge. */}
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center overflow-clip [--gap:calc(3vw/var(--tile))] [--side:calc(19vw/var(--tile))] [--tile:0.56] still:relative still:h-[100svh] still:min-h-[520px] portrait:[--gap:calc(3.5vw/var(--tile))] portrait:[--side:calc(30vw/var(--tile))] portrait:[--tile:0.64]">
          {/* The "camera": everything in here shrinks together in beat 5. At
              full size the neighbours sit just outside the screen. */}
          <motion.div style={{ scale: wallScale }} className="absolute inset-0 will-change-transform">
            <motion.div
              aria-hidden="true"
              style={{ opacity: wallOpacity }}
              className="absolute inset-0 still:hidden"
            >
              {/* Above and below the main picture */}
              <div className="absolute inset-x-0 bottom-[calc(100%+var(--gap))] h-full">
                <Image src={men.wallChairs} alt="" fill sizes="64vw" className="object-cover" />
              </div>
              <div className="absolute inset-x-0 top-[calc(100%+var(--gap))] h-full">
                <Image src={men.wallKit} alt="" fill sizes="64vw" className="object-cover" />
              </div>

              {/* Either side: two columns that drift at their own speeds */}
              <div className="absolute right-[calc(100%+var(--gap))] top-1/2 w-(--side) -translate-y-1/2">
                <motion.div style={{ y: leftDrift }} className="flex flex-col gap-(--gap)">
                  {WALL_LEFT.map((photo) => (
                    <div key={photo.src} className="relative aspect-[3/4] portrait:aspect-[2/3]">
                      <Image
                        src={photo}
                        alt=""
                        fill
                        sizes="(orientation: landscape) 20vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
              <div className="absolute left-[calc(100%+var(--gap))] top-1/2 w-(--side) -translate-y-1/2">
                <motion.div style={{ y: rightDrift }} className="flex flex-col gap-(--gap)">
                  {WALL_RIGHT.map((photo) => (
                    <div key={photo.src} className="relative aspect-[3/4] portrait:aspect-[2/3]">
                      <Image
                        src={photo}
                        alt=""
                        fill
                        sizes="(orientation: landscape) 20vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              style={{ clipPath: photoClip, y: photoRise, opacity: photoOpacity }}
              className="absolute inset-0"
            >
              <motion.div style={{ scale: photoScale }} className="absolute inset-0">
                {/* Supplied by the salon: a wide photograph, so it simply
                    fills the frame. On upright screens only about a quarter
                    of its width fits; the crop is set to keep the barber's
                    face and the scissors in view. */}
                <Image
                  src={men.approachConversation}
                  alt="Smiling barber, scissors and comb raised, sharing a joke with a laughing client in the chair"
                  fill
                  sizes="(orientation: portrait) 180vh, 100vw"
                  quality={85}
                  placeholder="blur"
                  className="object-cover object-[50%_30%] portrait:object-[42%_30%]"
                />
              </motion.div>
              <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-emerald-950" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: photoRise, opacity: statementOpacity }}
            className="shell relative text-center"
          >
            <motion.p style={{ opacity: eyebrowOpacity }} className="eyebrow text-gold-400">
              The approach
            </motion.p>
            {/* Sized so the longest line fits on one row at every width */}
            <h2 className="display-bold mt-6 whitespace-nowrap text-[clamp(1.6rem,7vw,3.4rem)] lg:text-[clamp(2.4rem,5vw,5.4rem)]">
              {APPROACH_LINES.map((line, index) => (
                <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <motion.span
                    style={{ y: lineY[index] }}
                    className={index === 2 ? "block text-gold-400" : "block"}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
