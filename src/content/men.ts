import { men, salon, tamil } from "@/lib/images";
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
    image: men.classicQuiff,
    alt: "Side view of a young man with a high textured cut, tapered sides and a full beard",
    focus: "50% 12%",
  },
  {
    id: "hair-styling",
    number: "02",
    name: "Hair Styling",
    badge: "Style",
    blurb:
      "Blow-dried, set and finished for the day or the event, with a quick lesson on recreating it at home.",
    image: men.stripedShirt,
    alt: "Young man with a voluminous styled quiff, seated in a striped shirt",
    focus: "55% 12%",
  },
  {
    id: "beard-trimming-styling",
    number: "03",
    name: "Beard Trimming & Styling",
    badge: "Beard",
    blurb:
      "Lines cleaned, length balanced and the shape matched to your face. From stubble to a full beard.",
    image: men.plaidProfile,
    alt: "Profile of a man with a neatly lined, trimmed beard",
    focus: "50% 18%",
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
    image: men.beardMaroonShirt,
    alt: "Young man with thick, glossy swept-back hair looking over his shoulder",
    focus: "45% 12%",
  },
  {
    id: "professional-grooming",
    number: "08",
    name: "Professional Grooming",
    badge: "Finish",
    blurb:
      "The finishing work: a tidy neckline, sharp edges and a put-together look before an interview, a function or your own wedding.",
    image: men.greyShirt,
    alt: "Well-groomed young man with a neat quiff and beard in a grey shirt",
    focus: "55% 24%",
  },
];

/* ── Hair & grooming highlights ───────────────────────────────────── */

export const menHighlights = [
  {
    title: "Modern hairstyles",
    text: "Texture, fades and movement. Current, without trying too hard.",
    image: men.modernStyle,
    alt: "Young man with a textured, swept-up haircut and trimmed beard, seated against a pale wall",
    focus: "50% 18%",
  },
  {
    title: "Classic hairstyles",
    text: "Side parts, slick-backs and scissor cuts that have never needed a trend.",
    image: men.classicQuiff,
    alt: "Man with a high swept-back quiff, full beard and glasses in an olive shirt, seen in profile",
    focus: "50% 22%",
  },
  {
    title: "Beard styling",
    text: "A beard should frame the face. We shape the line first, then the length.",
    image: men.beardMaroonShirt,
    alt: "Man with a shaped dark beard and swept-up hair in a maroon shirt, looking over his shoulder",
    focus: "50% 14%",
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
    image: tamil.mYoungSuit,
    alt: "Young man with a styled quiff and full groomed beard in a navy suit",
    caption: "Beard, shaped",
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
    image: tamil.mYoungStudio,
    alt: "Young man with a swept-up fade and trimmed beard in a dark shirt, studio portrait",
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
    image: men.stripedShirt,
    alt: "Smiling bearded man with a swept-up quiff in a striped blue shirt and light jeans",
    caption: "Clean and composed",
    category: "Style",
  },
  {
    image: men.plaidProfile,
    alt: "Man with textured swept hair and a trimmed beard in an open plaid shirt, seen in profile",
    caption: "Textured and easy",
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
    image: tamil.mShadesProfile,
    alt: "Young man with a styled quiff and trimmed beard wearing sunglasses, seen in profile",
    caption: "Fresh from the chair",
    category: "Cut",
  },
  {
    image: men.classicQuiff,
    alt: "Man with a high swept-back quiff, full beard and glasses in an olive shirt, seen in profile",
    caption: "Classic quiff",
    category: "Style",
  },
  {
    image: men.beardMaroonShirt,
    alt: "Man with a shaped dark beard and swept-up hair in a maroon shirt, looking over his shoulder",
    caption: "Sharp beard line",
    category: "Beard",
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
