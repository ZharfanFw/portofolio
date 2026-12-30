"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";

export function StickyReadingBar({ title }: { title: string }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;
    let lastPercent = 0;

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const value =
        scrollable <= 0
          ? 100
          : Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100)));
      if (value !== lastPercent) {
        lastPercent = value;
        setPercent(value);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-full border border-rule/90 bg-paper-2/95 lg:bg-paper-2/90 lg:backdrop-blur-md px-3 py-2 dh-shadow flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackToTop}
          className="min-h-9 inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-3 px-3 font-mono text-[11px] uppercase tracking-wider text-ink-2 hover:border-accent hover:text-accent transition-colors shrink-0"
        >
          <ArrowUp className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </button>

        <div className="flex-1 min-w-0 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink truncate">
            {title}
          </span>
          <div
            aria-hidden="true"
            className="hidden sm:block h-1.5 flex-1 max-w-32 rounded-full bg-paper-3 overflow-hidden"
          >
            <div
              className="h-full bg-accent transition-[width] duration-150 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="font-mono text-[11px] font-bold text-accent tabular-nums shrink-0">
            {percent}%
          </span>
        </div>

        <Link
          href="/projects"
          className="min-h-9 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all shrink-0"
        >
          <span className="hidden sm:inline">All Systems</span>
          <span className="sm:hidden">All</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
