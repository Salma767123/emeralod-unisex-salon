import Image from "next/image";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskImage } from "@/components/ui/MaskImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { RoundCta } from "@/components/ui/RoundCta";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import { contactImage } from "@/content/women";
import { site, telLink, whatsappLink } from "@/config/site";
import { cut } from "@/lib/images";

const MESSAGE = "Hello Emerald, I would like to book a makeup appointment.";

function Detail({ label, children, delay = 0 }: { label: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <h3 className="eyebrow font-sans text-gold-300">{label}</h3>
      <div className="mt-4 space-y-1 text-[1rem] leading-relaxed text-cream-50/85">{children}</div>
    </Reveal>
  );
}

/**
 * Closing section of the women's page: how to book, where the salon is and
 * when it is open. A portrait in an arch carries a tilted band that leans
 * toward the cursor, with the booking button pinned to its corner.
 */
export function ContactFinale() {
  const { mapsEmbedUrl, mapsLink } = site.contact;
  const socials = site.social.filter((item) => item.href);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-clip bg-emerald-800 py-24 text-cream-50 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_50%_44%,var(--color-emerald-600)_0%,transparent_75%)] opacity-70"
      />

      <div className="shell relative">
        <div className="text-center">
          <Reveal>
            <Tag>Contact &amp; location</Tag>
          </Reveal>
          <SplitText
            as="h2"
            id="contact-title"
            spread={0.45}
            className="display mt-6 text-[clamp(2.3rem,4.8vw,4.6rem)]"
            lines={[["Your chair ", { text: "is waiting.", className: "italic text-gold-300" }]]}
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-cream-50/78">
              Tell us the date, the occasion and what you have in mind. We will reply with
              availability and help you plan the look.
            </p>
          </Reveal>
        </div>

        {/* Portrait, band and booking button */}
        <div className="relative mx-auto mt-14 w-[min(72vw,22rem)] lg:mt-16 lg:w-[min(27vw,24rem)]">
          <MaskImage
            src={contactImage.image}
            alt={contactImage.alt}
            sizes="(min-width: 1024px) 27vw, 72vw"
            className="arch aspect-[3/4] w-full"
            parallax={28}
            focus={contactImage.focus}
          />
          <Magnetic
            strength={0.16}
            className="absolute left-1/2 top-[60%] z-10 block w-[126%] -translate-x-1/2"
          >
            <div className="rotate-[4deg] rounded-[6px] bg-gold-400 px-6 py-3.5 text-center text-emerald-950 shadow-[0_24px_40px_-22px_rgba(2,18,13,0.7)] lg:py-4">
              <p className="font-serif text-[clamp(1.35rem,2.1vw,1.85rem)] leading-none">
                Reserve your date
              </p>
              <p className="eyebrow mt-2.5 text-emerald-950/70">Message us on WhatsApp, or call</p>
            </div>
          </Magnetic>
          <div className="absolute -bottom-9 -right-9 z-20 lg:-right-24">
            <RoundCta
              href={whatsappLink(MESSAGE)}
              external
              lines={["Book on", "WhatsApp"]}
              tone="cream"
              tilt={-12}
              className="size-[7.25rem] lg:size-[9rem]"
            />
          </div>

          {/* Still life, either side (desktop) */}
          <Parallax
            distance={-70}
            rotate={8}
            className="pointer-events-none absolute -left-[78%] top-[6%] hidden w-[58%] lg:block"
          >
            <Image
              src={cut.brushFan}
              alt=""
              sizes="16vw"
              className="h-auto w-full -scale-x-100 rotate-[18deg] drop-shadow-[0_22px_26px_rgba(2,18,13,0.45)]"
            />
          </Parallax>
          <Parallax
            distance={90}
            rotate={-10}
            className="pointer-events-none absolute -right-[72%] top-[4%] hidden w-[42%] lg:block"
          >
            <Image
              src={cut.lipstickRed}
              alt=""
              sizes="12vw"
              className="h-auto w-full rotate-[24deg] drop-shadow-[0_22px_26px_rgba(2,18,13,0.45)]"
            />
          </Parallax>
        </div>

        {/* Details */}
        <div className="mt-24 grid gap-x-10 gap-y-10 border-t border-cream-50/15 pt-10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          <Detail label="Find us">
            <address className="not-italic">
              {site.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            {mapsLink && (
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block border-b border-current/40 pb-0.5 text-sm transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                Get directions →
              </a>
            )}
          </Detail>
          <Detail label="Hours" delay={0.06}>
            <dl>
              {site.hours.map((row) => (
                <div key={row.days} className="flex flex-col">
                  <dt className="text-cream-50/55">{row.days}</dt>
                  <dd className="mb-2">{row.time}</dd>
                </div>
              ))}
            </dl>
          </Detail>
          <Detail label="Call" delay={0.12}>
            <a href={telLink} className="transition-colors hover:text-gold-300">
              {site.contact.phoneDisplay}
            </a>
            <a
              href={whatsappLink(MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-colors hover:text-gold-300"
            >
              WhatsApp
            </a>
          </Detail>
          <Detail label="Follow" delay={0.18}>
            {socials.length > 0
              ? socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </a>
                ))
              : site.social.map((item) => (
                  <p key={item.label}>
                    {item.label} <span className="block text-sm text-cream-50/55">{item.handle}</span>
                  </p>
                ))}
          </Detail>
        </div>

        {/* Map */}
        <Reveal className="mt-12">
          {mapsEmbedUrl ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:aspect-[16/7]">
              <iframe
                src={mapsEmbedUrl}
                title={`Map showing the location of ${site.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0 grayscale-[0.25]"
              />
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-cream-50/25 px-6 py-7 text-center">
              <p className="font-serif text-xl">Location to be added</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-cream-50/65">
                The Google Map appears here once the salon&apos;s embed link is set in{" "}
                <code className="text-gold-300">src/config/site.ts</code>.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
