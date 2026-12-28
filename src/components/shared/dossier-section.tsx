"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface DossierSectionProps {
  children: React.ReactNode;
  id?: string;
  indexLabel?: string;
  tabLabel?: string;
  surface?: "dark" | "light";
  zIndex?: number;
  allowSticky?: boolean;
  className?: string;
  innerClassName?: string;
}

export function DossierSection({
  children,
  id,
  indexLabel,
  tabLabel,
  surface = "dark",
  zIndex = 10,
  allowSticky = false,
  className,
  innerClassName,
}: DossierSectionProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start 0.25"],
  });

  // Tactile physical panel lift on scroll without clipping sticky descendants.
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.975, 1]);
  const isLight = surface === "light";

  return (
    <section
      ref={wrapperRef}
      id={id}
      style={{ zIndex }}
      className={cn(
        "relative scroll-mt-16 -mt-8 pt-8",
        allowSticky ? "overflow-x-clip" : "overflow-x-clip",
        className
      )}
    >
      <motion.div
        style={allowSticky ? undefined : { y, scale }}
        className={cn(
          "relative w-full rounded-t-[2.25rem] sm:rounded-t-[3rem] panel-elevation border-t-2 origin-top will-change-transform",
          isLight
            ? "bg-light pattern-grid-light text-light-ink border-light-ink/90"
            : "bg-paper pattern-grid-dark text-ink border-accent/70"
        )}
      >
        {(indexLabel || tabLabel) && (
          <div className="mx-auto max-w-7xl px-5 sm:px-10 relative">
            <div
              className={cn(
                "absolute -top-[38px] left-5 sm:left-12 inline-flex items-center gap-2.5 px-5 py-2 rounded-t-2xl border-2 border-b-0 font-mono text-[11px] font-bold uppercase tracking-[0.18em]",
                isLight
                  ? "bg-light text-light-ink border-light-ink/90"
                  : "bg-accent text-accent-ink border-accent"
              )}
            >
              {indexLabel && (
                <span className={cn("tabular-nums", isLight ? "text-accent-strong" : "text-accent-ink")}>
                  {indexLabel}
                </span>
              )}
              {tabLabel && <span>{tabLabel}</span>}
            </div>
          </div>
        )}

        <div
          className={cn(
            allowSticky ? "w-full" : "mx-auto max-w-7xl px-5 sm:px-10 py-16 sm:py-24",
            innerClassName
          )}
        >
          {children}
        </div>
      </motion.div>
    </section>
  );
}
