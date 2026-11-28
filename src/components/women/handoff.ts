/**
 * The hand-off from the hero to the services slider: shared numbers.
 *
 * The two sections sit on top of each other for `HANDOFF` svh of scrolling.
 * In that stretch the gold arch behind the bride opens like a doorway onto
 * the slider's stage, the hero's own furniture leaves, the bride settles
 * into the first service's frame and the stage's contents arrive around her.
 * Both components read their timing from here, so the beats stay in step.
 */

/** Scroll distance of the hand-off, in svh. */
export const HANDOFF = 120;

/**
 * Scroll distance, in svh, added to the end of the slider. In it the last
 * service's bride steps out of her frame; she then turns while the About
 * section rises behind her (see `BrideTurn`).
 */
export const OUTRO = 70;

/** When each beat plays, as a share of the hand-off (0 = hero at rest, 1 = slider ready). */
export const BEATS = {
  /** Headline, copy and still life leave the hero. */
  heroExit: [0, 0.3],
  /** The arch grows from its place behind the bride until it is the whole screen. */
  portal: [0.06, 0.6],
  /** The bride shrinks into the first service's frame. */
  bride: [0.36, 0.88],
  /** From here the frame draws her itself. */
  landed: 0.9,
} as const;

/** Box of the gold arch in the hero. The doorway opens from exactly this shape. */
export const HERO_ARCH_BOX =
  "absolute bottom-0 left-1/2 h-[43svh] w-[min(58vw,17rem)] -translate-x-1/2 lg:h-[60svh] lg:w-[min(27vw,25rem)]";

/** Box of the bride in the hero, shared by the hero's copy and the travelling one. */
export const HERO_BRIDE_BOX = "absolute bottom-0 left-1/2 h-[48svh] -translate-x-1/2 lg:h-[70svh]";

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
/** How far `value` has got through the stretch from `from` to `to`, 0–1. */
export const through = (value: number, from: number, to: number) =>
  clamp((value - from) / (to - from));
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
