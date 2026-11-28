"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Logo";
import { menServices } from "@/content/men";
import { womenServices } from "@/content/women";
import { site, telLink, whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { curtain, silk } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

type Edition = "women" | "men";

const editions = {
  women: {
    href: "/",
    label: "Women's",
    title: "The Women's Edit",
    intro: "Bridal, occasion and creative makeup, with hairstyling to match.",
    services: womenServices,
  },
  men: {
    href: "/men",
    label: "Men's",
    title: "The Men's Edit",
    intro: "Haircuts, beard work, colour and care, done with a steady hand.",
    services: menServices,
  },
} as const;

/** Link whose letters roll up one after another on hover (see `.roll-letters`). */
function RollLink({ href, children }: { href: string; children: string }) {
  return (
    <TransitionLink
      href={href}
      className="block whitespace-nowrap py-1 text-[0.72rem] font-semibold uppercase leading-[1.6] tracking-[0.22em]"
    >
      <span aria-hidden="true" className="roll-letters block overflow-hidden">
        {Array.from(children).map((letter, index) => (
          <span key={index} style={{ "--i": index } as CSSProperties}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
      <span className="sr-only">{children}</span>
    </TransitionLink>
  );
}

export function Header() {
  const pathname = usePathname();
  const edition: Edition = pathname.startsWith("/men") ? "men" : "women";
  const dark = edition === "men";
  const base = dark ? "/men" : "/";

  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState<Edition | null>(null);
  const [preview, setPreview] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Transparent over the hero, a floating bar once the page moves; it tucks
  // away while reading down and returns the moment the visitor scrolls up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setSolid(y > 48);
    setHidden(y > 640 && y > previous);
  });

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    return unlockScroll;
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openPanel = (key: Edition) => {
    window.clearTimeout(closeTimer.current);
    if (panel !== key) setPreview(0);
    setPanel(key);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPanel(null), 160);
  };
  const closeAll = () => {
    window.clearTimeout(closeTimer.current);
    setPanel(null);
    setMenuOpen(false);
  };

  // The women's home page opens on a dark emerald hero; until the bar turns
  // solid, the header there is set in cream like the men's.
  const overHero = pathname === "/" && !solid;
  const lightText = menuOpen || dark || overHero;
  const goldButton = dark || menuOpen || overHero;
  const sectionLinks = [
    { label: "About Us", href: `${base}#about` },
    { label: "Gallery", href: `${base}#gallery` },
    { label: "Contact", href: `${base}#contact` },
  ];
  const active = panel ? editions[panel] : null;
  const panelDark = panel === "men";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <motion.div
          className="pointer-events-auto relative"
          initial={false}
          animate={{ y: hidden && !panel && !menuOpen ? "-130%" : "0%" }}
          transition={{ duration: 0.7, ease: curtain }}
        >
          <div
            className={cn(
              "mx-auto flex items-center justify-between border transition-[max-width,margin,padding,background-color,border-color,border-radius] duration-700 ease-silk",
              lightText ? "text-cream-50" : "text-ink",
              solid && !menuOpen
                ? cn(
                    "mt-3 max-w-[min(1240px,calc(100%-1.5rem))] px-5 py-2.5 backdrop-blur-xl lg:px-7",
                    dark
                      ? "rounded-none border-cream-50/10 bg-emerald-950/80"
                      : "rounded-full border-emerald-900/10 bg-cream-50/85",
                  )
                : "mt-0 max-w-[1480px] rounded-none border-transparent px-[clamp(1.25rem,4vw,4rem)] py-5 lg:py-6",
            )}
          >
            <TransitionLink href="/" aria-label={`${site.name} — home`} onClick={closeAll}>
              <Logo compact={solid && !menuOpen} />
            </TransitionLink>

            {/* ── Desktop navigation ─────────────────────────────── */}
            {/* Inline navigation needs ~1280px; below that the menu button takes over. */}
            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center gap-8 xl:gap-10">
                <li>
                  <RollLink href="/">Home</RollLink>
                </li>
                <li onMouseLeave={scheduleClose}>
                  <div
                    className={cn(
                      "relative flex border p-1 transition-colors duration-500",
                      dark
                        ? "rounded-none border-cream-50/20"
                        : overHero
                          ? "rounded-full border-cream-50/25"
                          : "rounded-full border-emerald-900/15",
                    )}
                  >
                    {(Object.keys(editions) as Edition[]).map((key) => {
                      const current = edition === key;
                      return (
                        <TransitionLink
                          key={key}
                          href={editions[key].href}
                          aria-current={current ? "page" : undefined}
                          aria-expanded={panel === key}
                          onMouseEnter={() => openPanel(key)}
                          onFocus={() => openPanel(key)}
                          onClick={closeAll}
                          className={cn(
                            "relative px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.26em] transition-colors duration-500",
                            current
                              ? dark
                                ? "text-emerald-950"
                                : overHero
                                  ? "text-emerald-900"
                                  : "text-cream-50"
                              : "opacity-70 hover:opacity-100",
                          )}
                        >
                          {current && (
                            <motion.span
                              layoutId="edition-pill"
                              className={cn(
                                "absolute inset-0",
                                "transition-colors duration-500",
                                dark
                                  ? "rounded-none bg-gold-400"
                                  : overHero
                                    ? "rounded-full bg-cream-50"
                                    : "rounded-full bg-emerald-800",
                              )}
                              transition={{ duration: 0.7, ease: curtain }}
                            />
                          )}
                          <span className="relative">{editions[key].label}</span>
                        </TransitionLink>
                      );
                    })}
                  </div>
                </li>
                {sectionLinks.map((link) => (
                  <li key={link.label}>
                    <RollLink href={link.href}>{link.label}</RollLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group/book relative hidden items-center gap-3 overflow-hidden whitespace-nowrap px-5 py-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 sm:inline-flex",
                  dark ? "rounded-none" : "rounded-full",
                  goldButton
                    ? "bg-gold-400 text-emerald-950"
                    : "bg-emerald-800 text-cream-50 hover:text-emerald-950",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-curtain group-hover/book:scale-y-100",
                    goldButton ? "bg-cream-50" : "bg-gold-400",
                  )}
                />
                <span aria-hidden="true" className="relative size-1.5 rounded-full bg-current" />
                <span className="relative">Book Appointment</span>
              </a>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="relative grid size-11 place-items-center xl:hidden"
              >
                <span
                  className={cn(
                    "absolute h-px w-6 bg-current transition-transform duration-500 ease-curtain",
                    menuOpen ? "rotate-45" : "-translate-y-[5px]",
                  )}
                />
                <span
                  className={cn(
                    "absolute h-px w-6 bg-current transition-transform duration-500 ease-curtain",
                    menuOpen ? "-rotate-45" : "translate-y-[5px]",
                  )}
                />
              </button>
            </div>
          </div>

          {/* ── Edition panel: services at a glance ─────────────── */}
          <AnimatePresence>
            {active && panel && (
              <motion.div
                key={panel}
                onMouseEnter={() => window.clearTimeout(closeTimer.current)}
                onMouseLeave={scheduleClose}
                className={cn(
                  "absolute inset-x-0 top-full mx-auto mt-2 hidden w-[min(1120px,calc(100%-3rem))] grid-cols-12 gap-8 p-8 shadow-[0_40px_80px_-40px_rgba(4,28,21,0.45)] xl:grid",
                  panelDark ? "bg-emerald-950 text-cream-50" : "rounded-[2rem] bg-cream-50 text-ink",
                )}
                initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.6, ease: curtain }}
              >
                <div className="col-span-4 flex flex-col justify-between">
                  <div>
                    <p className="eyebrow text-gold-500">Emerald Unisex Salon</p>
                    <p
                      className={cn(
                        "mt-4 text-5xl",
                        panelDark ? "display-bold" : "display italic",
                      )}
                    >
                      {active.title}
                    </p>
                    <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed opacity-70">
                      {active.intro}
                    </p>
                  </div>
                  <TransitionLink
                    href={active.href}
                    onClick={closeAll}
                    className="mt-8 inline-flex w-fit items-center gap-3 border-b border-current/30 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.26em] transition-colors hover:border-gold-400 hover:text-gold-500"
                  >
                    Open the {active.label.toLowerCase()} page
                    <span aria-hidden="true">→</span>
                  </TransitionLink>
                </div>

                <ol className="col-span-5 self-center">
                  {active.services.map((service, index) => (
                    <li key={service.id} className="border-b border-current/10 last:border-b-0">
                      <TransitionLink
                        href={`${active.href === "/" ? "/" : active.href}#${service.id}`}
                        onClick={closeAll}
                        onMouseEnter={() => setPreview(index)}
                        onFocus={() => setPreview(index)}
                        className={cn(
                          "flex items-baseline gap-4 py-2.5 transition-[opacity,padding] duration-500 ease-silk",
                          preview === index ? "pl-3 opacity-100" : "opacity-55",
                        )}
                      >
                        <span className="text-[0.65rem] tracking-[0.2em] text-gold-500">
                          {service.number}
                        </span>
                        <span className="font-serif text-[1.35rem] leading-tight">{service.name}</span>
                      </TransitionLink>
                    </li>
                  ))}
                </ol>

                <div
                  className={cn(
                    "relative col-span-3 aspect-[4/5] self-center overflow-hidden",
                    panelDark ? "" : "arch",
                  )}
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={active.services[preview].id}
                      className="absolute inset-0"
                      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.7, ease: curtain }}
                    >
                      <Image
                        src={active.services[preview].image}
                        alt=""
                        fill
                        sizes="280px"
                        className={cn("object-cover", panelDark && "grayscale")}
                        style={{ objectPosition: active.services[preview].focus }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>

      {/* ── Mobile menu ─────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-emerald-900 px-[clamp(1.25rem,4vw,4rem)] pb-10 pt-28 text-cream-50 xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: curtain }}
          >
            <nav aria-label="Mobile">
              <motion.ul
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: 0.07, delayChildren: 0.25 }}
              >
                {[
                  { label: "Home", href: "/" },
                  { label: "Women's", href: "/#services" },
                  { label: "Men's", href: "/men" },
                  ...sectionLinks,
                ].map((link, index) => (
                  <li key={link.label} className="overflow-hidden border-b border-cream-50/10">
                    <motion.div
                      variants={{
                        hidden: { y: "110%" },
                        show: { y: "0%", transition: { duration: 0.9, ease: silk } },
                      }}
                    >
                      <TransitionLink
                        href={link.href}
                        onClick={closeAll}
                        className="flex items-baseline justify-between py-3 sm:py-4"
                      >
                        <span className="font-serif text-[1.75rem] leading-none tracking-[-0.02em] sm:text-[2.4rem]">
                          {link.label}
                        </span>
                        <span className="text-[0.65rem] tracking-[0.2em] text-gold-400">
                          0{index + 1}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  </li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              className="mt-auto pt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: silk, delay: 0.7 }}
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-full bg-gold-400 px-6 py-4 text-[0.68rem] sm:px-7 sm:py-5 sm:text-[0.72rem] font-medium uppercase tracking-[0.26em] text-emerald-950"
              >
                Book on WhatsApp <span aria-hidden="true">→</span>
              </a>
              <div className="mt-6 flex items-end justify-between gap-6 text-sm text-cream-50/70">
                <a href={telLink} className="underline-offset-4 hover:underline">
                  {site.contact.phoneDisplay}
                </a>
                <p className="max-w-[55%] text-right text-xs leading-relaxed">
                  {site.contact.addressLines.join(", ")}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
