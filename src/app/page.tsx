import type { Metadata } from "next";
import { EditorialGallery } from "@/components/gallery/EditorialGallery";
import { AboutPanels } from "@/components/women/AboutPanels";
import { AppointmentStack } from "@/components/women/AppointmentStack";
import { ContactFinale } from "@/components/women/ContactFinale";
import { WomenHero } from "@/components/women/Hero";
import { Preloader } from "@/components/women/Preloader";
import { ServiceSlider } from "@/components/women/ServiceSlider";
import { WaveBreak } from "@/components/women/WaveBreak";
import { womenGallery } from "@/content/women";

export const metadata: Metadata = {
  title: { absolute: "Emerald Unisex Salon — Bridal, Occasion & Creative Makeup" },
  description:
    "Bridal, reception, engagement, bridesmaid, party, photoshoot and creative makeup with hairstyling to match, at Emerald Unisex Salon.",
  alternates: { canonical: "/" },
};

/**
 * Women's edit — also the home page.
 *
 * Top to bottom: opening card, hero, all seven services (pinned slider that
 * opens out of the hero), about + what to expect (pinned panels, with the
 * last service's bride turning her way in), a wave of service names, how an
 * appointment goes (pinned stack of three cards, then a fourth that turns
 * over and opens into the makeup highlights), gallery, contact.
 */
export default function WomenPage() {
  return (
    <>
      <Preloader />
      <WomenHero />
      <ServiceSlider />
      <AboutPanels />
      <WaveBreak />
      <AppointmentStack />
      <EditorialGallery items={womenGallery} />
      <ContactFinale />
    </>
  );
}
