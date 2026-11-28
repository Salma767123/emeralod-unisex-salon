/**
 * Page scroll lock shared by the mobile menu, lightbox and page curtain.
 * Counted, so two overlays can overlap without unlocking each other early.
 * The smooth-scroll instance watches <html> overflow and pauses itself.
 */
let locks = 0;

export function lockScroll() {
  locks += 1;
  document.documentElement.dataset.scrollLock = "true";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) delete document.documentElement.dataset.scrollLock;
}
