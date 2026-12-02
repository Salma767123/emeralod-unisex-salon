import type { StaticImageData } from "next/image";
import { women, salon, men, tamil } from "@/lib/images";

export type Service = {
  id: string;
  number: string;
  name: string;
  badge: string;
  blurb: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position, so the face stays in frame at every crop. */
  focus?: string;
  /** Optional short points shown with the service. */
  notes?: string[];
};

export type GalleryItem = {
  image: StaticImageData;
  alt: string;
  caption: string;
  category: string;
};

/* ── Services ─────────────────────────────────────────────────────── */

export const bridal: Service = {
  id: "bridal-makeup",
  number: "01",
  name: "Bridal Makeup",
  badge: "The signature",
  blurb:
    "Your wedding look, planned around your features, your outfit and your jewellery, and built to stay composed from the first ritual to the last photograph.",
  notes: [
    "Planned around your outfit, jewellery and the day's schedule",
    "A finish chosen for the ceremony and for the camera",
    "Hairstyling considered together with the makeup",
  ],
  image: women.brideEmeraldLashes,
  alt: "Bride in a red embroidered lehenga with her eyes lowered, touching a kundan earring, wearing an emerald and kundan necklace and a sheer red veil",
  focus: "50% 24%",
};

export const weddingCircle: Service[] = [
  {
    id: "reception-makeup",
    number: "02",
    name: "Reception Makeup",
    badge: "Evening",
    blurb:
      "A more polished, evening-ready look: defined eyes, a luminous base and a finish made for stage lights and close-up photographs.",
    image: women.receptionLook,
    alt: "Smiling woman with polished evening makeup, long curls and a bronze sequinned lehenga, henna on her arms",
    focus: "46% 14%",
  },
  {
    id: "engagement-makeup",
    number: "03",
    name: "Engagement Makeup",
    badge: "Ceremony",
    blurb:
      "Soft, fresh and unmistakably you. A lighter look that flatters in person and in photographs, without feeling like a preview of the wedding day.",
    image: women.engagementLook,
    alt: "Smiling woman in a blush sequinned lehenga with soft glowing makeup, under warm hanging lamps",
    focus: "42% 30%",
  },
  {
    id: "bridesmaid-makeup",
    number: "04",
    name: "Bridesmaid Makeup",
    badge: "Bridal party",
    blurb:
      "For sisters, cousins and closest friends. Coordinated with the bride's look and individual to each face, so the whole group looks considered together.",
    image: women.bridesmaidsSarees,
    alt: "A bride in a peach silk saree with three bridesmaids in green, orange and maroon silks, all smiling and holding each other",
    focus: "50% 20%",
  },
];

export const occasionReel: Service[] = [
  {
    id: "party-makeup",
    number: "05",
    name: "Party Makeup",
    badge: "Occasion",
    blurb:
      "Birthdays, festivals, cocktail evenings. Tell us the occasion and how bold you want to go, and we will take it from there.",
    image: women.partyBronze,
    alt: "Close portrait of a woman with warm bronze eye makeup, glowing skin, a rose lip and pearl drop earrings",
    focus: "50% 30%",
  },
  {
    id: "creative-makeup",
    number: "06",
    name: "Neon / Creative Makeup",
    badge: "Creative",
    blurb:
      "Colour without rules. Neon liners, graphic shapes and concept looks for shoots, stage and themed events, designed with you and drawn by hand.",
    image: women.neonProfile,
    alt: "Profile of a face painted with glowing neon green and pink patterns under blue light",
    focus: "50% 40%",
  },
  {
    // Last on purpose: its bride is the one who steps out of the frame and
    // turns as the page moves on (see components/women/BrideTurn). On the page
    // her portrait is the first frame of that turn; this photograph of her is
    // used wherever a plain picture is needed (the header's services panel).
    id: "photoshoot-makeup",
    number: "07",
    name: "Photoshoot Makeup",
    badge: "Camera-ready",
    blurb:
      "Makeup built for the lens: portfolios, pre-wedding shoots and portraits. Balanced for the lighting so skin still looks like skin.",
    image: women.photoshootTurn,
    alt: "Bride in a copper embroidered lehenga and dupatta facing the camera in a pale studio, her hands together at her waist",
    focus: "50% 18%",
  },
];

/**
 * The bride who turns. Her pictures are the frames in `public/turn/` (see
 * components/women/turn-sequence); these are the descriptions of the two she
 * rests on, the first and the last.
 */
export const turningBride = {
  startAlt:
    "Bride in a copper embroidered lehenga and dupatta, wearing a choker and earrings, glancing down with her hands together",
  endAlt:
    "The same bride facing the camera, her hair parted and drawn back into a low bun dressed with white flowers",
};

export const womenServices: Service[] = [bridal, ...weddingCircle, ...occasionReel];

/* ── About ────────────────────────────────────────────────────────── */

export const about = {
  title: "Looking your best should feel personal.",
  lead: "Emerald is a unisex salon built on a simple idea: looking your best should feel personal. So we listen before we pick up a brush, and we keep working until the details are right.",
  women:
    "For women, that means makeup for the wedding and everything around it: receptions, engagements, parties and shoots, with hairstyling planned alongside.",
  men: "For men, it means haircuts, beard work, colour and care, done with the same attention. Different chairs, one standard.",
  image: women.artistWarmLight,
  alt: "Bride in a lace gown lit by warm window light as a makeup brush is raised to her face",
  focus: "42% 30%",
};

/* ── Why Emerald ──────────────────────────────────────────────────── */

export const womenReasons = [
  {
    title: "Styled for you, not from a chart",
    short: "Styled for you",
    text: "We start by asking about the occasion, the outfit, what you love and what you never want again. The look is built from your answers.",
    image: women.artistEyeliner,
    alt: "Makeup artist drawing eyeliner along a bride's closed eye",
    focus: "38% 36%",
  },
  {
    title: "Details get the time they need",
    short: "Patient detail",
    text: "Blending, symmetry, a clean hairline, a neat edge. Small things, done patiently.",
    image: women.artistLips,
    alt: "Lip colour being painted onto a bride's lips with a fine brush",
    focus: "62% 40%",
  },
  {
    title: "One salon for everyone",
    short: "One salon",
    text: "Makeup, hairstyling and men's grooming under the same roof. Convenient for couples, families and wedding parties.",
    image: men.haircutScissors,
    alt: "Barber cutting a man's hair with scissors",
    focus: "50% 35%",
  },
  {
    title: "An easy place to sit",
    short: "An easy chair",
    text: "A clean chair, an unhurried appointment and people who explain what they are doing as they go.",
    image: women.artistRobe,
    alt: "Bride in a white satin robe sitting relaxed with her eyes closed while her makeup is applied",
    focus: "62% 22%",
  },
  {
    title: "Ready for any occasion",
    short: "Any occasion",
    text: "A wedding morning, a friend's reception or a quick refresh before a party. Tell us the plan and we will suit the look to it.",
    image: women.friendsGarden,
    alt: "Three friends in pastel lehengas smiling together in a tropical garden",
    focus: "50% 62%",
  },
];

/* ── The appointment ──────────────────────────────────────────────── */

/** How an appointment goes, start to finish. Shown as three stacking cards. */
export const appointmentSteps = [
  {
    numeral: "i.",
    title: "It starts with a conversation",
    text: "Every appointment begins with questions: the occasion, the outfit, the look you have in mind and the one you would rather avoid.",
    image: women.lipTouch,
    alt: "Black-and-white close-up of eyeliner being drawn on a bride wearing a pearl headpiece",
    // A wide photograph in a panel that is upright on desktop (only the sides
    // are trimmed) and a shallow strip on smaller screens (top and bottom are).
    focus: "48% 40%",
    focusWide: "52% 50%",
    // The photographer's mark sits on the bottom edge. The strip crops it off,
    // so smaller screens carry a written credit instead.
    credit: "Photo: Ashokarsh",
  },
  {
    numeral: "ii.",
    title: "The work is done patiently",
    text: "Makeup, hair and grooming by people who care how the result looks up close, not only from across the room.",
    image: tamil.wBrideGarland,
    alt: "Bride in a red and blue silk saree wearing a flower garland and gold jewellery",
    focus: "50% 28%",
  },
  {
    numeral: "iii.",
    title: "You decide when it is finished",
    text: "You leave when you are happy with what you see in the mirror. Not before.",
    image: tamil.wSilkSmile,
    alt: "Smiling woman with polished makeup in a green and silver silk saree, with an emerald choker and flowers in her hair",
    focus: "50% 14%",
    // Cropped closer in the card, so the finished makeup can actually be seen.
    zoom: true,
  },
];

/* ── Makeup highlights ────────────────────────────────────────────── */

export const looks = [
  {
    title: "Bridal transformations",
    word: "Bridal",
    text: "From bare skin to the final pin, built in layers so the look holds its shape through the whole day.",
    image: women.bride,
    alt: "Bride in a rust silk saree with layered gold necklaces and jasmine in her hair",
    focus: "50% 22%",
  },
  {
    title: "Natural & elegant",
    word: "Natural",
    text: "Skin that still looks like skin. Quiet definition for people who want to look rested, not made up.",
    image: women.naturalGlow,
    alt: "Bride with warm, soft-glow makeup, eyes lowered as she fastens her gold earring",
    focus: "44% 50%",
  },
  {
    title: "Party & occasion",
    word: "Occasion",
    text: "A little more shine, a little more drama, scaled to the room you are walking into.",
    image: women.partyGlam,
    alt: "Woman with glowing skin, bronze eyes and a berry lip, wearing gold drop earrings and a sequinned pink outfit",
    focus: "50% 30%",
  },
  {
    title: "Creative styles",
    word: "Creative",
    text: "Colour, graphic lines and unexpected texture for the days you want to be noticed.",
    image: women.newLook,
    alt: "Close view of shimmering bronze eye makeup, long lashes and a deep red lip, with a gold maang tikka and red silk saree",
    focus: "50% 30%",
  },
  {
    title: "Finishing details",
    word: "Finish",
    text: "Lashes set, edges softened, lips checked twice. The last ten minutes are where a good look becomes a finished one.",
    image: women.linerDetail,
    alt: "Makeup artist drawing a fine line of eyeliner on a bride wearing gold jewellery",
    focus: "52% 50%",
    credit: "Photo: FZF",
  },
];

/* ── Gallery ──────────────────────────────────────────────────────── */

// The order matters to the layout: these are packed into full-width rows of even height, and
// makeup and hair alternate towards the end so neither bunches up. When adding or moving
// photographs, check the gallery again; see lib/justified-rows.
export const womenGallery: GalleryItem[] = [
  {
    image: women.tealBrideBack,
    alt: "Bride photographed from behind, showing a low bun dressed with fresh flowers",
    caption: "Bridal bun with fresh flowers",
    category: "Hair",
  },
  {
    image: women.receptionLook,
    alt: "Smiling woman with polished evening makeup, long curls and a bronze sequinned lehenga, henna on her arms",
    caption: "Reception glam",
    category: "Makeup",
  },
  {
    image: women.brideHeritageSmile,
    alt: "Smiling bride with a maang tikka, layered silver and gold necklaces and a rust silk saree",
    caption: "Heritage bride",
    category: "Makeup",
  },
  {
    image: salon.stationMirror,
    alt: "Salon styling station with a round illuminated mirror and black chair",
    caption: "The styling station",
    category: "Salon",
  },
  {
    image: women.engagementLook,
    alt: "Smiling woman in a blush sequinned lehenga with soft glowing makeup, under warm hanging lamps",
    caption: "Engagement glow",
    category: "Makeup",
  },
  {
    image: tamil.wYellowSunset,
    alt: "Woman in a yellow saree with a red bindi and gold earrings, glancing aside at sunset",
    caption: "Golden hour glow",
    category: "Makeup",
  },
  {
    image: women.hairJasminePearls,
    alt: "Close view of a bridal bun dressed with jasmine buds, strings of pearls and a gold ornament",
    caption: "Jasmine, pearls and gold",
    category: "Hair",
  },
  {
    image: men.greyShirt,
    alt: "Young man with a swept-up quiff and neat beard in a grey shirt, in a garden",
    caption: "Sharp quiff",
    category: "Grooming",
  },
  {
    image: tamil.wStudioSaree,
    alt: "Woman in a yellow and pink silk saree with gold temple jewellery and flowers in her braid, in a studio",
    caption: "Silk and temple gold",
    category: "Makeup",
  },
  {
    image: women.hairFloralUpdo,
    alt: "Textured updo finished with a cluster of fresh flowers and greenery",
    caption: "Floral updo",
    category: "Hair",
  },
  {
    image: salon.brushesMarble,
    alt: "Makeup brushes and an eyeshadow palette on black marble",
    caption: "Tools of the trade",
    category: "Salon",
  },
  {
    image: tamil.wSilkSmile,
    alt: "Smiling woman with polished makeup in a green and silver silk saree with an emerald choker",
    caption: "A bold lip",
    category: "Makeup",
  },
  {
    image: salon.goldMirror,
    alt: "Ornate gold-framed mirror beside a lamp",
    caption: "A quiet corner",
    category: "Salon",
  },
  {
    image: tamil.wPurpleSmile,
    alt: "Smiling woman with soft makeup in a purple silk saree, holding a pink flower",
    caption: "Ready for the day",
    category: "Makeup",
  },
  {
    image: men.watchCheck,
    alt: "Smiling man with styled hair and a trimmed beard in a white shirt, checking his watch",
    caption: "Dressed for the day",
    category: "Grooming",
  },
  {
    image: women.eyesCloseUp,
    alt: "Close portrait with deep red eye makeup and a nude lip, hands framing the face",
    caption: "Eyes first",
    category: "Makeup",
  },
  {
    image: women.brideSouthSmile,
    alt: "Smiling bride in an orange silk saree with temple jewellery, adjusting her earring",
    caption: "Temple jewellery, soft glam",
    category: "Makeup",
  },
  {
    image: women.artistEyeliner,
    alt: "Makeup artist drawing eyeliner on a closed eye",
    caption: "The fine line",
    category: "Makeup",
  },
  {
    image: women.hairUpdo,
    alt: "Pinned low updo dressed with blush roses and small leaves",
    caption: "Roses in a low updo",
    category: "Hair",
  },
  {
    image: women.engagementKundan,
    alt: "Soft shimmer eye makeup with kundan necklace, earrings and ring",
    caption: "Soft shimmer and kundan",
    category: "Makeup",
  },
  {
    image: women.hairCurls,
    alt: "Half-up hairstyle with long loose curls and a silver hair vine",
    caption: "Half up, soft curls",
    category: "Hair",
  },
  {
    image: women.naturalBlueSaree,
    alt: "Woman in a deep blue silk saree against an olive studio backdrop",
    caption: "Blue silk, clean skin",
    category: "Makeup",
  },
  {
    image: women.hairGarland,
    alt: "Bride seen from behind, hair dressed with a thick jasmine and red flower garland",
    caption: "Garland hair",
    category: "Hair",
  },
  {
    image: women.receptionJewel,
    alt: "Bridal portrait with a green and gold necklace, maang tikka and nose ring",
    caption: "Jewelled evening",
    category: "Makeup",
  },
  {
    image: women.hairLongBraid,
    alt: "Long bridal braid dressed with flowers down the back of a green silk saree",
    caption: "The flower braid",
    category: "Hair",
  },
  {
    image: women.flowerPink,
    alt: "Woman in a bright pink ruffled outfit holding a potted flower",
    caption: "Bright pink",
    category: "Makeup",
  },
];

/* ── Contact ──────────────────────────────────────────────────────── */

export const contactImage = {
  image: tamil.wStudioSaree,
  alt: "Woman in a yellow and pink silk saree with gold temple jewellery and flowers in her braid, in a studio",
  focus: "50% 18%",
};
