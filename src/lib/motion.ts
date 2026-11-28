/**
 * Shared motion language.
 * "silk" settles softly (reveals, parallax); "curtain" is symmetrical and
 * decisive (masks, wipes, page transitions). Nearly everything on the site
 * uses one of these two curves so movement feels like it has a single author.
 */
export const silk = [0.22, 1, 0.36, 1] as const;
export const curtain = [0.76, 0, 0.24, 1] as const;
/**
 * "back" winds up and overshoots slightly. The women's edit uses it for
 * things that arrive with a little bounce: split headlines, cards, stickers.
 */
export const back = [0.68, -0.6, 0.32, 1.6] as const;

/** Trigger in-view reveals slightly before the element is fully on screen. */
export const inView = { once: true, margin: "0px 0px -12% 0px" } as const;
