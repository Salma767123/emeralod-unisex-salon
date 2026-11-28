"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MaskImage } from "@/components/ui/MaskImage";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { menServices } from "@/content/men";
import { cn } from "@/lib/cn";
import { curtain } from "@/lib/motion";

/**
 * Men's services as a typographic index with a pinned preview.
 * Whichever line crosses the middle of the screen (or is pointed at) becomes
 * active: it brightens, and its photograph wipes across the frame on the left.
 * On small screens each service simply carries its own photograph.
 */
export function ServiceIndex() {
  const [active, setActive] = useState(0);
  const items = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-emerald-950 py-28 text-cream-50 lg:py-40">
      <div className="shell">
        <SectionIntro
          voice="bold"
          eyebrow="Men's services"
          lines={["Eight services.", <span key="o" className="text-gold-400">One standard.</span>]}
        >
          From a straightforward haircut to colour and care. Book one, or put a few together
          in a single visit.
        </SectionIntro>

        <div className="mt-16 grid gap-x-16 lg:mt-24 lg:grid-cols-12">
          {/* Pinned preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-emerald-900">
                {menServices.map((service, index) => (
                  <motion.div
                    key={service.id}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      clipPath: index <= active ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
                    }}
                    transition={{ duration: 0.95, ease: curtain }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      initial={false}
                      animate={{ scale: index === active ? 1 : 1.14 }}
                      transition={{ duration: 1.5, ease: curtain }}
                    >
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="38vw"
                        placeholder="blur"
                        className="object-cover grayscale contrast-[1.05]"
                        style={{ objectPosition: service.focus }}
                      />
                    </motion.div>
                  </motion.div>
                ))}
                <p className="absolute bottom-0 left-0 bg-gold-400 px-5 py-3 text-[0.66rem] font-medium uppercase tracking-[0.28em] text-emerald-950">
                  {menServices[active].badge}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-5">
                <p className="font-serif text-lg italic text-gold-400">
                  {menServices[active].number}
                  <span className="text-cream-50/40"> / 0{menServices.length}</span>
                </p>
                <div className="h-px flex-1 bg-cream-50/15">
                  <div
                    className="h-full origin-left bg-gold-400 transition-transform duration-700 ease-curtain"
                    style={{ transform: `scaleX(${(active + 1) / menServices.length})` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Index */}
          <ol className="border-b border-cream-50/15 lg:col-span-7">
            {menServices.map((service, index) => (
              <li
                key={service.id}
                id={service.id}
                data-index={index}
                ref={(el) => {
                  items.current[index] = el;
                }}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "scroll-mt-28 border-t border-cream-50/15 py-9 transition-opacity duration-700 lg:py-12",
                  active === index ? "lg:opacity-100" : "lg:opacity-35",
                )}
              >
                <div className="grid grid-cols-[3rem_1fr] items-baseline gap-x-3 lg:grid-cols-[4.5rem_1fr_auto]">
                  <span className="font-serif text-xl italic text-gold-400">{service.number}</span>
                  <div>
                    <h3 className="display-bold text-[clamp(1.5rem,2.8vw,2.9rem)]">{service.name}</h3>
                    <p className="mt-4 max-w-md leading-relaxed text-cream-50/70">{service.blurb}</p>
                  </div>
                  <span className="hidden border border-cream-50/25 px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.26em] lg:block">
                    {service.badge}
                  </span>
                </div>
                <MaskImage
                  src={service.image}
                  alt={service.alt}
                  sizes="92vw"
                  className="mt-7 aspect-[16/11] w-full lg:hidden"
                  imageClassName="grayscale contrast-[1.05]"
                  from={index % 2 ? "left" : "right"}
                  focus={service.focus}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
