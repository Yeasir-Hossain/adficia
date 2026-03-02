"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Strategy", href: "#strategy" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-18 border-b transition-all duration-300",
        scrolled
          ? "bg-cream-dark/80 backdrop-blur-md shadow-sm border-cream-border"
          : "bg-transparent border-transparent"
      )}
    >
      {/* Navbar bar */}
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <Logo variant="dark" />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium text-charcoal/70 tracking-wide transition-colors hover:text-gold"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <Button variant="primary" size="sm">
            <a href="#contact">Get Started</a>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span
            className={cn(
              "block h-0.5 w-6 bg-charcoal transition-transform duration-300",
              menuOpen && "translate-y-2 rotate-45"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-charcoal transition-opacity duration-300",
              menuOpen && "opacity-0"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-charcoal transition-transform duration-300",
              menuOpen && "-translate-y-2 -rotate-45"
            )}
          />
        </button>
      </div>

      {/* ── Mobile fullscreen menu ─────────────────────────────────────────── */}
      {/* Absolutely positioned below the navbar bar, fills the rest of the screen */}
      <div
        aria-hidden={!menuOpen}
        className={cn(
          "absolute left-0 right-0 top-full h-[calc(100svh-4.5rem)] bg-cream md:hidden",
          "flex flex-col overflow-y-auto",
          "transition-all duration-300 ease-out",
          menuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        )}
      >
        {/* Gold top line */}
        <div className="h-px bg-gold/30 shrink-0" />

        <nav
          className="flex flex-col flex-1 px-8 pt-10 pb-10 gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ label, href }, i) => (
            <Link
              key={label}
              href={href}
              className={cn(
                "group flex items-center justify-between py-5 border-b border-cream-border",
                "text-2xl font-serif font-medium text-charcoal transition-colors hover:text-gold",
              )}
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              <span className="text-gold/40 text-sm font-sans font-normal tracking-widest uppercase group-hover:text-gold transition-colors">
                0{i + 1}
              </span>
            </Link>
          ))}

          {/* CTA at the bottom */}
          <div className="mt-auto pt-10">
            <a
              href="#contact"
              className="block w-full bg-gold text-navy text-center font-semibold text-sm tracking-wide py-4 transition-colors hover:bg-gold-dark"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </a>
            <p className="mt-6 text-center font-sans italic text-muted/60 text-sm">
              Influence, refined.
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
