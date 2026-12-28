"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, RotateCw } from "lucide-react";
import type { SystemEntry } from "@/data/projects";
import { SystemPreview } from "@/components/shared/system-preview";
import { BoldText } from "@/components/shared/bold-text";
import { cn } from "@/lib/utils";

interface TarotCardProps {
  system: SystemEntry;
  allowFlip?: boolean;
  index?: number;
  className?: string;
}

export function TarotCard({
  system,
  allowFlip = true,
  index,
  className,
}: TarotCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => {
    if (!allowFlip) return;
    setFlipped((prev) => !prev);
  };

  const orderTag = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn("h-full [perspective:1400px] group", className)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 250, damping: 24, mass: 0.85 }}
        className="relative h-full min-h-[540px] w-full [transform-style:preserve-3d] will-change-transform"
      >
        {/* Front Face: Bold editorial Arcana poster card */}
        <article
          aria-hidden={flipped}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg) translateZ(1px)",
          }}
          className={cn(
            "absolute inset-0 flex flex-col gap-3.5 rounded-[1.5rem] border-2 border-rule bg-paper-2 p-5 transition-colors group-hover:border-accent shadow-poster-dark",
            flipped && "pointer-events-none"
          )}
        >
          <button
            type="button"
            onClick={toggleFlip}
            tabIndex={flipped ? -1 : 0}
            aria-expanded={flipped}
            aria-label={`Flip ${system.name} to view engineering highlights`}
            className="flex flex-col gap-3.5 text-left flex-1 rounded-xl focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-4 cursor-pointer"
          >
            {/* Header row */}
            <div className="w-full flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span className="inline-flex items-center gap-2 font-bold">
                <span className="rounded bg-accent px-2 py-0.5 text-accent-ink tabular-nums">
                  {system.numeral}
                </span>
                <span className="text-accent">{system.arcanaName}</span>
              </span>
              <span className="text-muted tabular-nums">
                {orderTag ? `${orderTag} · ` : ""}
                {system.category}
              </span>
            </div>

            {/* Expressive schematic / screenshot slot */}
            <SystemPreview
              title={system.name}
              slug={system.slug}
              numeral={system.numeral}
              previewKind={system.previewKind}
              tech={system.tech}
              image={system.image}
              className="border-rule/90"
            />

            {/* Title & summary */}
            <div className="w-full flex flex-col gap-2 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-heading text-2xl sm:text-[1.75rem] font-bold uppercase tracking-wide text-ink leading-none">
                  {system.name}
                </h3>
                <span className="font-mono text-[10px] text-muted shrink-0 tabular-nums">
                  {system.period.split(/[–—]/)[0]?.trim()}
                </span>
              </div>

              <p className="font-body text-xs sm:text-sm text-ink-2 leading-relaxed line-clamp-2">
                {system.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                {system.tech.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-rule bg-paper-3 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-2"
                  >
                    {item}
                  </span>
                ))}
                {system.tech.length > 4 && (
                  <span className="rounded-md border border-rule/60 bg-paper px-2 py-0.5 font-mono text-[10px] text-muted tabular-nums">
                    +{system.tech.length - 4}
                  </span>
                )}
              </div>
            </div>
          </button>

          {/* Bottom sibling actions */}
          <div className="flex items-center justify-between gap-2 border-t border-rule/80 pt-3">
            <button
              type="button"
              onClick={toggleFlip}
              tabIndex={flipped ? -1 : 0}
              aria-expanded={flipped}
              className="min-h-9 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Flip details</span>
            </button>

            <Link
              href={`/projects/${system.slug}`}
              tabIndex={flipped ? -1 : 0}
              className="min-h-9 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 active:scale-95 transition-all"
            >
              <span>Explore</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Back Face: Deep engineering details */}
        <article
          aria-hidden={!flipped}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(1px)",
          }}
          className={cn(
            "absolute inset-0 flex flex-col gap-3.5 rounded-[1.5rem] border-2 border-accent bg-light text-light-ink p-5 shadow-poster-cyan",
            !flipped && "pointer-events-none"
          )}
        >
          <div className="flex items-center justify-between border-b-2 border-light-ink/15 pb-3">
            <div className="min-w-0 pr-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent-strong">
                Arcana {system.numeral} · {system.arcanaName}
              </span>
              <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-light-ink mt-0.5 truncate">
                {system.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={toggleFlip}
              tabIndex={flipped ? 0 : -1}
              aria-label={`Flip ${system.name} back to summary`}
              className="min-h-10 min-w-10 shrink-0 inline-flex items-center justify-center rounded-full border-2 border-light-ink bg-light-2 text-light-ink hover:bg-paper hover:text-accent active:scale-95 transition-all cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-0.5 font-mono text-[11px] text-light-muted">
            <span className="text-light-ink font-bold">{system.role}</span>
            <span className="tabular-nums">
              {system.period} · {system.status}
            </span>
          </div>

          <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-light-ink-2 leading-snug flex-1">
            {system.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-2 w-2 rounded-xs bg-accent-strong shrink-0 -skew-x-12"
                  aria-hidden="true"
                />
                <span>
                  <BoldText
                    text={highlight}
                    strongClassName="font-bold text-light-ink"
                    codeClassName="font-mono text-[11px] px-1 py-0.5 rounded bg-light-3 text-accent-strong"
                  />
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {system.tech.slice(0, 5).map((item) => (
              <span
                key={item}
                className="rounded-md border border-light-ink/25 bg-light-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-light-ink"
              >
                {item}
              </span>
            ))}
            {system.tech.length > 5 && (
              <span className="rounded-md border border-light-rule bg-light-3 px-2 py-0.5 font-mono text-[10px] text-light-muted tabular-nums">
                +{system.tech.length - 5}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t-2 border-light-ink/15">
            <Link
              href={`/projects/${system.slug}`}
              tabIndex={flipped ? 0 : -1}
              className="flex-1 min-h-10 inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-light-ink bg-paper px-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:bg-accent-strong hover:border-accent-strong hover:text-white active:scale-95 transition-all"
            >
              <span>Full Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {system.repoUrl && (
              <a
                href={system.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                className="min-h-10 inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-light-ink bg-light-2 px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-light-ink hover:bg-accent hover:text-accent-ink active:scale-95 transition-all"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
}
