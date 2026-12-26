"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DH_EASE } from "@/components/shared/motion-reveal";

interface SectionHeaderProps {
  number: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  surface?: "dark" | "light";
  className?: string;
}

export function SectionHeader({
  number,
  title,
  accentWord,
  subtitle,
  surface = "dark",
  className,
}: SectionHeaderProps) {
  const isLight = surface === "light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: DH_EASE }}
      className={cn("relative flex flex-col gap-3 mb-10 sm:mb-14", className)}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className={cn(
            "inline-flex items-center px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] -skew-x-12 tabular-nums shrink-0",
            isLight
              ? "bg-light-ink text-light shadow-poster-sm"
              : "bg-accent text-accent-ink"
          )}
        >
          <span className="skew-x-12">{number}</span>
        </span>
        <div
          className={cn(
            "h-[2px] w-10 sm:w-20 shrink-0",
            isLight ? "bg-accent-strong" : "bg-accent"
          )}
        />
        {subtitle && (
          <span
            className={cn(
              "font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] font-semibold leading-snug",
              isLight ? "text-light-muted" : "text-muted"
            )}
          >
            {subtitle}
          </span>
        )}
      </div>

      <h2
        className={cn(
          "font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.88] tracking-[-0.01em]",
          isLight ? "text-light-ink" : "text-ink"
        )}
      >
        <span>{title}</span>
        {accentWord && (
          <>
            {" "}
            <span
              className={cn(
                "inline-block px-3 sm:px-4 py-0.5 -skew-x-6 mt-1",
                isLight
                  ? "bg-accent-strong text-white shadow-poster-sm"
                  : "bg-accent text-accent-ink"
              )}
            >
              <span className="inline-block skew-x-6">{accentWord}</span>
            </span>
          </>
        )}
      </h2>
    </motion.div>
  );
}
