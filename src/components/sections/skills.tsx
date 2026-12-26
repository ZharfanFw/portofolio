"use client";

import React from "react";
import { DossierSection } from "@/components/shared/dossier-section";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { skillGroups } from "@/data/site-config";

export function Skills() {
  return (
    <DossierSection
      id="skills"
      indexLabel="04"
      tabLabel="Tech Stack"
      surface="light"
      zIndex={40}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -top-6 right-0 font-heading text-[11rem] font-bold leading-none text-stroke-dark select-none tabular-nums"
        >
          04
        </span>

        <SectionHeader
          number="04"
          title="Technical"
          accentWord="Stack"
          subtitle="Proven Across All 8 Shipped Systems"
          surface="light"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => {
            const isPrimary = idx === 1;
            return (
              <MotionReveal
                key={group.category}
                variant="fade-up"
                delay={idx * 0.06}
                className={
                  isPrimary
                    ? "rounded-3xl border-2 border-light-ink bg-paper text-ink p-6 sm:p-8 flex flex-col gap-5 shadow-poster-cobalt"
                    : "rounded-3xl border-2 border-light-ink bg-light-2 text-light-ink p-6 sm:p-8 flex flex-col gap-5 shadow-poster-sm"
                }
              >
                <div className="flex items-start justify-between gap-4 border-b-2 pb-4 border-current/15">
                  <div>
                    <h3
                      className={
                        isPrimary
                          ? "font-heading text-3xl font-bold uppercase tracking-wide text-accent"
                          : "font-heading text-3xl font-bold uppercase tracking-wide text-light-ink"
                      }
                    >
                      {group.category}
                    </h3>
                    <p
                      className={
                        isPrimary
                          ? "text-sm text-ink-2 mt-1"
                          : "text-sm text-light-muted mt-1"
                      }
                    >
                      {group.summary}
                    </p>
                  </div>
                  <span
                    className={
                      isPrimary
                        ? "font-heading text-4xl font-bold text-stroke-light leading-none tabular-nums"
                        : "font-heading text-4xl font-bold text-stroke-dark leading-none tabular-nums"
                    }
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={
                        isPrimary
                          ? "rounded-full border border-accent/50 bg-accent/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-ink"
                          : "rounded-full border-2 border-light-ink bg-light px-3.5 py-1.5 font-mono text-xs font-semibold text-light-ink hover:bg-accent-strong hover:border-accent-strong hover:text-white transition-colors"
                      }
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </DossierSection>
  );
}
