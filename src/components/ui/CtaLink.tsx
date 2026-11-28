import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: ReactNode;
  /** solid: filled emerald · gold: filled champagne · line: outlined, inherits text colour */
  tone?: "solid" | "gold" | "line";
  /** Women's edit uses pills, the men's edit uses square corners. */
  shape?: "pill" | "sharp";
  external?: boolean;
  className?: string;
};

const tones = {
  solid: "bg-emerald-800 text-cream-50 [--fill:var(--color-gold-400)] hover:text-emerald-950",
  gold: "bg-gold-400 text-emerald-950 [--fill:var(--color-cream-50)]",
  line: "border border-current/40 [--fill:var(--color-gold-400)] hover:border-gold-400 hover:text-emerald-950",
} as const;

/**
 * Primary call-to-action. On hover a second colour rises from the baseline
 * and the arrow steps forward — a small echo of the page's mask reveals.
 */
export function CtaLink({
  href,
  children,
  tone = "solid",
  shape = "pill",
  external = false,
  className,
}: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group/cta relative inline-flex items-center gap-4 overflow-hidden py-4 pl-7 pr-5 text-[0.72rem] font-medium uppercase tracking-[0.26em] transition-colors duration-500",
        shape === "pill" ? "rounded-full" : "rounded-none",
        tones[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-(--fill) transition-transform duration-500 ease-curtain group-hover/cta:scale-y-100"
      />
      <span className="relative">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-8 place-items-center border border-current/30 transition-transform duration-500 ease-silk group-hover/cta:translate-x-1",
          shape === "pill" ? "rounded-full" : "rounded-none",
        )}
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
      </span>
    </a>
  );
}
