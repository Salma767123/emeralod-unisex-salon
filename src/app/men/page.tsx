import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { FilmstripGallery } from "@/components/gallery/FilmstripGallery";
import { Approach } from "@/components/men/Approach";
import { MenHero } from "@/components/men/Hero";
import { Highlights } from "@/components/men/Highlights";
import { ServiceIndex } from "@/components/men/ServiceIndex";
import { WhyThread } from "@/components/men/WhyThread";
import { menGallery } from "@/content/men";
import { men } from "@/lib/images";

export const metadata: Metadata = {
  title: "Men's Haircuts, Beard Styling & Grooming",
  description:
    "Men's haircuts, hair styling, beard trimming, hair wash, hair spa, colouring, treatments and professional grooming at Emerald Unisex Salon.",
  alternates: { canonical: "/men" },
};

/** Men's edit. Same brand, a darker and sharper voice. */
export default function MenPage() {
  return (
    <>
      <MenHero />
      <Approach />
      <ServiceIndex />
      <Highlights />
      <FilmstripGallery items={menGallery} />
      <WhyThread />
      <ContactSection
        edition="men"
        eyebrow="Contact & appointment"
        lines={["Book", <span key="c" className="text-gold-600">the chair.</span>]}
        intro="Message us with the service you are after and a time that suits. We will confirm the slot, and you can walk straight in."
        message="Hello Emerald, I would like to book a men's grooming appointment."
        image={men.salonWide}
        imageAlt="Barber at work on a client in a softly lit salon lined with mirrors"
      />
    </>
  );
}
