/**
 * The bride's turn, as an image sequence.
 *
 * She is real footage: a bride turning once on the spot, front to front,
 * filmed in a studio. Every frame of that turn was enlarged with machine-
 * learning super-resolution, cut out of its background and saved with her
 * head pinned to the same spot, so stepping through the frames turns her
 * around a fixed axis. Scroll picks the frame; that is the whole trick, and
 * the same one the motion reference for this site uses for its product.
 *
 * There are two sets of the same turn in `public/`: a large one with every
 * frame (desktop) and a small one with every other frame at two-thirds the
 * size (phones).
 *
 * To replace her: film (or find) a slow turn on a plain background, cut out
 * each frame, export them at one size as 000.webp, 001.webp, … and update
 * the numbers below. The first and last frames should face the camera: they
 * are also shown as stills.
 */
export const TURN = {
  /** Proportions shared by every frame (the large set is 1.5× this in pixels). */
  width: 740,
  height: 780,
  /**
   * Width of "her box" inside the frame. Frames are wider than the box, so a
   * swinging arm or the edge of her dupatta is never cut off mid-turn.
   */
  box: 560,
  large: { dir: "/turn", count: 120 },
  small: { dir: "/turn-m", count: 60 },
} as const;

export type TurnSet = "large" | "small";

/** How far a frame overhangs her box on each side, as a share of the box's width. */
export const TURN_OVERSCAN = (TURN.width - TURN.box) / 2 / TURN.box;

export const turnFrame = (set: TurnSet, index: number) =>
  `${TURN[set].dir}/${String(index).padStart(3, "0")}.webp`;
/** The two frames she rests on, used as stills. */
export const TURN_FIRST = turnFrame("large", 0);
export const TURN_LAST = turnFrame("large", TURN.large.count - 1);

export type TurnPlayer = {
  /** Start fetching the frames. Safe to call more than once. */
  load: () => void;
  /** Show the turn at `position`: 0 is the first frame, 1 the last. */
  draw: (position: number) => void;
  /** Call when the canvas has changed size on the page. */
  resize: () => void;
  dispose: () => void;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The order frames are fetched in: the two resting frames, then the whole
 * turn at wide intervals, then the gaps, halving each time. However little
 * has arrived, what has arrived is spread over the entire turn, so she can
 * always be shown turning; it just gets smoother as more comes in.
 */
function loadOrder(count: number) {
  const order: number[] = [];
  const queued = new Set<number>();
  const add = (slot: number) => {
    if (slot < 0 || slot >= count || queued.has(slot)) return;
    queued.add(slot);
    order.push(slot);
  };
  add(0);
  add(count - 1);
  for (let step = 16; step >= 1; step = Math.floor(step / 2)) {
    for (let slot = 0; slot < count; slot += step) add(slot);
  }
  return order;
}

/**
 * Plays one set of the sequence on a canvas. `onFirstPaint` fires once, when
 * there is something on the canvas.
 */
export function createTurnPlayer(
  canvas: HTMLCanvasElement,
  set: TurnSet,
  onFirstPaint: () => void,
): TurnPlayer | null {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const count = TURN[set].count;
  const frames: Array<HTMLImageElement | null> = Array.from({ length: count }, () => null);
  let started = false;
  let disposed = false;
  let wanted = 0;
  let shown = -1;
  let painted = false;

  /** Draws the frame for `wanted`, or the nearest one that has arrived. */
  const paint = () => {
    let slot = -1;
    for (let distance = 0; distance < count; distance++) {
      if (frames[wanted - distance]) {
        slot = wanted - distance;
        break;
      }
      if (frames[wanted + distance]) {
        slot = wanted + distance;
        break;
      }
    }
    if (slot < 0 || slot === shown) return;
    const image = frames[slot];
    if (!image) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    shown = slot;
    if (!painted) {
      painted = true;
      onFirstPaint();
    }
  };

  const resize = () => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    // Resizing clears a canvas; draw the current frame again.
    shown = -1;
    paint();
  };
  resize();

  return {
    resize,
    load() {
      if (started) return;
      started = true;
      const order = loadOrder(count);
      let next = 0;
      const pump = () => {
        if (disposed || next >= order.length) return;
        const slot = order[next++];
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (disposed) return;
          frames[slot] = image;
          paint();
          pump();
        };
        image.onerror = pump;
        image.src = turnFrame(set, slot);
      };
      for (let i = 0; i < 6; i++) pump();
    },
    draw(position) {
      if (disposed) return;
      wanted = Math.round(clamp(position) * (count - 1));
      paint();
    },
    dispose() {
      disposed = true;
      frames.fill(null);
    },
  };
}
