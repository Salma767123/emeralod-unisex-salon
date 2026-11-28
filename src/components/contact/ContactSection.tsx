import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { CtaLink } from "@/components/ui/CtaLink";
import { Lines } from "@/components/ui/Lines";
import { MaskImage } from "@/components/ui/MaskImage";
import { Reveal } from "@/components/ui/Reveal";
import { site, telLink, whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";

type Props = {
  /** women: emerald with arches and pills · men: cream with square corners */
  edition: "women" | "men";
  eyebrow: string;
  lines: ReactNode[];
  intro: string;
  message: string;
  image: StaticImageData;
  imageAlt: string;
};

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal>
      <h3 className="eyebrow font-sans text-gold-500">{label}</h3>
      <div className="mt-4 space-y-1 text-[1.02rem] leading-relaxed">{children}</div>
    </Reveal>
  );
}

/**
 * Closing section for both editions: how to book, where to find the salon,
 * when it is open. Leads directly into the footer.
 */
export function ContactSection({ edition, eyebrow, lines, intro, message, image, imageAlt }: Props) {
  const women = edition === "women";
  const shape = women ? "pill" : "sharp";
  const { mapsEmbedUrl, mapsLink } = site.contact;
  const socials = site.social.filter((item) => item.href);

  return (
    <section
      id="contact"
      className={cn(
        "relative overflow-clip py-28 lg:py-40",
        women ? "bg-emerald-800 text-cream-50" : "bg-cream-100 text-ink",
      )}
    >
      <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className={cn("eyebrow", women ? "text-gold-300" : "text-gold-600")}>{eyebrow}</p>
          </Reveal>
          <Lines
            lines={lines}
            className={cn(
              "mt-6",
              women
                ? "display text-[clamp(3rem,7.6vw,8.4rem)]"
                : "display-bold text-[clamp(2.3rem,4.8vw,5rem)] text-emerald-900",
            )}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-[1.08rem] leading-relaxed opacity-80">{intro}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4">
            <CtaLink href={whatsappLink(message)} external tone={women ? "gold" : "solid"} shape={shape}>
              Book on WhatsApp
            </CtaLink>
            <CtaLink href={telLink} tone="line" shape={shape}>
              Call {site.contact.phoneDisplay}
            </CtaLink>
          </Reveal>

          <div
            className={cn(
              "mt-16 grid gap-x-10 gap-y-10 border-t pt-10 sm:grid-cols-3",
              women ? "border-cream-50/15" : "border-emerald-900/15",
            )}
          >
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
                  className="mt-3 inline-block border-b border-current/40 pb-0.5 text-sm transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  Get directions →
                </a>
              )}
            </Detail>
            <Detail label="Hours">
              <dl>
                {site.hours.map((row) => (
                  <div key={row.days} className="flex flex-col">
                    <dt className="opacity-60">{row.days}</dt>
                    <dd className="mb-2">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </Detail>
            <Detail label="Follow">
              {socials.length > 0
                ? socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition-colors hover:text-gold-400"
                    >
                      {item.label}
                    </a>
                  ))
                : site.social.map((item) => (
                    <p key={item.label}>
                      {item.label} <span className="block text-sm opacity-60">{item.handle}</span>
                    </p>
                  ))}
            </Detail>
          </div>
        </div>

        {/* Map, in the edition's frame */}
        <div className="relative lg:col-span-5">
          <div
            className={cn(
              "relative aspect-[4/5] w-full overflow-hidden",
              women ? "arch" : "",
            )}
          >
            {mapsEmbedUrl ? (
              <iframe
                src={mapsEmbedUrl}
                title={`Map showing the location of ${site.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0 grayscale-[0.25]"
              />
            ) : (
              <>
                <MaskImage
                  src={image}
                  alt={imageAlt}
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="size-full"
                  imageClassName={women ? undefined : "grayscale"}
                  parallax={30}
                />
                <div className="absolute inset-0 bg-emerald-950/55" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-cream-50 lg:p-9">
                  <p className="eyebrow text-gold-300">Map</p>
                  <p className="mt-3 font-serif text-3xl leading-tight">Location to be added</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-50/75">
                    The Google Map appears here once the salon&apos;s embed link is set in{" "}
                    <code className="text-gold-300">src/config/site.ts</code>.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
