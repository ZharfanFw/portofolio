import React from "react";
import { cn } from "@/lib/utils";

interface ChapterMarqueeProps {
  label: string;
  tone?: "accent" | "dark" | "light";
  fast?: boolean;
  className?: string;
}

export function ChapterMarquee({
  label,
  tone = "accent",
  fast = false,
  className,
}: ChapterMarqueeProps) {
  const items = Array.from({ length: 8 });

  const toneClass =
    tone === "accent"
      ? "bg-accent text-accent-ink border-y-2 border-paper"
      : tone === "light"
      ? "bg-light text-light-ink border-y border-light-rule"
      : "bg-paper text-ink border-y border-rule";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "marquee-wrap relative w-full overflow-hidden py-3 select-none [contain:layout_paint]",
        toneClass,
        className
      )}
    >
      <div
        className={cn(
          fast ? "animate-marquee-fast" : "animate-marquee",
          "flex w-max items-center gap-8 whitespace-nowrap font-heading text-sm sm:text-base font-bold uppercase tracking-[0.22em] will-change-transform"
        )}
      >
        {items.map((_, idx) => (
          <span key={`a-${idx}`} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className={tone === "accent" ? "text-accent-ink/70" : "text-accent"}>
              {"//"}
            </span>
          </span>
        ))}
        {items.map((_, idx) => (
          <span key={`b-${idx}`} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className={tone === "accent" ? "text-accent-ink/70" : "text-accent"}>
              {"//"}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
