import { cn } from "@/lib/utils";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Adficia wordmark logo.
 * "Adfi" in serif navy + "cia" in serif gold italic.
 * No image dependency — pure typography.
 */
export function Logo({ variant = "dark", className }: LogoProps) {
  const baseText = variant === "dark" ? "text-navy" : "text-cream";
  const accentText = variant === "dark" ? "text-gold" : "text-gold-light";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-baseline gap-0 font-serif text-2xl font-bold tracking-tight select-none", className)}
      aria-label="Adficia — Home"
    >
      <span className={baseText}>Adfi</span>
      <span className={cn(accentText, "italic")}>cia</span>
      {/* Small gold dot accent */}
      <span className="ml-0.5 mb-1 inline-block h-1.5 w-1.5 rounded-full bg-gold self-end" aria-hidden />
    </Link>
  );
}
