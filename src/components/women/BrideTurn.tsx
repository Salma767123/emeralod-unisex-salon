"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { FRAME_BACKDROP } from "@/components/women/BridePortrait";
import { clamp, easeInOut, OUTRO, through } from "@/components/women/handoff";
import {
  createTurnPlayer,
  TURN,
  TURN_FIRST,
  TURN_LAST,
  TURN_OVERSCAN,
  type TurnPlayer,
} from "@/components/women/turn-sequence";
import { turningBride } from "@/content/women";
import { setTurnAway } from "@/lib/bride-handoff";
import { cn } from "@/lib/cn";
import { useDesktop } from "@/lib/use-desktop";

/** Box with the proportions of "her box" in the sequence (560 × 780). */
export const TURN_ASPECT = "aspect-[560/780]";
/** Every frame ends at her hip; the mask fades that edge out. */
export const TURN_MASK =
  "[mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)]";
/** Where she stands once she has arrived in the About section. */
/**
 * Height of her own screen on phones: room for the heading, then exactly her height
 * (the `h-[min(70svh,122vw)]` below), so there is no empty band between the two.
 */
export const PHONE_SCREEN = "calc(10rem + min(70svh, 122vw))";
export const TURN_SLOT =
  "absolute bottom-0 left-1/2 h-[min(70svh,122vw)] -translate-x-1/2 lg:left-[42.5vw] lg:h-[min(62svh,40vw)]";

/** A frame is wider than her box: this places it so the box shows its middle. */
const OVERHANG = {
  left: `-${TURN_OVERSCAN * 100}%`,
  width: `${(1 + 2 * TURN_OVERSCAN) * 100}%`,
} as const;

/** One frame of the turn as a still, laid out exactly as the canvas draws it. */
function Still({
  src,
  alt,
  eager = false,
}: {
  src: string;
  alt: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={TURN.width}
      height={TURN.height}
      // Served as the file is, so it matches the canvas (which draws that file) to the pixel.
      unoptimized
      loading={eager ? "eager" : "lazy"}
      style={OVERHANG}
      className={cn("absolute top-0 h-full max-w-none", TURN_MASK)}
    />
  );
}

/**
 * Contents of the last service's arch frame: the emerald backdrop and the
 * bride as the turn begins. When she steps out (`shown` false) the backdrop
 * stays behind, an empty frame.
 */
export function TurnBrideInFrame({ shown }: { shown: boolean }) {
  return (
    <div className={cn("absolute inset-0", FRAME_BACKDROP)}>
      <div
        className={cn("absolute inset-x-0 top-0", TURN_ASPECT)}
        style={{ visibility: shown ? "visible" : "hidden" }}
      >
        <Still src={TURN_FIRST} alt={turningBride.startAlt} />
      </div>
    </div>
  );
}

/** The bride standing in her About-section place. Used when nobody travels (reduced motion). */
export function TurnBrideStill({ className }: { className?: string }) {
  return (
    <div className={cn(TURN_SLOT, TURN_ASPECT, className)}>
      <Still src={TURN_LAST} alt={turningBride.endAlt} />
    </div>
  );
}

type Geometry = {
  /** Page scroll position at which she starts to leave her frame. */
  start: number;
  /** Scroll distance of the stepping-out, and of the About section's rise, in px. */
  outro: number;
  rise: number;
  /** Offset and size of her frame relative to her About-section place. */
  tx: number;
  ty: number;
  scale: number;
  /** Centre of the frame in her box's own coordinates (transform origin), from the top. */
  originY: number;
  /** Arch radius of the frame, before scaling. */
  radius: number;
  /** Tilt of the frame's card, in degrees. */
  tilt: number;
  /** Offset from her About-section place to the middle of the screen. */
  centre: number;
};

/**
 * The turn.
 *
 * The last service's portrait is a bride in an arch frame. When the page
 * scrolls on, she steps out of the frame to the middle of the screen and
 * turns all the way round, once, as the About section rises behind her: her
 * profile, her back (the bun dressed with flowers, the tie-back blouse), the
 * other profile, and the front again, now looking at the camera. She comes
 * to rest in the About section and stays there, in front of the sliding
 * panels, until that section scrolls away.
 *
 * The idea: one continuous look at the work from every side. Front is
 * makeup, jewellery and outfit; back is the hairstyling.
 *
 * It is a real turn, not an effect: 120 frames of footage (`turn-sequence`),
 * and the scroll position chooses the frame, with a little inertia so she
 * keeps moving for a moment after the scroll stops. Phones play a lighter
 * set of the same turn. While it plays, this
 * component moves, scales and un-crops the box she is drawn in.
 *
 * The layer lives on a rail that stays pinned to the screen from the moment
 * she leaves the frame until the About section ends, so nothing has to be
 * handed over once she is out. Her starting box is measured from the frame
 * itself (`[data-turn-frame]`).
 *
 * Phones have no room for her beside the About text. There the section opens
 * with a screen that is hers alone (see AboutPanels): she arrives in it, stands
 * fully visible, and scrolls away with it like the rest of the page.
 */
export function BrideTurn({
  section,
}: {
  section: RefObject<HTMLElement | null>;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<TurnPlayer | null>(null);
  const geometry = useRef<Geometry | null>(null);
  // Bumped after every measurement so the values below re-run without a scroll.
  const measured = useMotionValue(0);
  const { scrollY } = useScroll();
  const desktop = useDesktop();
  const [away, setAway] = useState(false);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const measure = () => {
      const sectionEl = section.current;
      const railEl = rail.current;
      const boxEl = box.current;
      const frameEl = document.querySelector<HTMLElement>("[data-turn-frame]");
      const pinnedEl = frameEl?.closest<HTMLElement>("[data-pinned]");
      if (!sectionEl || !railEl || !boxEl || !frameEl || !pinnedEl) return;

      const rise = railEl.clientHeight;
      const outro = (OUTRO / 100) * rise;
      const width = boxEl.offsetWidth;
      if (!width) return;
      // `offsetLeft` ignores the -50% translate, so it is the centre line of her place.
      const centreX = boxEl.offsetLeft;
      const frameBox = frameEl.getBoundingClientRect();
      const pinnedBox = pinnedEl.getBoundingClientRect();
      const scale = frameBox.width / width;
      const originY = frameBox.height / 2 / scale;
      geometry.current = {
        // The About section starts where the slider ends; the slider lets go one screen before that.
        start:
          sectionEl.getBoundingClientRect().top + window.scrollY - rise - outro,
        outro,
        rise,
        tx: frameBox.left - pinnedBox.left + frameBox.width / 2 - centreX,
        ty:
          frameBox.top -
          pinnedBox.top +
          frameBox.height / 2 -
          (boxEl.offsetTop + originY),
        scale,
        originY,
        radius: width / 2,
        tilt: Number(frameEl.dataset.turnTilt ?? 0),
        centre: railEl.clientWidth / 2 - centreX,
      };
      measured.set(measured.get() + 1);
      player.current?.resize();
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (rail.current) observer.observe(rail.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [section, measured]);

  // Scroll distance since she started to leave, in px (negative before).
  const travelled = useTransform<number, number>(
    [scrollY, measured],
    ([scroll]) => (geometry.current ? scroll - geometry.current.start : -1),
  );
  /** 0–1 while she steps out of the frame. */
  const stepped = (px: number) => {
    const geo = geometry.current;
    return geo ? easeInOut(clamp(px / geo.outro)) : 0;
  };
  /** 0–1 while the About section rises to fill the screen. */
  const risen = (px: number) => {
    const geo = geometry.current;
    return geo ? clamp((px - geo.outro) / geo.rise) : 0;
  };

  const x = useTransform(travelled, (px) => {
    const geo = geometry.current;
    if (!geo) return 0;
    const out = stepped(px);
    // Frame → middle of the screen, then across to her place as the section settles.
    const toCentre = geo.tx + (geo.centre - geo.tx) * out;
    return toCentre * (1 - easeInOut(through(risen(px), 0.3, 0.98)));
  });
  const y = useTransform(
    travelled,
    (px) => (geometry.current?.ty ?? 0) * (1 - stepped(px)),
  );
  const scale = useTransform(travelled, (px) => {
    const from = geometry.current?.scale ?? 1;
    // She comes forward a touch while she turns.
    return (
      (from + (1 - from) * stepped(px)) *
      (1 + 0.05 * Math.sin(Math.PI * risen(px)))
    );
  });
  const rotate = useTransform(
    travelled,
    (px) => (geometry.current?.tilt ?? 0) * (1 - stepped(px)),
  );
  const clipPath = useTransform(travelled, (px) => {
    const geo = geometry.current;
    // Measured straight from the scroll, not from the eased step: the crop has
    // to be gone before the turn starts (at 35% of the step), because the first
    // thing she does is reach a hand out past the edge of the box.
    const begun = geo ? clamp(px / geo.outro) : 0;
    // The arch she was framed in squares off…
    const radius = (geo?.radius ?? 0) * (1 - clamp(begun / 0.22));
    // …and the sides open, so her arms and dupatta can swing past the box.
    const sides = -(TURN_OVERSCAN * 100 + 2) * clamp((begun - 0.04) / 0.22);
    return `inset(0px ${sides.toFixed(2)}% 0px ${sides.toFixed(2)}% round ${radius.toFixed(2)}px ${radius.toFixed(2)}px 0px 0px)`;
  });
  const originY = useTransform(measured, () =>
    geometry.current ? `${geometry.current.originY.toFixed(2)}px` : "50%",
  );

  // The turn: which moment of it the scroll has reached, 0–1. It starts as she
  // is stepping out, so the two movements run into each other, and is spread
  // evenly over the scroll from there.
  const aimed = useTransform(travelled, (px) => {
    const geo = geometry.current;
    if (!geo) return 0;
    const from = 0.35 * geo.outro;
    const span = 0.65 * geo.outro + 0.9 * geo.rise;
    return clamp((px - from) / span);
  });
  // A little weight: she follows the scroll, and coasts for a moment when it stops.
  const turn = useSpring(aimed, { stiffness: 120, damping: 26, mass: 0.6 });

  // The player draws her. Frames are fetched once she is a few screens away.
  useEffect(() => {
    const element = canvas.current;
    const watched = outer.current;
    if (!element || !watched) return;
    const made = createTurnPlayer(element, desktop ? "large" : "small", () =>
      setPainted(true),
    );
    if (!made) return;
    player.current = made;
    made.draw(turn.get());
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          made.load();
          observer.disconnect();
        }
      },
      { rootMargin: "300% 0px 300% 0px" },
    );
    observer.observe(watched);
    return () => {
      observer.disconnect();
      made.dispose();
      player.current = null;
      setPainted(false);
    };
  }, [desktop, turn]);
  useMotionValueEvent(turn, "change", (value) => player.current?.draw(value));

  useMotionValueEvent(travelled, "change", (px) => setAway(px > 2));
  useEffect(() => {
    setTurnAway(away);
  }, [away]);
  // Leaving the page: put her back in her frame.
  useEffect(() => () => setTurnAway(false), []);

  return (
    // A rail from the moment she leaves the frame to the end of the About
    // section (on phones, to the end of her own opening screen); its child
    // stays pinned to the screen for all of it.
    <div
      ref={outer}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 z-20 h-(--phone-rail) lg:bottom-0 lg:h-auto"
      style={
        {
          top: `-${100 + OUTRO}svh`,
          "--phone-rail": `calc(${100 + OUTRO}svh + ${PHONE_SCREEN})`,
        } as CSSProperties
      }
    >
      <div
        ref={rail}
        className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden"
      >
        <motion.div
          ref={box}
          style={{
            x,
            y,
            scale,
            rotate,
            clipPath,
            originX: 0.5,
            originY,
            visibility: away ? "visible" : "hidden",
          }}
          className={cn("will-change-transform", TURN_SLOT, TURN_ASPECT)}
        >
          <canvas
            ref={canvas}
            // "inherit", not "visible": an explicitly visible child would show
            // even while the box itself is hidden (before she has left her frame).
            style={{ ...OVERHANG, visibility: painted ? "inherit" : "hidden" }}
            className={cn("absolute top-0 h-full", TURN_MASK)}
          />
          {/* Stand-in until the first frame has been drawn. */}
          {!painted && <Still src={TURN_FIRST} alt="" eager />}
        </motion.div>
      </div>
    </div>
  );
}
