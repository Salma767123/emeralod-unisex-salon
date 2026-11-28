"use client";

import { useSyncExternalStore } from "react";

/**
 * Two one-bit stores for the brides who change hands on the women's page.
 *
 * In two places a bride is drawn by one component, then picked up by a
 * separate travelling layer that carries her across a section boundary. While
 * the traveller has her, the component she came from must stop drawing her,
 * or there would be two. The traveller owns the truth and writes it here;
 * the other component only reads.
 */
function createFlag() {
  let value = false;
  const listeners = new Set<() => void>();
  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  };
  return {
    set(next: boolean) {
      if (value === next) return;
      value = next;
      listeners.forEach((notify) => notify());
    },
    use() {
      return useSyncExternalStore(
        subscribe,
        () => value,
        () => false,
      );
    },
  };
}

// Hero → first service's frame (components/women/BrideTraveller).
const heroBride = createFlag();
export const setBrideAway = heroBride.set;
/** True while the hero's bride is travelling to, or sitting in, the slider's first frame. */
export const useBrideAway = heroBride.use;

// Last service's frame → About section (components/women/BrideTurn).
const turningBride = createFlag();
export const setTurnAway = turningBride.set;
/** True once the last service's bride has stepped out of her frame. */
export const useTurnAway = turningBride.use;
