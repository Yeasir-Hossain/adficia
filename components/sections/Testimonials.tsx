import { SectionLabel } from "@/components/ui/SectionLabel";

const FEATURED = {
  quote:
    "Adficia didn't just find us influencers — they found us the right ones. The campaign felt authentic in a way our previous agency's work never did. We saw engagement rates we hadn't touched in three years.",
  author: "Sarah Chen",
  title: "Chief Marketing Officer",
  company: "Luminary Skincare",
} as const;

const TESTIMONIALS = [
  {
    quote:
      "From brief to live in four days. The level of execution and communication was unlike anything we'd experienced in the influencer space. They treated our launch like it was their own.",
    author: "James Whitfield",
    title: "Founder",
    company: "Kova Tech",
  },
  {
    quote:
      "The post-campaign analytics alone were worth it. Adficia helped us understand our audience in a completely new way — we've restructured our entire content strategy around those insights.",
    author: "Priya Mehta",
    title: "Head of Brand",
    company: "Verdant Wellness",
  },
] as const;

export function Testimonials() {
  return (
    <section className="relative bg-cream py-28 lg:py-36">

      {/* Watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-navy/[0.025]"
      >
        05
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 lg:mb-20">
          <SectionLabel index="05" label="Client Voices" className="mb-6" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] font-bold leading-[1.05] tracking-tight text-navy">
              Heard From the<br />
              <em className="text-gold">Brands We've</em><br />
              Partnered With.
            </h2>
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted sm:text-right lg:pb-2">
              Real words from real clients. No curation, no spin.
            </p>
          </div>
        </div>

        {/* ── Featured testimonial ─────────────────────────────────────── */}
        <div className="relative mb-4 border-l-2 border-gold bg-white p-10 lg:p-14">

          {/* Decorative quote mark */}
          <span
            aria-hidden
            className="absolute right-10 top-6 select-none font-serif text-[8rem] leading-none text-gold/10"
          >
            "
          </span>

          <div className="grid gap-10 lg:grid-cols-[1fr_220px]">

            {/* Quote */}
            <div className="flex flex-col gap-8">
              <p className="font-serif text-xl italic leading-relaxed text-navy lg:text-2xl">
                "{FEATURED.quote}"
              </p>
              <div className="h-px w-12 bg-gold" />
              <div>
                <p className="font-semibold text-navy">{FEATURED.author}</p>
                <p className="mt-0.5 text-sm text-muted">{FEATURED.title}</p>
              </div>
            </div>

            {/* Company badge */}
            <div className="flex items-center justify-start lg:items-end lg:justify-end">
              <div className="border border-cream-border px-5 py-3 text-center">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Client
                </span>
                <span className="block font-serif text-base font-bold text-navy mt-1">
                  {FEATURED.company}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ── Two supporting testimonials ──────────────────────────────── */}
        <div className="grid gap-4 sm:grid-cols-2">
          {TESTIMONIALS.map(({ quote, author, title, company }) => (
            <div
              key={author}
              className="group relative flex flex-col gap-6 border border-cream-border bg-cream-dark/40 p-8 transition-colors duration-300 hover:border-gold/40 hover:bg-white"
            >
              {/* Corner accent */}
              <div className="absolute top-5 right-5 h-5 w-5 border-t border-r border-gold/30 transition-colors duration-300 group-hover:border-gold/60" />

              <p className="font-serif text-base italic leading-relaxed text-navy/80 lg:text-lg">
                "{quote}"
              </p>

              <div className="flex items-end justify-between border-t border-cream-border pt-5">
                <div>
                  <p className="text-sm font-semibold text-navy">{author}</p>
                  <p className="mt-0.5 text-xs text-muted">{title}</p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/60">
                  {company}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Trust strip ──────────────────────────────────────────────── */}
        <div className="mt-16 border-t border-cream-border pt-12">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted/50">
            Trusted by brands across
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {["Fashion", "Technology", "Wellness", "Beauty", "Lifestyle", "Finance"].map(
              (sector) => (
                <span
                  key={sector}
                  className="font-serif text-base italic text-navy/25"
                >
                  {sector}
                </span>
              )
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
