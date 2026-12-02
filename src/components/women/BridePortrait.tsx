import Image from "next/image";
import { cn } from "@/lib/cn";
import { cut } from "@/lib/images";

/**
 * The hero bride, and the pieces every place that draws her has to agree on.
 *
 * She is drawn three times: in the hero, by the traveller that keeps her on
 * screen through the hand-off, and inside the first service's arch frame. The hand-offs
 * between those are invisible only if all three map the photograph to the
 * screen in exactly the same way, so the numbers live here, once.
 */
export const bride = {
  src: cut.brideFrontal,
  alt: "Smiling bride in a red and pink silk saree with layered gold temple necklaces, a maang tikka, jhumka earrings, bangles and a ring, with jasmine and a pink flower in her hair, her hands clasped in front of her",
  /**
   * Same `sizes` everywhere, so every copy uses the same downloaded file. Sized for her widest
   * appearance (enlarged inside the service frame), which also gives the hero pixels to spare.
   */
  sizes: "(min-width: 1024px) 60vh, 42vh",
  /** She is the centrepiece: served at the highest quality step (see `images.qualities`). */
  quality: 92,
};

/** Tailwind classes for a box with the cut-out's own proportions (2170 × 3104). */
export const BRIDE_ASPECT = "aspect-[2170/3104]";

/**
 * Her arms and hands are complete in the cut-out, so nothing is faded at the sides. Only her
 * saree runs out of the picture, at the very bottom, below her hands (they end at 94% of the
 * height); the mask fades just that last strip so it never ends in a straight cut.
 */
export const BRIDE_MASK = "[mask-image:linear-gradient(to_bottom,#000_95%,transparent_100%)]";

/**
 * Depth: her shadow on the emerald behind her, so she stands in front of the backdrop instead of
 * lying on it like a cut-out. It is her own picture, blacked out, blurred and set a little lower,
 * on a layer of its own: fading it costs nothing, and it is only shown while she is against the
 * emerald (the hero), never on the cream stage, where a dark halo would look like dirt.
 *
 * The outer box is larger than hers, so the blur is not cut off at her box's edges; its mask fades
 * the shadow out at the bottom with her saree.
 */
export function BrideShadow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-[10%] -top-[5%] bottom-0 [mask-image:linear-gradient(to_bottom,#000_86%,transparent_98%)]"
    >
      {/* Exactly her box again, inside the larger one (10/120 and 5/105). */}
      <div className="absolute inset-x-[8.3333%] bottom-0 top-[4.7619%] translate-y-[1.3vh] opacity-55 [filter:brightness(0)_blur(1.4vh)]">
        <Image
          src={bride.src}
          alt=""
          fill
          loading="eager"
          // Blurred beyond recognition: a small file is plenty.
          sizes="(min-width: 1024px) 16vh, 12vh"
          className="object-cover"
        />
      </div>
    </div>
  );
}

/**
 * Her size inside the arch frame, as a share of the frame's width (scaled from the top centre).
 * Under 1, so she stands in the frame with emerald around her and her hands in view, as in the hero,
 * instead of filling it.
 */
export const FRAME_ZOOM = 0.93;

/** How far she sits below the top of the frame, in % of her own height: room above her head under the arch. */
export const FRAME_DROP = 5;

/**
 * An arch frame is 3:4, wider in proportion than the photograph, so at equal
 * width it shows only this share of the photograph's height.
 */
export const FRAME_SHARE = bride.src.width / bride.src.height / (3 / 4);

/** The piece of hero she brings with her: the emerald behind her inside the frame. */
export const FRAME_BACKDROP =
  "bg-[radial-gradient(ellipse_85%_70%_at_50%_36%,var(--color-emerald-600)_0%,var(--color-emerald-800)_62%,var(--color-emerald-900)_100%)]";

/**
 * Contents of the first service's arch frame: the emerald backdrop and the
 * bride, cropped closer. This is what the travelling bride turns into.
 */
export function BrideInFrame() {
  return (
    <div className={cn("absolute inset-0", FRAME_BACKDROP)}>
      <div
        className={cn("absolute inset-x-0 top-0 origin-top", BRIDE_ASPECT)}
        style={{ translate: `0 ${FRAME_DROP}%`, scale: FRAME_ZOOM }}
      >
        <Image
          src={bride.src}
          alt={bride.alt}
          fill
          quality={bride.quality}
          sizes={bride.sizes}
          className={cn("object-cover", BRIDE_MASK)}
        />
      </div>
    </div>
  );
}
