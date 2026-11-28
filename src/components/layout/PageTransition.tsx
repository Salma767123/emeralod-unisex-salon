"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { GemMark } from "@/components/ui/Logo";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { curtain } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Phase = "idle" | "cover" | "reveal";
/** curtain: emerald title card (to the women's edit) · dim: a plain fade to dark (to the men's edit) */
type Mode = "curtain" | "dim";

const Ctx = createContext<(href: string) => void>(() => {});

const pathOf = (href: string) => href.split("#")[0] || "/";
const isMen = (path: string) => path.startsWith("/men");

/**
 * Transitions between the two editions.
 *
 * To the Women's edit: an emerald panel rises with the edition's name, the
 * route changes underneath it, and the panel lifts away.
 *
 * To the Men's edit: no title card. The men's hero has its own opening (a
 * small arch that grows into the window), so the page simply dims to that
 * hero's background colour and the arch is the first thing seen.
 *
 * Same-page links (hash jumps) bypass both, as do visitors who prefer
 * reduced motion.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [mode, setMode] = useState<Mode>("curtain");
  const pending = useRef<string | null>(null);

  const navigate = useCallback(
    (href: string) => {
      const target = pathOf(href);
      if (target === pathname || reduce) {
        router.push(href);
        return;
      }
      if (pending.current) return;
      pending.current = href;
      setMode(isMen(target) ? "dim" : "curtain");
      setPhase("cover");
      lockScroll();
    },
    [pathname, reduce, router],
  );

  // Once the new route has rendered underneath, uncover it.
  useEffect(() => {
    if (!pending.current || pathOf(pending.current) !== pathname) return;
    const id = window.setTimeout(() => setPhase("reveal"), 220);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const onComplete = (definition: unknown) => {
    if (definition === "cover" && pending.current) {
      router.push(pending.current);
      // Safety net: never leave the page covered if navigation stalls.
      window.setTimeout(() => setPhase((p) => (p === "cover" ? "reveal" : p)), 4000);
    }
    if (definition === "reveal") {
      pending.current = null;
      unlockScroll();
      setPhase("idle");
    }
  };

  const curtainPhase = mode === "curtain" ? phase : "idle";
  const dimPhase = mode === "dim" ? phase : "idle";

  return (
    <Ctx.Provider value={navigate}>
      {children}

      {/* To the women's edit: emerald title card */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[90] flex items-center justify-center bg-emerald-900 text-cream-100"
        style={{ pointerEvents: curtainPhase === "idle" ? "none" : "auto" }}
        initial={false}
        animate={curtainPhase}
        variants={{
          idle: { clipPath: "inset(100% 0% 0% 0%)", transition: { duration: 0 } },
          cover: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.75, ease: curtain } },
          reveal: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.85, ease: curtain } },
        }}
        onAnimationComplete={onComplete}
      >
        <div className="flex flex-col items-center gap-6">
          <GemMark className="h-14 w-auto text-gold-400" />
          <div className="overflow-hidden pb-2">
            <motion.p
              className="font-serif text-4xl italic md:text-6xl"
              initial={false}
              animate={curtainPhase === "idle" ? { y: "120%" } : { y: "0%" }}
              transition={{ duration: 0.8, ease: curtain, delay: curtainPhase === "cover" ? 0.25 : 0 }}
            >
              The Women&apos;s Edit
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* To the men's edit: dim to the hero's own backdrop, nothing else */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[90] bg-[#03130e]"
        style={{ pointerEvents: dimPhase === "idle" ? "none" : "auto" }}
        initial={false}
        animate={dimPhase}
        variants={{
          idle: { opacity: 0, transition: { duration: 0 } },
          cover: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
          reveal: { opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } },
        }}
        onAnimationComplete={onComplete}
      />
    </Ctx.Provider>
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * Drop-in replacement for next/link that plays the page curtain when the
 * destination is a different page. Keeps prefetching, and steps aside for
 * modified clicks (new tab, download) so browser behaviour is untouched.
 */
export function TransitionLink({ href, onClick, children, ...rest }: LinkProps) {
  const navigate = useContext(Ctx);

  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
