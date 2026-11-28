import type { StaticImageData } from "next/image";
import { women, salon, men } from "@/lib/images";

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
    image: women.receptionJewel,
    alt: "Woman in a deep maroon outfit with a gold and emerald choker, nose ring and maang tikka, lit dramatically against a dark backdrop",
    focus: "50% 26%",
  },
  {
    id: "engagement-makeup",
    number: "03",
    name: "Engagement Makeup",
    badge: "Ceremony",
    blurb:
      "Soft, fresh and unmistakably you. A lighter look that flatters in person and in photographs, without feeling like a preview of the wedding day.",
    image: women.engagementKundan,
    alt: "Close portrait of a woman with her eyes closed and soft pink-gold eye makeup, her hand at her chin, wearing kundan earrings and a matching necklace",
    focus: "58% 36%",
  },
  {
    id: "bridesmaid-makeup",
    number: "04",
    name: "Bridesmaid Makeup",
    badge: "Bridal party",
    blurb:
      "For sisters, cousins and closest friends. Coordinated with the bride's look and individual to each face, so the whole group looks considered together.",
    image: women.bridesmaidsSteps,
    alt: "A bride and her bridesmaids in pale embroidered lehengas laughing together on a staircase",
    focus: "52% 42%",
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
    image: women.partyModern,
    alt: "Woman with long dark hair, glittering winged eye makeup, a black strapless top, feather choker and mesh glove, posing in a studio",
    focus: "50% 26%",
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
    image: women.artistWarmLight,
    alt: "Bride in a lace gown lit by warm window light as a makeup brush is raised to her face",
    focus: "32% 30%",
  },
  {
    numeral: "ii.",
    title: "The work is done patiently",
    text: "Makeup, hair and grooming by people who care how the result looks up close, not only from across the room.",
    image: women.brideEmeraldGlance,
    alt: "Smiling bride in a red embroidered lehenga and veil with emerald and kundan jewellery, glancing to one side",
    focus: "50% 28%",
  },
  {
    numeral: "iii.",
    title: "You decide when it is finished",
    text: "You leave when you are happy with what you see in the mirror. Not before.",
    image: women.brideHeritageSmile,
    alt: "Smiling bride in a red silk saree wearing layered traditional gold jewellery and flowers in her hair",
    focus: "50% 30%",
  },
];

/* ── Makeup highlights ────────────────────────────────────────────── */

export const looks = [
  {
    title: "Bridal transformations",
    word: "Bridal",
    text: "From bare skin to the final pin, built in layers so the look holds its shape through the whole day.",
    image: women.bridePalms,
    alt: "Smiling bride in a red and ivory lehenga with layered gold jewellery, standing among dark palm leaves",
    focus: "50% 22%",
  },
  {
    title: "Natural & elegant",
    word: "Natural",
    text: "Skin that still looks like skin. Quiet definition for people who want to look rested, not made up.",
    image: women.naturalBlueSaree,
    alt: "Woman in a royal blue saree with softly defined makeup, photographed against an olive backdrop",
    focus: "50% 24%",
  },
  {
    title: "Party & occasion",
    word: "Occasion",
    text: "A little more shine, a little more drama, scaled to the room you are walking into.",
    image: women.partyGold,
    alt: "Close portrait of a woman wearing gold-leaf glitter eyeshadow",
    focus: "50% 30%",
  },
  {
    title: "Creative styles",
    word: "Creative",
    text: "Colour, graphic lines and unexpected texture for the days you want to be noticed.",
    image: women.lookCreative,
    alt: "Editorial portrait with vivid blue eyeshadow",
    focus: "50% 35%",
  },
  {
    title: "Finishing details",
    word: "Finish",
    text: "Lashes set, edges softened, lips checked twice. The last ten minutes are where a good look becomes a finished one.",
    image: women.artistFinish,
    alt: "Makeup artist painting a bride's lips with a fine brush",
    focus: "60% 30%",
  },
];

/* ── Gallery ──────────────────────────────────────────────────────── */

// The order matters to the layout: on a wide screen these fall into four full-width rows of even
// height (4 portraits · landscape + 3 · landscape + 3 · landscape + 2). When adding or moving
// photographs, check the gallery again; see lib/justified-rows.
export const womenGallery: GalleryItem[] = [
  {
    image: women.tealBrideBack,
    alt: "Bride photographed from behind, showing a low bun dressed with fresh flowers",
    caption: "Bridal bun with fresh flowers",
    category: "Hair",
  },
  {
    image: women.brideHeritageEyes,
    alt: "Close portrait of a bride with kohl-lined eyes, a gold maang tikka and layered pearl jewellery",
    caption: "Kohl, gold and pearls",
    category: "Makeup",
  },
  {
    image: salon.stationMirror,
    alt: "Salon styling station with a round illuminated mirror and black chair",
    caption: "The styling station",
    category: "Salon",
  },
  {
    image: women.brideRedVeil,
    alt: "Bride looking down beneath a sheer red veil, wearing a gold nose ring and layered necklace",
    caption: "Under the veil",
    category: "Makeup",
  },
  {
    image: women.hairJasminePearls,
    alt: "Close view of a bridal bun dressed with jasmine buds, strings of pearls and a gold ornament",
    caption: "Jasmine, pearls and gold",
    category: "Hair",
  },
  {
    image: men.beardProfile,
    alt: "Barber trimming a client's beard with scissors",
    caption: "Beard work",
    category: "Grooming",
  },
  {
    image: women.brideEmeraldSmile,
    alt: "Smiling bride in a red lehenga with an emerald and kundan necklace, matching earrings and maang tikka",
    caption: "Emerald and kundan",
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
    image: women.brideRedLips,
    alt: "Woman looking down with a classic red lip, warm eyeshadow and a jewelled maang tikka",
    caption: "A classic red lip",
    category: "Makeup",
  },
  {
    image: salon.goldMirror,
    alt: "Ornate gold-framed mirror beside a lamp",
    caption: "A quiet corner",
    category: "Salon",
  },
  {
    image: women.brideMaroon,
    alt: "Bride seated in a maroon embroidered lehenga, looking down at her bangles",
    caption: "Ready for the day",
    category: "Makeup",
  },
  {
    image: men.washBasin,
    alt: "Man relaxing with his eyes closed while his hair is washed at a salon basin",
    caption: "At the basin",
    category: "Grooming",
  },
  {
    image: women.hairJasmineBack,
    alt: "Woman seen from behind in a silk saree, her low bun dressed with jasmine flowers",
    caption: "Low bun with jasmine",
    category: "Hair",
  },
  {
    image: women.brideSouthSmile,
    alt: "Smiling bride in an orange silk saree with temple jewellery, adjusting her earring",
    caption: "Temple jewellery, soft glam",
    category: "Makeup",
  },
];

/* ── Contact ──────────────────────────────────────────────────────── */

export const contactImage = {
  image: women.brideOliveVeil,
  alt: "Bride in a deep red embroidered lehenga and veil, smiling softly against an olive green backdrop",
  focus: "50% 20%",
};
