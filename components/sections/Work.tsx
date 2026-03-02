import { SectionLabel } from "@/components/ui/SectionLabel";

const FEATURED = {
  index: "01",
  category: "Fashion & Accessories",
  title: "Project Maison North",
  description:
    "A British accessories brand re-entering contemporary culture after a decade of silence. We paired them with 9 editorial micro-influencers — no paid media, no discount codes. Creators who genuinely wore the product in contexts that felt earned. Their seasonal drop sold out before the campaign window closed.",
  metrics: [
    { value: "+182%", label: "Engagement vs. Benchmark" },
    { value: "£1.9M", label: "Attributed Revenue"       },
    { value: "9",     label: "Creators. Zero Waste."    },
  ],
} as const;

const CASES = [
  {
    index: "02",
    category: "Beauty",
    title: "The Clarity Campaign",
    description:
      "A clean beauty brand with zero influencer history. We built their entire creator roster from scratch — matching on values and audience trust, not vanity metrics. Six weeks in: a community. Eight weeks in: a waitlist.",
    metric: { value: "3.1M", label: "Organic Impressions" },
  },
  {
    index: "03",
    category: "Consumer Audio",
    title: "Signal Series",
    description:
      "A challenger audio brand facing category giants. Our creator-led review strategy positioned them as the considered listener's choice before any mass media spend. Pre-orders hit 340% of forecast.",
    metric: { value: "340%", label: "Pre-Order Target Hit" },
  },
] as const;

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden bg-navy-mid py-28 lg:py-36">

      {/* ── Aurora glows ────────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full opacity-[0.18] blur-[130px]"
          style={{
            top: "-15%", right: "-10%",
            width: "700px", height: "700px",
            background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-[0.14] blur-[110px]"
          style={{
            bottom: "-10%", left: "-5%",
            width: "550px", height: "550px",
            background: "radial-gradient(circle, #0D9488 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-navy/[0.04]"
      >
        04
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-20">
          <div>
            <SectionLabel index="04" label="Our Work" className="mb-6" />
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] font-bold leading-[1.05] tracking-tight text-navy">
              Campaigns Built<br />
              to <em className="text-gold">Perform,</em> Not<br />
              Just Appear.
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-navy/50 sm:text-right lg:pb-2">
            A selection of engagements where the brief was clear,
            the creators were right, and the results spoke without explanation.
          </p>
        </div>

        {/* ── Featured case study ──────────────────────────────────────── */}
        <div className="group mb-4 border border-navy/10 p-8 transition-colors duration-300 hover:border-gold/30 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">

            {/* Left — content */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xs italic text-gold/50">
                  {FEATURED.index}
                </span>
                <div className="h-px w-8 bg-navy/20" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {FEATURED.category}
                </span>
                <span className="ml-auto rounded-sm bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold">
                  Featured
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-navy lg:text-4xl">
                {FEATURED.title}
              </h3>

              <p className="max-w-[52ch] leading-relaxed text-navy/60">
                {FEATURED.description}
              </p>

              <a
                href="#contact"
                className="group/link inline-flex w-fit items-center gap-2 text-sm font-semibold tracking-wide text-gold transition-colors hover:text-gold-light"
              >
                Discuss a similar campaign
                <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
              </a>
            </div>

            {/* Right — metrics */}
            <div className="flex flex-row gap-8 lg:flex-col lg:gap-0 lg:divide-y lg:divide-navy/10">
              {FEATURED.metrics.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1 lg:py-6 lg:first:pt-0 lg:last:pb-0">
                  <span className="font-serif text-3xl font-bold text-gold lg:text-4xl">
                    {value}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-navy/40">
                    {label}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── Two supporting cases ─────────────────────────────────────── */}
        <div className="grid gap-4 sm:grid-cols-2">
          {CASES.map(({ index, category, title, description, metric }) => (
            <div
              key={index}
              className="group flex flex-col gap-5 border border-navy/10 p-8 transition-colors duration-300 hover:border-gold/30"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-xs italic text-gold/50">{index}</span>
                <div className="h-px w-6 bg-navy/20" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {category}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-navy">{title}</h3>

              <p className="flex-1 text-sm leading-relaxed text-navy/55">{description}</p>

              <div className="flex items-end justify-between border-t border-navy/10 pt-5">
                <div>
                  <span className="block font-serif text-2xl font-bold text-gold">
                    {metric.value}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-navy/40">
                    {metric.label}
                  </span>
                </div>
                <a
                  href="#contact"
                  className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/40 transition-colors hover:text-gold"
                >
                  Get results like this →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom — view all nudge */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-navy/10" />
            <span className="font-serif text-sm italic text-navy/30">
              More work available on request
            </span>
            <div className="h-px w-16 bg-navy/10" />
          </div>
        </div>

      </div>
    </section>
  );
}
