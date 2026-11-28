import type { ReactNode } from "react";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  lines: ReactNode[];
  children?: ReactNode;
  /** "bold" switches to the men's upper-case voice. */
  voice?: "editorial" | "bold";
  className?: string;
  titleClassName?: string;
  as?: "h2" | "h3";
};

/** Section opener: small label, masked headline, optional standfirst on the right. */
export function SectionIntro({
  eyebrow,
  lines,
  children,
  voice = "editorial",
  className,
  titleClassName,
  as = "h2",
}: Props) {
  return (
    <div className={cn("grid items-end gap-x-10 gap-y-8 lg:grid-cols-12", className)}>
      <div className="lg:col-span-8">
        <Reveal>
          <p className="eyebrow text-gold-500">{eyebrow}</p>
        </Reveal>
        <Lines
          as={as}
          lines={lines}
          className={cn(
            "mt-6",
            voice === "bold"
              ? "display-bold text-[clamp(2.1rem,4.4vw,4.6rem)]"
              : "display text-[clamp(2rem,3.8vw,3.6rem)]",
            titleClassName,
          )}
        />
      </div>
      {children && (
        <Reveal delay={0.15} className="max-w-md text-[1.06rem] leading-relaxed opacity-75 lg:col-span-4 lg:pb-3">
          {children}
        </Reveal>
      )}
    </div>
  );
}
