"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { DossierSection } from "@/components/shared/dossier-section";
import { MotionReveal, ScrollScrubText } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { CvAction } from "@/components/shared/cv-action";
import { BoldText } from "@/components/shared/bold-text";
import {
  educationData,
  engineeringParameters,
  experienceData,
  siteConfig,
} from "@/data/site-config";

export function About() {
  return (
    <DossierSection
      id="about"
      indexLabel="01"
      tabLabel="Profile"
      surface="dark"
      zIndex={10}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -top-6 right-0 font-heading text-[11rem] font-bold leading-none text-stroke-light select-none tabular-nums"
        >
          01
        </span>

        <SectionHeader
          number="01"
          title="Meet the"
          accentWord="Engineer"
          subtitle="Backend · Data Integrity · Self-Hosted Ops"
          surface="dark"
        />

        {/* Large scroll-scrubbed editorial lead */}
        <div className="max-w-4xl mb-14">
          <ScrollScrubText
            text="I build backend systems, relational schemas, and self-hosted Linux infrastructure that stay predictable under real daily usage — paired with clean interfaces in Next.js."
            className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-wide leading-[1.18] text-ink"
          />
        </div>

        {/* 2-Column Editorial Resume Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 border-t border-dashed border-rule">
          {/* Left: Experience + Education */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Production Role */}
            <MotionReveal variant="fade-up" className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Production Experience</span>
              </div>

              {experienceData.map((item) => (
                <div
                  key={item.company}
                  className="rounded-2xl border-2 border-rule bg-paper-2 p-6 sm:p-7 flex flex-col gap-4 shadow-poster-cyan"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-3 border-b border-rule/80">
                    <div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-wide text-ink leading-none">
                        {item.role}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-wider text-accent mt-1.5 font-semibold">
                        {item.company} · {item.context}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-ink tabular-nums shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="font-body text-sm sm:text-base text-ink-2 leading-relaxed">
                    <BoldText
                      text={item.description}
                      strongClassName="font-bold text-ink"
                    />
                  </p>

                  <ul className="flex flex-col gap-2.5 text-sm text-ink-2 leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        <span>
                          <BoldText
                            text={bullet}
                            strongClassName="font-bold text-ink"
                            codeClassName="font-mono text-[12px] px-1.5 py-0.5 rounded bg-paper-3 text-accent border border-rule/70"
                          />
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-rule/70">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-rule bg-paper-3 px-2.5 py-1 font-mono text-[10px] text-ink-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/projects/wargi-kopi"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent hover:underline"
                    >
                      <span>POS Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </MotionReveal>

            {/* Education */}
            <MotionReveal variant="fade-up" delay={0.08} className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Education</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {educationData.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-rule bg-paper-2 p-5 flex flex-col gap-2.5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted tabular-nums">
                      {edu.period}
                    </span>
                    <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-ink leading-tight">
                      {edu.degree}
                    </h3>
                    {edu.track && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-2">
                        {edu.track}
                      </span>
                    )}
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {edu.institution}
                    </span>
                    <p className="font-body text-xs sm:text-sm text-ink-2 leading-relaxed">
                      <BoldText
                        text={edu.description}
                        strongClassName="font-semibold text-ink"
                      />
                    </p>
                    {edu.gpa && (
                      <span className="mt-auto pt-1 w-fit font-mono text-[11px] font-bold text-accent-ink bg-accent px-2.5 py-0.5 rounded tabular-nums">
                        {edu.gpa}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>

          {/* Right: Focus Parameters + Snapshot Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:border-l lg:border-dashed lg:border-rule lg:pl-10">
            <MotionReveal
              variant="fade-left"
              className="rounded-2xl border-2 border-rule bg-paper-2 p-6 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Focus Parameters
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted tabular-nums">
                  HUD · 04
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {engineeringParameters.map((param) => (
                  <div key={param.name} className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-lg font-bold uppercase tracking-wide text-ink">
                        {param.name}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        {param.tier}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-muted">{param.focus}</span>
                    <div
                      className="grid grid-cols-6 gap-1.5 pt-1"
                      aria-label={`${param.name}: ${param.level} of ${param.maxLevel}`}
                    >
                      {Array.from({ length: param.maxLevel }).map((_, idx) => (
                        <div
                          key={idx}
                          className={
                            idx < param.level
                              ? "h-2.5 rounded-xs bg-accent -skew-x-12"
                              : "h-2.5 rounded-xs bg-paper-3 border border-rule/70 -skew-x-12"
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal
              variant="fade-left"
              delay={0.08}
              className="rounded-2xl border-2 border-accent bg-accent text-accent-ink p-6 flex flex-col gap-4 shadow-poster-dark"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 font-heading text-3xl font-bold uppercase tracking-tight leading-none">
                  <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.availabilityStatus}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold mt-1 opacity-85">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href="#contact"
                  className="min-h-10 inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:bg-paper-2 transition-colors"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CvAction className="min-h-10 px-4 py-2 border-2 border-paper text-paper hover:bg-paper hover:text-accent" />
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </DossierSection>
  );
}
