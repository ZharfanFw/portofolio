"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import {
  SYSTEM_CATEGORIES,
  filterSystemsByCategory,
  type SystemCategory,
} from "@/data/projects";
import { TarotCard } from "@/components/shared/tarot-card";
import { DH_EASE } from "@/components/shared/motion-reveal";

export function ProjectsArchive() {
  const [activeCategory, setActiveCategory] = useState<"All" | SystemCategory>("All");

  const filtered = useMemo(
    () => filterSystemsByCategory(activeCategory),
    [activeCategory]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const category of SYSTEM_CATEGORIES) {
      map[category] = filterSystemsByCategory(category).length;
    }
    return map;
  }, []);

  return (
    <div className="flex flex-col gap-8">
      {/* Category filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rule/70 pb-5">
        <div
          role="tablist"
          aria-label="Filter systems by category"
          className="flex flex-wrap gap-2"
        >
          {SYSTEM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-10 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors border ${
                  isActive
                    ? "text-accent-ink font-semibold border-accent"
                    : "text-ink-2 border-rule bg-paper-2 hover:border-accent/60 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archive-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent -z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      isActive ? "text-accent-ink/80" : "text-muted"
                    }`}
                  >
                    {counts[category]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs uppercase tracking-wider text-muted tabular-nums shrink-0">
          {filtered.length} {filtered.length === 1 ? "system" : "systems"} shown
        </span>
      </div>

      {/* Results grid or empty state */}
      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: DH_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((system) => (
              <div key={system.slug} className="h-full">
                <TarotCard system={system} />
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-rule bg-paper-2 p-10 text-center flex flex-col items-center gap-4"
          >
            <p className="font-heading text-2xl uppercase text-ink">No systems match this filter</p>
            <p className="font-body text-sm text-ink-2 max-w-md">
              Reset the category filter to browse all shipped architectures and repositories.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="min-h-11 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
