import { cn } from "@/lib/cn";

/**
 * Brand mark: an emerald-cut gemstone seen from above — the stepped,
 * elongated octagon the stone (and the salon) is named after.
 */
export function GemMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 1h16l7 7v24l-7 7H8l-7-7V8l7-7Z" />
      <path d="M10.5 8h11l3.5 3.5v17L21.5 32h-11L7 28.500v-17L10.5 8Z" />
      <path d="M8 1l2.500 7M24 1l-2.500 7M31 8l-6 3.500M31 32l-6-3.500M24 39l-2.500-7M8 39l2.500-7M1 32l6-3.500M1 8l6 3.500" />
    </svg>
  );
}

type Props = { className?: string; compact?: boolean };

export function Logo({ className, compact = false }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <GemMark className="h-9 w-auto shrink-0 text-gold-400" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.6rem] tracking-[-0.02em]">Emerald</span>
        {!compact && (
          <span className="mt-1 text-[0.56rem] font-medium uppercase tracking-[0.42em] opacity-70">
            Unisex Salon
          </span>
        )}
      </span>
    </span>
  );
}
