"use client";

import { useSyncExternalStore } from "react";

/**
 * One-bit store: has the women's page finished its opening?
 *
 * The preloader flips it when its curtain starts to lift (or straight away
 * when the preloader is skipped), and the hero waits for it before playing
 * its own entrance. It lives outside React so it survives route changes:
 * coming back to the page later does not replay the wait.
 */
let done = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  if (done) return;
  done = true;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}
