"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { PageTransitionProvider } from "@/components/layout/PageTransition";

/**
 * App-wide client providers.
 * `reducedMotion="user"` makes every Motion animation respect the visitor's
 * OS setting: transforms and layout motion are skipped, fades are kept.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PageTransitionProvider>{children}</PageTransitionProvider>
    </MotionConfig>
  );
}
