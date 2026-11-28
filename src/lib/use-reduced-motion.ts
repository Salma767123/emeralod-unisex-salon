"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query.
 *
 * Hydration-safe: the server (and the browser's first, hydrating render)
 * always answer `false`, then the real value is applied straight after.
 * Reading the query during the first render instead would make the browser's
 * starting styles differ from the server's HTML, and React leaves mismatched
 * attributes in place.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Whether the visitor has asked for reduced motion. Use this, not Motion's own hook. */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/**
 * Matches the `still:` CSS variant in globals.css: reduced motion, or a
 * screen too short to pin a full-height scene.
 */
export function useStill() {
  return useMediaQuery("(prefers-reduced-motion: reduce), (max-height: 560px)");
}
