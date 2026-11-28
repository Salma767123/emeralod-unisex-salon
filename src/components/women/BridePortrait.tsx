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
  src: cut.brideHero,
  alt: "Bride in a red embroidered lehenga and sheer red veil, wearing a pearl and gold choker, earrings, nose ring and headpiece, her henna-decorated hands clasped in front of her",
  /** Same `sizes` everywhere, so every copy uses the same downloaded file. */
  sizes: "(min-width: 1024px) 47vh, 39vh",
};

/** Tailwind classes for a box with the photograph's own proportions (1024 × 1535). */
export const BRIDE_ASPECT = "aspect-[1024/1535]";

/**
 * Her veil runs out of the photograph at the bottom and at both lower sides.
 * The mask fades those three edges so they never end in a straight cut.
 */
export const BRIDE_MASK =
  "[mask-composite:intersect] [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%),linear-gradient(to_right,transparent,#000_9%,#000_91%,transparent)]";

/** How far she is enlarged inside the arch frame (from the top centre), for a closer crop. */
export const FRAME_ZOOM = 1.4;

/**
 * An arch frame is 3:4, wider in proportion than the photograph, so at equal
 * width it shows only this share of the photograph's height.
 */
export const FRAME_SHARE = 1024 / 1535 / (3 / 4);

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
        style={{ scale: FRAME_ZOOM }}
      >
        <Image
          src={bride.src}
          alt={bride.alt}
          fill
          quality={85}
          sizes={bride.sizes}
          className={cn("object-cover", BRIDE_MASK)}
        />
      </div>
    </div>
  );
}
