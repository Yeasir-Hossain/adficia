import { cn } from "@/lib/utils";

interface SectionLabelProps {
  index?: string;
  label: string;
  className?: string;
}

/**
 * Editorial-style section label.
 * e.g.  "01 — Strategy"  or just  "Our Work"
 */
export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold",
        className
      )}
    >
      {index && (
        <>
          <span className="font-serif italic text-gold-dark">{index}</span>
          <span className="text-gold-dark/50">—</span>
        </>
      )}
      {label}
    </p>
  );
}
