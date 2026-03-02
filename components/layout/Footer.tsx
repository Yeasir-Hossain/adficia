import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Strategy", href: "#strategy" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "X / Twitter", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-cream">
      <div className="gold-divider" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main grid — 4 cols on large, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Premium influencer partnerships for brands that refuse to blend in.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office address */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Our Office
            </p>
            <address className="not-italic flex flex-col gap-1 text-sm text-cream/60 leading-relaxed">
              <span className="text-cream/80 font-medium">Sopers House</span>
              <span>Sopers Rd</span>
              <span>Cuffley</span>
              <span>Herts</span>
              <span>EN6 4RY</span>
            </address>
          </div>

          {/* Connect / Social */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Connect
            </p>
            <ul className="flex flex-col gap-3">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 text-xs text-cream/40 sm:flex-row">
          <p>© {year} Adficia. All rights reserved.</p>
          <p className="font-serif italic text-gold/60">Influence, refined.</p>
        </div>
      </div>
    </footer>
  );
}
