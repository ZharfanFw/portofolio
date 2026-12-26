"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DH_EASE } from "@/components/shared/motion-reveal";

const SESSION_KEY = "zfw_dark_hour_intro_seen";

const BOOT_LINES = [
  "08 shipped systems loaded",
  "01 live production POS online",
  "self-hosted Linux & PostgreSQL stack",
];

function noopSubscribe() {
  return () => {};
}

function getShouldPlayIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== "true";
  } catch {
    return true;
  }
}

export function DarkHourIntro() {
  const shouldPlay = useSyncExternalStore(
    noopSubscribe,
    getShouldPlayIntro,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [step, setStep] = useState(0);
  const visible = shouldPlay && !dismissed;

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Ignore storage access errors in private browsing.
    }
    document.body.style.overflow = "";
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setStep(1), 340);
    const t2 = window.setTimeout(() => setStep(2), 680);
    const t3 = window.setTimeout(() => setStep(3), 1020);
    const t4 = window.setTimeout(() => dismiss(), 1680);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [visible, dismiss]);

  const isMidnight = step >= 3;
  const displayTime = isMidnight ? "24:00:00" : `23:59:5${7 + step}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dark-hour-boot"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio loading intro"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: DH_EASE } }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-paper pattern-grid-dark px-6 select-none overflow-hidden"
        >
          <div className="slash-ribbon absolute bottom-0 left-0 right-0 h-3 opacity-80" aria-hidden="true" />

          <button
            type="button"
            onClick={dismiss}
            className="absolute top-6 right-6 min-h-11 px-5 rounded-full border-2 border-rule bg-paper-2 text-ink hover:border-accent hover:text-accent font-mono text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Skip
          </button>

          <div className="flex flex-col items-center gap-6 max-w-lg w-full">
            <div
              className={`font-heading text-7xl sm:text-8xl font-bold tracking-[0.06em] tabular-nums leading-none transition-colors duration-200 ${
                isMidnight ? "text-accent" : "text-ink"
              }`}
            >
              {displayTime}
            </div>

            <div className="w-full rounded-2xl border-2 border-accent/40 bg-paper-2 p-5 font-mono text-xs sm:text-sm flex flex-col gap-2.5 shadow-poster-dark">
              <div className="text-muted">
                <span className="text-accent font-bold">$</span> run zharfanfw.portfolio
              </div>
              {BOOT_LINES.map((line, idx) => {
                const active = step >= idx;
                return (
                  <div
                    key={line}
                    className={`flex items-center gap-2.5 transition-opacity duration-200 ${
                      active ? "opacity-100 text-ink" : "opacity-25 text-muted"
                    }`}
                  >
                    <span className="text-accent font-bold">{active ? "✓" : "·"}</span>
                    <span>{line}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
