import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds a top gold accent border */
  accent?: boolean;
}

export function Card({ accent = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-cream-border p-8 transition-shadow duration-300 hover:shadow-md",
        accent && "border-t-2 border-t-gold",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Simple stat / number card used in the stats bar */
export function StatCard({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1 border-r border-cream-border/30 px-8 last:border-r-0",
        className
      )}
    >
      <span className="font-serif text-4xl font-bold text-cream">{value}</span>
      <span className="text-xs uppercase tracking-[0.15em] text-cream/60">{label}</span>
    </div>
  );
}
