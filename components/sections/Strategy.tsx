import { SectionLabel } from "@/components/ui/SectionLabel";

const PILLARS = [
  {
    number: "01",
    title: "Community First",
    body: "We match brands with creators whose audiences genuinely care — not just scroll past.",
  },
  {
    number: "02",
    title: "Brief Before Budget",
    body: "Every campaign starts with a strategy session. The numbers follow the story, never the other way around.",
  },
  {
    number: "03",
    title: "Full-Cycle Management",
    body: "From creator discovery and briefing through to performance analytics — we own the whole process.",
  },
] as const;

export function Strategy() {
  return (
    <section id="strategy" className="relative overflow-hidden bg-navy py-28 lg:py-36">

      {/* Watermark section number */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-cream/[0.025]"
      >
        02
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">

          {/* ── LEFT — Headline & intro ─────────────────────────────────── */}
          <div className="flex flex-col justify-center">
            <SectionLabel index="02" label="The Strategy" className="mb-8" />

            <h2 className="mb-8 font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] font-bold leading-[1.05] tracking-tight text-cream">
              We Don't Find<br />
              Influencers. We{" "}
              <em className="text-gold">Architect</em><br />
              Influence.
            </h2>

            <div className="mb-8 h-px w-16 bg-gold" />

            <p className="mb-5 max-w-[44ch] leading-relaxed text-cream/65">
              In a world obsessed with follower counts, we look deeper. Adficia
              connects brands with creators whose communities genuinely align —
              culturally, authentically, and commercially.
            </p>
            <p className="mb-10 max-w-[44ch] leading-relaxed text-cream/65">
              We handle the strategy, the talent, and the technology — so you
              can focus entirely on the results.
            </p>

            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold tracking-wide text-gold transition-colors hover:text-gold-light"
            >
              Start a conversation
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* ── RIGHT — Quote + pillars ─────────────────────────────────── */}
          <div className="flex flex-col gap-10">

            {/* Pull quote */}
            <blockquote className="border-l-2 border-gold py-2 pl-8">
              <p className="mb-4 font-serif text-xl italic leading-relaxed text-cream lg:text-2xl">
                "We don't look at follower counts. We look at community."
              </p>
              <footer className="text-xs uppercase tracking-[0.2em] text-gold">
                — Adficia Philosophy
              </footer>
            </blockquote>

            {/* Strategy pillars */}
            <div className="flex flex-col">
              {PILLARS.map(({ number, title, body }) => (
                <div
                  key={number}
                  className="group flex gap-6 border-b border-cream/10 py-6 first:border-t first:border-t-cream/10"
                >
                  <span className="mt-0.5 shrink-0 font-serif text-xs italic text-gold/40 transition-colors group-hover:text-gold/70">
                    {number}
                  </span>
                  <div>
                    <p className="mb-1.5 text-sm font-semibold tracking-wide text-cream">
                      {title}
                    </p>
                    <p className="text-sm leading-relaxed text-cream/55">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative corner accent */}
            <div className="flex items-center gap-4 pt-2">
              <div className="h-px flex-1 bg-cream/10" />
              <span className="font-serif text-xs italic text-gold/40">
                Est. 2026
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
