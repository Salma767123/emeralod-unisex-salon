import type { CSSProperties } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/cn";

const tones = {
  gold: "border-gold-400 bg-gold-400 text-emerald-950 [--fill:var(--color-cream-50)]",
  cream: "border-cream-50 bg-cream-50 text-emerald-900 [--fill:var(--color-gold-400)]",
  emerald: "border-emerald-800 bg-emerald-800 text-cream-50 [--fill:var(--color-gold-400)] hover:text-emerald-950",
} as const;

type Props = {
  href: string;
  /** Shown on the disc, one entry per line. Keep each to a word or two. */
  lines: string[];
  /** Full accessible name when the visible words are too terse. */
  label?: string;
  tone?: keyof typeof tones;
  external?: boolean;
  /** Resting tilt in degrees; it straightens on hover. */
  tilt?: number;
  className?: string;
};

/**
 * Round, tilted call-to-action that leans toward the cursor. On hover it
 * straightens up and a second colour rises through it.
 */
export function RoundCta({
  href,
  lines,
  label,
  tone = "gold",
  external = false,
  tilt = 12,
  className,
}: Props) {
  return (
    <Magnetic strength={0.3}>
      <a
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
        className={cn(
          "group/round relative grid aspect-square rotate-(--tilt) place-items-center overflow-hidden rounded-full border-2 text-center transition-[rotate,color] duration-500 ease-back hover:rotate-0",
          tones[tone],
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-(--fill) transition-transform duration-500 ease-curtain group-hover/round:scale-y-100"
        />
        <span className="relative flex flex-col items-center gap-1.5 px-3">
          <span className="font-serif text-[1.02rem] leading-[1.02] tracking-[-0.01em]">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
          <svg
            viewBox="0 0 16 16"
            className="size-3.5 transition-transform duration-500 ease-back group-hover/round:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </span>
      </a>
    </Magnetic>
  );
}
