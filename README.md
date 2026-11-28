# Emerald Unisex Salon — website

A two-page, static marketing site for Emerald Unisex Salon.

| Route  | Page                                                        |
| ------ | ----------------------------------------------------------- |
| `/`    | **The Women's Edit** — makeup services. Also the home page. |
| `/men` | **The Men's Edit** — hair and grooming services.            |

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion (Framer Motion) and Lenis.
There is no database, CMS or backend: every page is prerendered to static HTML, and bookings go
through WhatsApp or a phone call.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

Node 20 or newer.

## Before launch — replace the placeholders

Nothing about the business was invented. Where real details were not supplied, the site shows an
obviously bracketed placeholder. All of them live in one file:

**`src/config/site.ts`**

| Field                              | What to enter                                                         |
| ---------------------------------- | --------------------------------------------------------------------- |
| `contact.phoneDisplay` / `phoneHref` | The salon's phone number (display form, and digits for `tel:`).     |
| `contact.whatsappNumber`           | WhatsApp number: country code + number, digits only, no `+`.          |
| `contact.addressLines`             | Postal address, one array entry per line.                             |
| `contact.mapsEmbedUrl`             | Google Maps → Share → *Embed a map* → the `src` of the iframe.        |
| `contact.mapsLink`                 | Google Maps share link (powers "Get directions").                     |
| `hours`                            | Opening hours.                                                        |
| `social`                           | Instagram / Facebook URLs. Entries with an empty `href` are not linked. |

Also set `NEXT_PUBLIC_SITE_URL` to the live domain (used for canonical URLs, the sitemap and
social cards), and add the address/phone to the JSON-LD block in `src/app/layout.tsx` once they
are real.

Until `mapsEmbedUrl` is filled in, the contact section shows a "Location to be added" panel in
place of the map.

## Replacing photographs

All imagery is licensed stock from Pexels (see `IMAGE-CREDITS.md`). It represents the services;
it is **not** the salon's own work, so swap it for real photography when you can, the gallery
first.

1. Put the new file in `src/assets/images/…`.
2. Point the matching import in `src/lib/images.ts` at it.
3. Update the `alt` text (and `focus`, the crop anchor) in `src/content/women.ts` or
   `src/content/men.ts`.

Images are imported statically, so Next.js sizes them, generates blur placeholders and serves
AVIF/WebP automatically. A few spare, already-curated photos and cut-outs are registered in
`src/lib/images.ts` but not yet used on a page.

The women's page also uses transparent cut-outs (`src/assets/images/cutouts/`): the hero bride,
an eyeshadow palette, lipstick, brushes and earrings. (The bride who turns is an image sequence
in `public/turn/`; see "The turn" below.) A cut-out only looks premium if its edge is clean, so when
replacing one, lift the subject from a photograph with a plain, well-lit backdrop, then fix the
edge in two steps: repaint the outermost few pixels with colour taken from just inside the
subject (so the old backdrop cannot show as a dark or light line), and keep the edge soft,
pulled in by a pixel or two, not hard-trimmed. Check it on every background it will sit on
(emerald, gold and cream) before using it.
Brushes whose handles run out of the original photograph are placed so that end sits off screen;
keep that in mind when moving them (`stillLife` in `components/women/Hero.tsx`).

## Where things are

```
src/
  app/                  routes, metadata, sitemap, robots, icon, social image
    page.tsx            Women's edit (home)
    men/page.tsx        Men's edit
    globals.css         design tokens (colour, type, easing) and utilities
  config/site.ts        business details + placeholders
  content/              all copy and image assignments for both pages
  lib/                  image registry, motion constants, scroll lock, intro state,
                        media-query hooks (reduced motion, fine pointer, desktop)
  components/
    layout/             Header, Footer, page curtain, smooth scroll, providers
    ui/                 Lines, Reveal, MaskImage, Parallax, Marquee, Seal, CtaLink, Logo,
                        SplitText, Tag, Magnetic, RoundCta, FloatScene, CurvedMarquee
    gallery/            Lightbox + the two gallery layouts
    contact/            Contact & location section (men's page; the women's page has its
                        own closing section, women/ContactFinale)
    women/              sections of the women's page
    men/                sections of the men's page
```

## Design system

- **Colour** — deep emerald, warm cream, champagne gold (`--color-emerald-*`, `--color-cream-*`,
  `--color-gold-*` in `globals.css`). Gold is an accent only.
- **Type** — Fraunces (display) and DM Sans (text), self-hosted through `next/font`.
  The women's edit sets Fraunces at regular weight with italics and a softened outline
  (`.display`); the men's edit sets the same family heavy and upper-case (`.display-bold`).
  Headlines are kept modest: on the women's page nothing is set larger than about 5vw, and
  space is filled with photography, not type.
- **Shape** — women's edit: arches and pills. Men's edit: square corners, with one exception,
  the hero's arched "portal".
- **Photography** — full colour on the women's page; monochrome that warms to colour on hover on
  the men's page.
- **Motion** — three easing curves (`silk`, `curtain`, and `back` for the women's edit's
  bouncier arrivals, in `src/lib/motion.ts`). Each section has
  its own idea, built from the shared primitives in `components/ui`. Women's page: opening
  card, floating still life with depth parallax, letter-by-letter headlines, pinned card slider,
  sliding panels, scroll-driven wave of type, card stack that turns over into the next section,
  magnetic buttons. Men's page: opening portal with depth parallax, a statement that lights up word by word over a
  band of slanted panels that open in turn, scroll-spy index, stacked
  sheets, a 3D gallery reel that turns with the scroll, drawn thread.

## The women's page, section by section

The page is built as a sequence of full-screen stages, most of them pinned while scrolling
plays them through (`src/components/women/`):

1. **Opening card** (`Preloader`) — once per browser session on a direct visit: a cream card
   with the logo and a counter while four cut-outs slide in from the corners, then the card
   lifts. A tiny inline script decides before first paint whether it plays, so it never flashes.
2. **Hero** (`Hero`) — headline arriving letter by letter, the bride cut-out in front of a gold
   arch, and a still life (`ui/FloatScene`) that floats, leans away from the cursor by depth and
   is nudged aside when the cursor comes close.
   **Hand-off to the services** (timing in `women/handoff.ts`): the hero stays pinned while the
   headline lifts away, the copy fades and the still life flies outward; the gold arch behind
   the bride then grows into a doorway that becomes the whole screen, and what is inside it is
   the services stage (`usePortal` in `ServiceSlider`). The bride never leaves: a travelling
   copy (`BrideTraveller`) keeps her in front of the doorway, then shrinks her into the first
   service's arch frame, where she becomes the "Bridal Makeup" portrait while the heading,
   description and index slide in around her. The hero, the traveller and the frame all draw her
   from the rules in `BridePortrait`, which is what keeps the hand-offs invisible; to change the
   bride, replace `src/assets/images/cutouts/bride-hero.png` (and its `alt` in that file).
3. **All seven services** (`ServiceSlider`) — pinned slider, lying over the hero from the top
   of the page until the doorway opens: each stretch of scrolling swings in the next portrait
   card and repaints the stage. The services run 01–07 in the order of `content/women.ts`;
   Photoshoot Makeup is last on purpose, because its portrait is the bride who turns.
   **The turn** (`BrideTurn`): the last portrait is a bride in an arch frame. Scrolling on, the
   labels clear, she steps out of the frame to the middle of the screen and turns all the way
   round, once, as the About section rises behind her: profile, back (the bun dressed with
   flowers, the tie-back blouse), the other profile, and front again, now looking at the
   camera. She comes to rest in her place in that section. Front shows the makeup, jewellery
   and outfit; back shows the hairstyling.
   It is a real turn, not an effect. `public/turn/` holds 120 consecutive frames of footage of
   a bride turning on the spot, each cut out of its background with her head pinned to the same
   position; the scroll position picks the frame and a canvas draws it (`turn-sequence.ts`),
   with a little inertia. This is the technique the motion reference uses for its product.
   The footage is 1080p, so every frame was first enlarged with machine-learning
   super-resolution, which is what makes her crisp at full size on high-density screens.
   Two sets exist: `public/turn/` (1110 × 1170, every frame, for desktop) and `public/turn-m/`
   (740 × 780, every other frame, for phones). Frames are fetched only when she is a few
   screens away, coarse to fine: the two resting frames, then the whole turn at wide intervals,
   then the gaps. So she can always be shown turning, and it gets smoother as more arrives.
   Cutting her out took two masks per frame, merged: one of the whole figure and one from a
   close-up of the head and shoulders. The whole-figure mask alone loses small pale things
   against the pale wall (earrings, flowers in the bun, the line of a profile); if a
   replacement shows the same faults, do the same. One more thing to look for in any footage
   with loose fabric: where it swings away from the body, background shows through the gap, and
   an automatic mask will cut that gap in some frames and leave it in as a patch in others,
   which flickers. And even cut consistently, a see-through gap in the middle of an outfit
   reads as a tear once she stands on a coloured page. Here (frames 20–33) the gap was found by
   colour, pale wall against copper fabric, and painted closed with the dupatta's own colour and
   pleat texture. That is the one place the footage has been retouched.
   To replace her: film, or find, one slow turn on a plain, evenly lit background that
   contrasts with her outfit, hair and jewellery, starting and ending facing the camera
   (10 seconds on a phone at 4K is plenty, and needs no enlarging). Cut out every frame, export
   both sets at one size each as `000.webp`, `001.webp`, …, and update the numbers at the top
   of `turn-sequence.ts` and the two descriptions in `content/women.ts` (`turningBride`).
4. **About + what to expect** (`AboutPanels`) — pinned: five coloured panels wait as spines at
   the right edge and slide across one after another, behind the bride, who stands between the
   statement and the panels for the whole section. (On phones there is no room for her there,
   so the section opens with a screen of her own, where she arrives and stands fully visible
   before the statement and panels follow.)
5. **Wave** (`WaveBreak`) — service names on a curve, sped up by the scroll (`ui/CurvedMarquee`).
6. **How an appointment goes + makeup highlights** (`AppointmentStack`) — pinned: three cards,
   one per step of an appointment (`appointmentSteps` in `content/women.ts`), slide up and stack
   at slight angles. The first is already rising as the section scrolls into view, so the stage
   is never empty. A fourth card then turns over in 3D and grows into the full-screen
   highlights panel.
7. **Gallery** (`gallery/EditorialGallery`) and **contact** (`ContactFinale`).

Every service keeps its own link (`/#bridal-makeup`, `/#party-makeup`, …): inside a pinned
section each one owns an invisible anchor placed at the scroll position where it is on stage.
If you change a section's scroll length (`STEP` / `TRAVEL` at the top of the file), the anchors
follow automatically.

## Accessibility and performance notes

- Women's page under reduced motion: the opening card is skipped, the still life is simply
  placed, parallax is off, there is no doorway and nobody travels or turns (the services stage
  simply replaces the hero half way through, with the first bride already in her frame, and the
  last one already standing in the About section), and the pinned sections change state in
  single steps (panels and
  cards appear in place, the closing card cross-fades instead of turning).
- Split headlines (`ui/SplitText`) expose the sentence once through `aria-label`; the animated
  letters are hidden from assistive tech.

- The men's page opens with one pinned sequence (`components/men/Hero.tsx`) over a single
  backdrop of grid and drifting dust: a CSS-only opening (a small neon arch that grows into the
  window), cursor-driven depth inside the window, a scroll that grows the window until its
  frame passes the screen edges, and a hand-off in which the headline lifts away while the
  "A good cut…" photograph rises and opens to fill the screen. The backdrop stays visible
  until that photograph covers it. Then the camera pulls back: the statement fades, the
  photograph shrinks to a tile, and a wall of portraits slides in around it (two side columns
  drifting at different speeds, a picture above and below) before the next section rises over
  it point-first. The pinned stretch is timed by two invisible tracks inside the section (`p`
  and `q` in the code), so a beat can be re-timed without touching the others. Under the `still` variant (reduced motion, or a screen
  under 560px tall) nothing pins and the two scenes are ordinary stacked screens.
- Two props float beside the men's hero window (`scissors-gold.webp`, `shaving-brush-wood.webp`),
  deliberately dimmed (`opacity-60`) and slightly blurred (`blur-[0.09vw]`) so they read as
  out-of-focus foreground. Both values are on the props in `components/men/Hero.tsx`.
  If you want an image inside an animated wrapper to be sharp, give it no CSS `filter` at all
  (drop-shadow, brightness, blur…): Chrome rasterises a filtered image at low resolution there,
  which looks soft on retina screens. Bake colour changes into the file and use a separate
  blurred element for any glow.
- The men's gallery (`components/gallery/FilmstripGallery.tsx`) is a pinned reel: photographs
  travel round a drum in real 3D, and the one at the centre turns to colour. Chrome resamples
  anything rotated in 3D, which looks soft on retina screens, so a frame near the centre is kept
  exactly flat and on whole pixels (`REST` in that file), and the cursor/scroll-speed tilt only
  exists while something is moving. Keep that if you change the motion. Do not add
  `will-change: transform` to the frames either: it freezes a low-resolution texture.
- Scroll-linked values whose range depends on state (screen size, reduced motion) must use the
  function form of `useTransform` — see `useRange` in that file. With plain arrays, Motion hands
  opacity and clip-path to a native scroll animation whose keyframes are fixed at mount.
- Page changes (`components/layout/PageTransition.tsx`): going to the Women's edit plays an
  emerald title card; going to the Men's edit only dims to the hero's backdrop, because the
  arch opening is that page's entrance.
- `prefers-reduced-motion` is honoured (read through `src/lib/use-reduced-motion.ts`, which is
  hydration-safe, so use it instead of Motion's own hook): Motion skips transforms, CSS loops stop, smooth scrolling
  falls back to native and the page curtain is bypassed.
- One `<h1>` per page, ordered headings, a skip link, labelled navigation landmarks, focus-visible
  styles, alt text on every content image, decorative images hidden from assistive tech.
- The lightbox and mobile menu are dialogs with Escape to close; the lightbox traps focus,
  supports arrow keys and swipe, and returns focus to the thumbnail that opened it.
- Hero images are preloaded; everything else lazy-loads with blur placeholders.
