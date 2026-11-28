/**
 * Business details for Emerald Unisex Salon.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  PLACEHOLDERS — replace every value marked `PLACEHOLDER` before launch.
 *  Nothing below was invented: where the salon's real details were not
 *  supplied, the site shows an obviously bracketed placeholder instead.
 * ─────────────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Emerald Unisex Salon",
  shortName: "Emerald",
  tagline: "Bridal makeup, hairstyling and grooming",
  description:
    "Emerald Unisex Salon offers bridal, reception, engagement, party and creative makeup for women, and haircuts, beard styling, hair colour and grooming for men.",

  /** Public site URL, used for canonical links, sitemap and social cards. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    /** PLACEHOLDER — shown on the site exactly as written. */
    phoneDisplay: "+91 00000 00000",
    /** PLACEHOLDER — digits only, with country code, for tel: links. */
    phoneHref: "+910000000000",
    /** PLACEHOLDER — digits only, with country code, no "+", for wa.me links. */
    whatsappNumber: "910000000000",
    /** PLACEHOLDER — one entry per line of the postal address. */
    addressLines: ["[Shop / building number, street name]", "[Area, city — PIN code]"],
    /**
     * PLACEHOLDER — Google Maps → Share → "Embed a map" → copy the iframe `src`.
     * Leave empty to show the "location to be added" panel instead of a map.
     */
    mapsEmbedUrl: "",
    /** PLACEHOLDER — Google Maps share link, used by the "Get directions" button. */
    mapsLink: "",
  },

  /** PLACEHOLDER — opening hours. Add or remove rows as needed. */
  hours: [
    { days: "Monday – Saturday", time: "[Opening hours]" },
    { days: "Sunday", time: "[Opening hours]" },
  ],

  /** PLACEHOLDER — leave `href` empty to hide a network. */
  social: [
    { label: "Instagram", handle: "[@instagram-handle]", href: "" },
    { label: "Facebook", handle: "[Facebook page]", href: "" },
  ],
} as const;

const enc = encodeURIComponent;

/** WhatsApp deep link with a pre-filled appointment message. */
export function whatsappLink(message = "Hello Emerald, I would like to book an appointment.") {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${enc(message)}`;
}

export const telLink = `tel:${site.contact.phoneHref}`;
