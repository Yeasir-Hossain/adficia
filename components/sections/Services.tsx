import { SectionLabel } from "@/components/ui/SectionLabel";

const SERVICES = [
  {
    number: "01",
    title: "Creator Intelligence",
    headline: "Precision-matched, not database-searched.",
    body: "We build creator shortlists by hand. Our vetting goes beyond follower counts — we analyse audience demographics, engagement authenticity, content tone, and brand-fit before a single recommendation reaches your desk.",
    tags: ["Audience Vetting", "Authenticity Scoring", "Cultural Alignment"],
  },
  {
    number: "02",
    title: "Campaign Execution",
    headline: "Fully managed, start to finish.",
    body: "We handle every moving part — strategy, contracts, creative briefs, content review, compliance, scheduling, and publishing across all platforms. You set the objectives; we deliver the campaign.",
    tags: ["Multi-Platform", "Creative Direction", "Compliance Management"],
  },
  {
    number: "03",
    title: "Performance Reporting",
    headline: "Insight, not just impressions.",
    body: "Every campaign closes with a detailed performance report: reach, engagement quality, attributed conversions, earned media value, and honest commentary on what worked and what to do differently next time.",
    tags: ["Live Dashboards", "Conversion Attribution", "Post-Campaign Analysis"],
  },
] as const;

export function Services() {
  return (
    <section id="services" className="relative bg-cream py-28 lg:py-36 overflow-hidden">

      {/* ── Aurora glow ─────────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full opacity-[0.15] blur-[120px]"
          style={{
            top: "-10%", left: "-10%",
            width: "600px", height: "600px",
            background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          }}
        />
      </div>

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
              Three Disciplines.<br />
              <em className="text-gold">Zero Handoffs.</em><br />
              One Team.
            </h2>
          </div>
          <div className="flex items-end">
            <p className="max-w-[42ch] leading-relaxed text-muted lg:pb-2">
              Built for brands with serious ambitions. Each service runs
              independently or as part of a fully-managed engagement —
              whatever your team needs, and nothing it doesn't.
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
          <p className="font-sans text-lg italic text-navy/60">
            Not sure where to start? That's exactly what the first call is for.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-gold-dark"
          >
            Get a Custom Proposal
            <span aria-hidden>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
