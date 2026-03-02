import { SectionLabel } from "@/components/ui/SectionLabel";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-cream">

      {/* ── Aurora glows ────────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full opacity-[0.18] blur-[130px]"
          style={{
            top: "-20%", right: "-10%",
            width: "700px", height: "700px",
            background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-[0.12] blur-[100px]"
          style={{
            bottom: "-15%", left: "-10%",
            width: "500px", height: "500px",
            background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-32 pb-16 lg:px-8">
        <div className="grid w-full gap-16 lg:grid-cols-[1fr_400px] lg:gap-8 xl:grid-cols-[1fr_460px]">

          {/* LEFT — Typography */}
          <div className="flex flex-col justify-center">
            <SectionLabel label="Influencer Marketing Agency" className="mb-8" />

            <h1 className="mb-8 font-serif text-[clamp(3rem,6.5vw,6rem)] font-bold leading-[0.92] tracking-tight text-navy">
              The Art of<br />
              <em className="text-gold">Strategic</em><br />
              Influence.
            </h1>

            {/* Gold rule */}
            <div className="mb-8 h-px w-20 bg-gold" />

            <p className="mb-10 max-w-[46ch] text-lg leading-relaxed text-muted">
              We engineer influence for brands that refuse to be background noise.
              Precision-matched creators. Measurable outcomes. Cultural resonance that compounds.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-gold-dark"
              >
                Start a Partnership
                <span aria-hidden>→</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-navy px-8 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream"
              >
                See Our Work
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="mt-16 hidden items-center gap-3 lg:flex">
              <div className="flex h-8 w-5 items-start justify-center rounded-full border border-charcoal/20 p-1">
                <div className="h-1.5 w-0.5 animate-bounce rounded-full bg-gold" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-muted/60">
                Scroll to explore
              </span>
            </div>
          </div>

          {/* RIGHT — Editorial composition */}
          <div className="relative hidden items-center justify-center lg:flex">

            {/* Large outer ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[380px] w-[380px] rounded-full border border-gold/25" />
            </div>

            {/* Inner ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[260px] w-[260px] rounded-full border border-gold/15" />
            </div>

            {/* Vertical accent line left */}
            <div className="absolute left-10 top-1/2 h-28 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

            {/* Corner brackets */}
            <div aria-hidden className="absolute top-6 left-6 h-7 w-7 border-l border-t border-gold/40" />
            <div aria-hidden className="absolute bottom-6 right-6 h-7 w-7 border-r border-b border-gold/40" />

            {/* Centre monogram */}
            <span
              aria-hidden
              className="select-none font-serif text-[9rem] font-black leading-none text-navy/[0.04]"
            >
              A
            </span>

            {/* Floating stat — top right */}
            <div className="absolute top-10 -right-4 bg-navy px-5 py-4 text-right shadow-lg">
              <span className="block font-serif text-2xl font-bold text-gold">200+</span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-cream/50 mt-0.5">
                Campaigns Delivered
              </span>
            </div>

            {/* Floating stat — bottom left */}
            <div className="absolute bottom-12 -left-4 border border-cream-border bg-navy-mid/80 px-5 py-4 backdrop-blur-sm">
              <span className="block font-serif text-2xl font-bold text-navy">96%</span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-muted mt-0.5">
                Client Retention
              </span>
            </div>

            {/* "Est." label */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <span className="font-serif text-xs italic text-gold/50">Est. 2026</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Stats bar ─────────────────────────────────────────────────────── */}
      <div className="bg-navy-mid">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-navy/10 lg:grid-cols-4">
            {[
              { value: "200+",   label: "Campaigns Delivered" },
              { value: "£5.78", label: "Avg. Return Per £1" },
              { value: "96%",   label: "Client Retention"   },
              { value: "72h",   label: "Avg. Time to Live"  },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 py-8 px-4 text-center"
              >
                <span className="font-serif text-3xl font-bold text-gold">{value}</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-navy/50">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
