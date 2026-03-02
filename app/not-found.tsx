import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">

      {/* Gold rule top */}
      <div className="mb-10 h-px w-16 bg-gold" />

      {/* 404 */}
      <p className="mb-4 font-serif text-[clamp(6rem,18vw,12rem)] font-bold leading-none tracking-tight text-navy/[0.07] select-none">
        404
      </p>

      {/* Headline */}
      <h1 className="mb-4 font-serif text-3xl font-bold text-navy lg:text-4xl">
        This page doesn't exist.
      </h1>

      <p className="mb-10 max-w-[38ch] leading-relaxed text-muted">
        The page you're looking for may have moved or never existed. Let's get
        you back to somewhere useful.
      </p>

      {/* CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-gold-dark"
        >
          Back to Home
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 border border-navy px-8 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream"
        >
          Get in Touch
        </Link>
      </div>

      {/* Tagline */}
      <p className="mt-16 font-serif text-sm italic text-gold/50">
        Influence, refined.
      </p>

    </div>
  );
}
