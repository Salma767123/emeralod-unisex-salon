import { useId } from "react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  /** Words set around the ring. Keep it short; it repeats once. */
  text?: string;
  label: string;
  className?: string;
  tone?: "gold" | "cream";
};

/**
 * Rotating seal: the booking call-to-action set as type on a circle, the way
 * a magazine stamps its cover. The ring turns slowly; the centre is the link.
 */
export function Seal({
  href,
  text = "Book your appointment",
  label,
  className,
  tone = "gold",
}: Props) {
  const id = useId();
  const ring = `${text} · ${text} · `.toUpperCase();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "group/seal relative grid aspect-square place-items-center rounded-full transition-transform duration-700 ease-silk hover:scale-105",
        tone === "gold" ? "bg-gold-400 text-emerald-950" : "bg-cream-50 text-emerald-900",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="motion-pause absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id={id} d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" />
        </defs>
        <text className="fill-current font-sans text-[7.4px] font-medium">
          <textPath href={`#${id}`} textLength="240" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="size-[26%] transition-transform duration-700 ease-silk group-hover/seal:-rotate-45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
