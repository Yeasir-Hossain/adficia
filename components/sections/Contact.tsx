"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const CAMPAIGN_TYPES = [
  "Brand Awareness",
  "Product Launch",
  "Event Promotion",
  "Ongoing Partnership",
  "Content Series",
  "Other",
];

const BUDGETS = [
  "Under £5,000",
  "£5,000 – £15,000",
  "£15,000 – £50,000",
  "£50,000+",
  "Prefer not to say",
];

const inputBase =
  "w-full border border-cream/15 bg-white/[0.05] px-4 py-3 text-sm text-cream placeholder:text-cream/25 transition-colors duration-200 focus:border-gold focus:outline-none";

const labelBase =
  "block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/70 mb-2";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    campaignType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-28 lg:py-36">

      {/* Watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-black leading-none text-cream/[0.025]"
      >
        06
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">

          {/* ── LEFT — Context ───────────────────────────────────────────── */}
          <div className="flex flex-col justify-between gap-12">
            <div>
              <SectionLabel index="06" label="Get In Touch" className="mb-8" />
              <h2 className="mb-6 font-serif text-[clamp(2.4rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-cream">
                Start a<br />
                <em className="text-gold">Partnership.</em>
              </h2>
              <div className="mb-8 h-px w-14 bg-gold" />
              <p className="max-w-[38ch] leading-relaxed text-cream/60">
                Tell us about your brand and what you're trying to achieve.
                We'll come back within 24 hours — not with a proposal, but with
                a genuine point of view.
              </p>
            </div>

            {/* Office address */}
            <div className="border-t border-cream/10 pt-8">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/60">
                Our Office
              </p>
              <address className="not-italic flex flex-col gap-1 text-sm leading-relaxed text-cream/50">
                <span className="font-medium text-cream/70">Sopers House</span>
                <span>Sopers Rd, Cuffley</span>
                <span>Herts, EN6 4RY</span>
              </address>
            </div>
          </div>

          {/* ── RIGHT — Form ─────────────────────────────────────────────── */}
          <div>
            {status === "success" ? (
              /* Success state */
              <div className="flex h-full flex-col items-center justify-center gap-6 border border-gold/20 py-20 text-center">
                <div className="h-12 w-12 rounded-full border border-gold/40 flex items-center justify-center">
                  <span className="text-gold text-xl">✓</span>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-cream mb-2">
                    Message received.
                  </p>
                  <p className="text-sm text-cream/50">
                    We'll be in touch within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", company: "", email: "", campaignType: "", budget: "", message: "" }); }}
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-gold/50 hover:text-gold transition-colors"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                {/* Row: Name + Company */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelBase}>
                      Your Name <span className="text-gold">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelBase}>
                      Brand / Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Acme Ltd"
                      value={form.company}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className={labelBase}>
                    Email Address <span className="text-gold">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@acmeltd.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputBase}
                  />
                </div>

                {/* Row: Campaign type + Budget */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="campaignType" className={labelBase}>
                      Campaign Type
                    </label>
                    <select
                      id="campaignType"
                      name="campaignType"
                      value={form.campaignType}
                      onChange={handleChange}
                      className={cn(inputBase, "cursor-pointer")}
                    >
                      <option value="" disabled>Select a type</option>
                      {CAMPAIGN_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-navy text-cream">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className={labelBase}>
                      Estimated Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={cn(inputBase, "cursor-pointer")}
                    >
                      <option value="" disabled>Select a range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b} className="bg-navy text-cream">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className={labelBase}>
                    Tell us about your campaign <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="What are you looking to achieve? What does success look like?"
                    value={form.message}
                    onChange={handleChange}
                    className={cn(inputBase, "resize-none")}
                  />
                </div>

                {/* Error */}
                {status === "error" && (
                  <p className="text-sm text-red-400">{errorMsg}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={cn(
                    "mt-2 flex w-full items-center justify-center gap-3 py-4 text-sm font-semibold tracking-wide transition-colors duration-200",
                    status === "submitting"
                      ? "bg-gold/60 text-navy/60 cursor-not-allowed"
                      : "bg-gold text-navy hover:bg-gold-dark"
                  )}
                >
                  {status === "submitting" ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-navy/30 border-t-navy" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <span aria-hidden>→</span>
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] text-cream/25">
                  We respond to every enquiry within 24 hours.
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
