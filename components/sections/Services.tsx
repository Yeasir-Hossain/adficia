import { SectionLabel } from "@/components/ui/SectionLabel";

const SERVICES = [
  {
    number: "01",
    title: "Talent Pairing",
    headline: "The right creator, not just any creator.",
    body: "We curate from a vetted network of creators across every niche. Our matching process goes beyond demographics — we look at tone, values, and audience trust to find partners that feel native to your brand.",
    tags: ["Creator Discovery", "Audience Analysis", "Cultural Fit"],
  },
  {
    number: "02",
    title: "Campaign Orchestration",
    headline: "From brief to live in days, not weeks.",
    body: "We manage the entire campaign lifecycle — briefs, contracts, content review, scheduling, and publishing. Multi-platform by default. Your team stays focused on the big picture while we handle every detail.",
    tags: ["Multi-Platform", "Content Direction", "Timeline Management"],
  },
  {
    number: "03",
    title: "ROI Intelligence",
    headline: "Real data. Honest numbers.",
    body: "Every campaign is tracked against metrics that matter — reach, engagement quality, conversions, and spend efficiency. We deliver post-campaign reports that tell you exactly what moved the needle and why.",
    tags: ["Live Analytics", "Conversion Tracking", "Performance Reports"],
  },
] as const;

export function Services() {
  return (
    <section id="services" className="relative bg-cream py-28 lg:py-36">

      {/* Watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-6 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-navy/[0.025]"
      >
        03
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 grid gap-6 lg:grid-cols-2 lg:mb-20">
          <div>
            <SectionLabel index="03" label="What We Bring" className="mb-6" />
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] font-bold leading-[1.05] tracking-tight text-navy">
              Three Capabilities.<br />
              <em className="text-gold">One Seamless</em><br />
              Partnership.
            </h2>
          </div>
          <div className="flex items-end">
            <p className="max-w-[42ch] leading-relaxed text-muted lg:pb-2">
              Purpose-built for brands that are serious about culture. Every
              service is designed to work independently or as part of a
              fully-managed engagement.
            </p>
          </div>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mb-16" />

        {/* Service cards */}
        <div className="grid gap-0 lg:grid-cols-3 lg:divide-x lg:divide-cream-border">
          {SERVICES.map(({ number, title, headline, body, tags }) => (
            <div
              key={number}
              className="group flex flex-col gap-6 border-b border-cream-border py-10 last:border-b-0 lg:border-b-0 lg:px-10 lg:first:pl-0 lg:last:pr-0"
            >
              {/* Number + title */}
              <div className="flex items-center gap-3">
                <span className="font-serif text-xs italic text-gold/60">{number}</span>
                <div className="h-px flex-1 bg-cream-border" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {title}
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-serif text-xl font-bold leading-snug text-navy lg:text-2xl">
                {headline}
              </h3>

              {/* Body */}
              <p className="flex-1 text-sm leading-relaxed text-muted">{body}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-cream-border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover accent — gold bottom line */}
              <div className="h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-cream-border pt-12 sm:flex-row">
          <p className="font-serif text-lg italic text-navy/60">
            Not sure which service fits? Let's talk.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-navy px-8 py-4 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-navy-mid"
          >
            Get a Custom Proposal
            <span aria-hidden>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
