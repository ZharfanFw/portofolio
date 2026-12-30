"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsDesktop } from "@/lib/use-media-query";
import { DH_EASE } from "@/components/shared/motion-reveal";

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

function DesktopPanelMotion({
  wrapperRef,
  className,
  children,
}: {
  wrapperRef: React.RefObject<HTMLElement | null>;
  className: string;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start 0.25"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1]);

  return (
    <motion.div style={{ y, scale }} className={cn(className, "origin-top")}>
      {children}
    </motion.div>
  );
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
  const isDesktop = useIsDesktop();
  const isLight = surface === "light";

  const panelClass = cn(
    "relative w-full rounded-t-[2.25rem] sm:rounded-t-[3rem] panel-elevation border-t-2",
    isLight
      ? "bg-light pattern-grid-light text-light-ink border-light-ink/90"
      : "bg-paper pattern-grid-dark text-ink border-accent/70"
  );

  const innerContent = (
    <>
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
          allowSticky ? "w-full" : "mx-auto max-w-7xl px-5 sm:px-10 py-14 sm:py-24",
          innerClassName
        )}
      >
        {children}
      </div>
    </>
  );

  return (
    <section
      ref={wrapperRef}
      id={id}
      style={{ zIndex }}
      className={cn("relative scroll-mt-16 -mt-8 pt-8 overflow-x-clip", className)}
    >
      {allowSticky ? (
        <div className={panelClass}>{innerContent}</div>
      ) : isDesktop ? (
        <DesktopPanelMotion wrapperRef={wrapperRef} className={panelClass}>
          {innerContent}
        </DesktopPanelMotion>
      ) : (
        <motion.div
          initial={{ opacity: 0.94, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: DH_EASE }}
          className={panelClass}
        >
          {innerContent}
        </motion.div>
      )}
    </section>
  );
}
