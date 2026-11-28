import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  gold: "bg-gold-400 text-emerald-950",
  emerald: "bg-emerald-800 text-cream-50",
  deep: "bg-emerald-950 text-cream-50",
  cream: "bg-cream-50 text-emerald-900",
} as const;

type Props = {
  children: ReactNode;
  tone?: keyof typeof tones;
  /** Degrees. A label is always set slightly off-square, like a hand-stuck sticker. */
  tilt?: number;
  className?: string;
};

/** Small tilted label: the women's edit's section marker. */
export function Tag({ children, tone = "gold", tilt = -3, className }: Props) {
  return (
    <span
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      className={cn(
        "inline-block rotate-(--tilt) rounded-[5px] px-3.5 py-2 text-[0.66rem] font-semibold uppercase leading-none tracking-[0.2em] shadow-[0_12px_24px_-14px_rgba(4,28,21,0.6)]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
