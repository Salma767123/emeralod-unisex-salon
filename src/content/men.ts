import { men, salon } from "@/lib/images";
import type { GalleryItem, Service } from "./women";

/* ── Services ─────────────────────────────────────────────────────── */

export const menServices: Service[] = [
  {
    id: "mens-haircut",
    number: "01",
    name: "Men's Haircut",
    badge: "Cut",
    blurb:
      "A cut shaped to your head, your hair type and how you actually style it in the morning.",
    image: men.approachStylist,
    alt: "Bearded stylist in black cutting a seated client's hair with comb and scissors",
    focus: "70% 22%",
  },
  {
    id: "hair-styling",
    number: "02",
    name: "Hair Styling",
    badge: "Style",
    blurb:
      "Blow-dried, set and finished for the day or the event, with a quick lesson on recreating it at home.",
    image: men.styleProfile,
    alt: "Profile of a young man with a sharply styled quiff and a clean fade, wearing a tuxedo",
    focus: "45% 25%",
  },
  {
    id: "beard-trimming-styling",
    number: "03",
    name: "Beard Trimming & Styling",
    badge: "Beard",
    blurb:
      "Lines cleaned, length balanced and the shape matched to your face. From stubble to a full beard.",
    image: men.beardScissors,
    alt: "Close view of scissors trimming the edge of a man's beard",
    focus: "55% 45%",
  },
  {
    id: "hair-wash-conditioning",
    number: "04",
    name: "Hair Wash & Conditioning",
    badge: "Care",
    blurb:
      "A proper wash and condition at the basin. Scalp clean, hair soft, ready for the cut or for the road.",
    image: men.washFoam,
    alt: "Bearded man with his eyes closed while his hair is shampooed at a salon basin",
    focus: "55% 55%",
  },
  {
    id: "hair-spa",
    number: "05",
    name: "Hair Spa",
    badge: "Care",
    blurb:
      "Time out for your hair and scalp. A slower, restorative session that leaves both feeling lighter.",
    image: men.spaMassage,
    alt: "Stylist's hands massaging a seated client's scalp",
    focus: "40% 50%",
  },
  {
    id: "hair-coloring",
    number: "06",
    name: "Hair Coloring",
    badge: "Colour",
    blurb:
      "Grey blending, natural tones or a deliberate change. Colour chosen with you and applied with care.",
    image: men.colourPlatinum,
    alt: "Stylist working on a client's freshly lightened, platinum hair in a dark salon",
    focus: "55% 35%",
  },
  {
    id: "hair-treatments",
    number: "07",
    name: "Hair Treatments",
    badge: "Care",
    blurb:
      "Targeted care for hair that needs more than a wash. We look at its condition first, then recommend what suits it.",
    image: men.treatmentWaves,
    alt: "Man with long, glossy wavy hair and a groomed beard, hand resting at his temple",
    focus: "45% 25%",
  },
  {
    id: "professional-grooming",
    number: "08",
    name: "Professional Grooming",
    badge: "Finish",
    blurb:
      "The finishing work: a tidy neckline, sharp edges and a put-together look before an interview, a function or your own wedding.",
    image: men.groomedSuit,
    alt: "Man with neatly styled hair and a trimmed beard fastening his grey suit jacket",
    focus: "50% 22%",
  },
];

/* ── Hair & grooming highlights ───────────────────────────────────── */

export const menHighlights = [
  {
    title: "Modern hairstyles",
    text: "Texture, fades and movement. Current, without trying too hard.",
    image: men.curlyStudio,
    alt: "Studio portrait of a young man with defined curly hair",
    focus: "50% 30%",
  },
  {
    title: "Classic hairstyles",
    text: "Side parts, slick-backs and scissor cuts that have never needed a trend.",
    image: men.suitPortrait,
    alt: "Man in a dark suit with slicked-back hair, hand resting on his chin",
    focus: "50% 25%",
  },
  {
    title: "Beard styling",
    text: "A beard should frame the face. We shape the line first, then the length.",
    image: men.beardRed,
    alt: "Man with a full, shaped beard having his hair cut",
    focus: "50% 40%",
  },
  {
    title: "Hair transformations",
    text: "Growing it out, cutting it off or changing the colour. We plan the change so it suits you from day one.",
    image: men.combScissors,
    alt: "Comb and scissors working across the top of a client's hair",
    focus: "50% 50%",
  },
  {
    title: "Grooming details",
    text: "Necklines, sideburns, edges. The parts nobody mentions and everyone notices.",
    image: men.razorDetail,
    alt: "Barber refining the edge of a client's beard",
    focus: "50% 45%",
  },
];

/* ── Gallery ──────────────────────────────────────────────────────── */

export const menGallery: GalleryItem[] = [
  {
    image: men.mirrorCheck,
    alt: "Bearded man checking his beard line in the salon mirror",
    caption: "Checking the line",
    category: "Beard",
  },
  {
    image: men.scissorDetail,
    alt: "Scissors and comb working through the top of a client's hair",
    caption: "Scissor over comb",
    category: "Cut",
  },
  {
    image: men.clipperComb,
    alt: "Stylist blending a client's hair with clippers over a comb",
    caption: "Blending the fade",
    category: "Cut",
  },
  {
    image: men.finishPortrait,
    alt: "Man with swept-back hair and a short beard in a navy shirt, hands pressed together",
    caption: "The finish",
    category: "Style",
  },
  {
    image: men.chairRecline,
    alt: "Bearded man leaning back in the barber's chair, looking up",
    caption: "Back in the chair",
    category: "Grooming",
  },
  {
    image: men.studioDark,
    alt: "Studio portrait of a bearded man in a dark shirt",
    caption: "Clean and composed",
    category: "Style",
  },
  {
    image: men.suitCouch,
    alt: "Man with a top knot and a long, shaped beard seated in a pale suit",
    caption: "Suited and groomed",
    category: "Style",
  },
  {
    image: men.basinFoam,
    alt: "Hands working shampoo into a client's hair over the basin",
    caption: "At the basin",
    category: "Grooming",
  },
  {
    image: men.shavingKit,
    alt: "Shaving brush, bowl and razor laid out on a dark cloth",
    caption: "The kit",
    category: "Grooming",
  },
  {
    image: men.freshSmart,
    alt: "Smiling man with a sharp fresh cut and trimmed beard, in a black shirt",
    caption: "Fresh from the chair",
    category: "Cut",
  },
  {
    image: salon.tanChairs,
    alt: "Row of tan leather barber chairs in a warm, brick-walled salon",
    caption: "Take a seat",
    category: "Salon",
  },
];

/* ── Why Emerald ──────────────────────────────────────────────────── */

export const menReasons = [
  {
    title: "Personalised styling",
    text: "Face shape, hair type, your job, your routine. We ask first, then cut.",
  },
  {
    title: "Attention to detail",
    text: "We check the fade in two mirrors and the beard line twice. Finished means finished.",
  },
  {
    title: "Professional grooming",
    text: "Clean tools, steady hands and a clear explanation of what we are doing and why.",
  },
  {
    title: "A good hour in the chair",
    text: "No rush and no hard sell. Just an appointment that runs the way it should.",
  },
  {
    title: "Complete men's services",
    text: "Cut, beard, colour, wash, spa and treatments, so you can book one visit instead of three.",
  },
];
