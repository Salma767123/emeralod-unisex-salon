import type { Metadata } from "next";
import { TransitionLink } from "@/components/layout/PageTransition";
import { GemMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="grid min-h-[100svh] place-items-center bg-cream-100 px-6 py-40 text-center">
      <div>
        <GemMark className="mx-auto h-14 w-auto text-gold-500" />
        <p className="eyebrow mt-10 text-gold-600">Error 404</p>
        <h1 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] text-emerald-900">
          This page is <em>not in the edit.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ink/70">
          The link may be old, or the page may have moved. Both editions are one step away.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <TransitionLink
            href="/"
            className="rounded-full bg-emerald-800 px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-cream-50 transition-colors duration-500 hover:bg-gold-400 hover:text-emerald-950"
          >
            The Women&apos;s Edit
          </TransitionLink>
          <TransitionLink
            href="/men"
            className="rounded-full border border-emerald-900/30 px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-emerald-900 transition-colors duration-500 hover:border-gold-500 hover:text-gold-600"
          >
            The Men&apos;s Edit
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
