"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Logo";
import { menServices } from "@/content/men";
import { womenServices } from "@/content/women";
import { site, telLink, whatsappLink } from "@/config/site";

const noop = () => () => {};

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <TransitionLink
      href={href}
      className="group/f inline-flex items-center py-1 text-cream-50/65 transition-colors duration-500 hover:text-cream-50"
    >
      <span
        aria-hidden="true"
        className="h-px w-0 bg-gold-400 transition-[width,margin] duration-500 ease-silk group-hover/f:mr-2.5 group-hover/f:w-4"
      />
      {children}
    </TransitionLink>
  );
}

export function Footer() {
  const pathname = usePathname();
  const base = pathname.startsWith("/men") ? "/men" : "/";
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
  const socials = site.social.filter((item) => item.href);

  return (
    <footer className="relative overflow-clip bg-emerald-950 text-cream-50">
      <div className="shell pb-14 pt-20 lg:pb-20 lg:pt-24">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-7 max-w-sm text-[0.98rem] leading-relaxed text-cream-50/65">
              A unisex salon for bridal and occasion makeup, hairstyling and men&apos;s grooming.
              Considered work, an unhurried chair and a look that feels like you.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border-b border-gold-400/60 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-gold-300 transition-colors duration-500 hover:border-cream-50 hover:text-cream-50"
            >
              Book on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="eyebrow font-sans text-gold-400">Explore</h2>
              <ul className="mt-5 space-y-1 text-[0.95rem]">
                <li>
                  <FooterLink href="/">Home</FooterLink>
                </li>
                <li>
                  <FooterLink href="/#services">Women&apos;s</FooterLink>
                </li>
                <li>
                  <FooterLink href="/men">Men&apos;s</FooterLink>
                </li>
                <li>
                  <FooterLink href={`${base}#about`}>About Us</FooterLink>
                </li>
                <li>
                  <FooterLink href={`${base}#gallery`}>Gallery</FooterLink>
                </li>
                <li>
                  <FooterLink href={`${base}#contact`}>Contact</FooterLink>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="eyebrow font-sans text-gold-400">Women&apos;s Services</h2>
              <ul className="mt-5 space-y-1 text-[0.95rem]">
                {womenServices.map((service) => (
                  <li key={service.id}>
                    <FooterLink href={`/#${service.id}`}>{service.name}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow font-sans text-gold-400">Men&apos;s Services</h2>
              <ul className="mt-5 space-y-1 text-[0.95rem]">
                {menServices.map((service) => (
                  <li key={service.id}>
                    <FooterLink href={`/men#${service.id}`}>{service.name}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow font-sans text-gold-400">Contact</h2>
              <address className="mt-5 space-y-3 text-[0.95rem] not-italic leading-relaxed text-cream-50/65">
                <p>
                  {site.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <p>
                  <a href={telLink} className="transition-colors hover:text-cream-50">
                    {site.contact.phoneDisplay}
                  </a>
                </p>
              </address>
              <ul className="mt-5 space-y-1 text-[0.95rem] text-cream-50/65">
                {socials.length > 0
                  ? socials.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-cream-50"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))
                  : site.social.map((item) => (
                      <li key={item.label}>
                        {item.label} <span className="text-cream-50/40">{item.handle}</span>
                      </li>
                    ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div className="relative border-t border-cream-50/10 bg-emerald-950">
        <div className="shell flex flex-col items-start justify-between gap-3 py-6 text-xs text-cream-50/50 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="tracking-[0.3em] uppercase">Makeup · Hair · Grooming</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 uppercase tracking-[0.26em] transition-colors hover:text-cream-50"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
