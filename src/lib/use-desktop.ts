"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(min-width: 1024px)";

function subscribe(notify: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/**
 * True from the `lg` breakpoint up. For the few numbers that scroll-linked
 * motion needs in JavaScript; anything that can be a Tailwind breakpoint
 * class should be one instead. Hydration-safe (answers `false` first).
 */
export function useDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
