import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
};

/**
 * Endless horizontal band. Pure CSS (transform only), paused on hover and
 * stilled entirely for visitors who prefer reduced motion. The duplicate
 * track is hidden from assistive tech so content is announced once.
 */
export function Marquee({ children, className, duration = 48, reverse = false }: Props) {
  return (
    <div className={cn("group/marquee flex overflow-hidden", className)}>
      <div
        className={cn(
          "motion-pause flex w-max shrink-0 items-center will-change-transform group-hover/marquee:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
