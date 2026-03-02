import { SectionLabel } from "@/components/ui/SectionLabel";

const PILLARS = [
  {
    number: "01",
    title: "Audience Intelligence",
    body: "We study the audience before the creator. Who trusts them, why they engage, and whether that trust translates to your category — before a single brief is written.",
  },
  {
    number: "02",
    title: "Strategy Before Spend",
    body: "Every engagement starts with a strategy session. We define success metrics, narrative direction, and creator criteria before any budget is committed.",
  },
  {
    number: "03",
    title: "End-to-End Ownership",
    body: "Creator discovery, briefing, content review, compliance, publishing, and analytics — we own the entire process so your team doesn't have to.",
  },
] as const;

export function Strategy() {
  return (
    <section id="strategy" className="relative overflow-hidden bg-navy-mid py-28 lg:py-36">

      {/* ── Aurora glows ────────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full opacity-[0.15] blur-[120px]"
          style={{
            top: "10%", right: "-5%",
            width: "600px", height: "600px",
            background: "radial-gradient(circle, #0D9488 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-[0.12] blur-[100px]"
          style={{
            bottom: "-10%", left: "-5%",
            width: "500px", height: "500px",
            background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Watermark section number */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-navy/[0.04]"
      >
        02
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">

          {/* ── LEFT — Headline & intro ─────────────────────────────────── */}
          <div className="flex flex-col justify-center">
            <SectionLabel index="02" label="The Strategy" className="mb-8" />

            <h2 className="mb-8 font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] font-bold leading-[1.05] tracking-tight text-navy">
              We Don't Find<br />
              Influencers. We{" "}
              <em className="text-gold">Architect</em><br />
              Influence.
            </h2>

            <div className="mb-8 h-px w-16 bg-gold" />

            <p className="mb-5 max-w-[44ch] leading-relaxed text-navy/60">
              The influencer industry has a noise problem. Brands pour budget into
              high-follower accounts and wonder why conversions don't follow.
              We solve a different problem — not reach, but resonance.
            </p>
            <p className="mb-10 max-w-[44ch] leading-relaxed text-navy/60">
              Adficia pairs brands with creators whose communities are genuinely
              primed to act — because the alignment was built into the brief,
              not bolted on afterwards.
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
              <p className="mb-4 font-sans text-xl italic leading-relaxed text-navy lg:text-2xl">
                "Reach without resonance is just noise with a budget attached."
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
                  className="group flex gap-6 border-b border-navy/10 py-6 first:border-t first:border-t-navy/10"
                >
                  <span className="mt-0.5 shrink-0 font-serif text-xs italic text-gold/40 transition-colors group-hover:text-gold/70">
                    {number}
                  </span>
                  <div>
                    <p className="mb-1.5 text-sm font-semibold tracking-wide text-navy">
                      {title}
                    </p>
                    <p className="text-sm leading-relaxed text-navy/55">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative corner accent */}
            <div className="flex items-center gap-4 pt-2">
              <div className="h-px flex-1 bg-navy/10" />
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
