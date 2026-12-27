"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Database, Layers, Printer, Server } from "lucide-react";
import { DossierSection } from "@/components/shared/dossier-section";
import { DH_EASE, MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { SystemPreview } from "@/components/shared/system-preview";
import { BoldText } from "@/components/shared/bold-text";
import { flagshipPillars } from "@/data/site-config";
import { getFeaturedSystem } from "@/data/projects";

type TabId = "flow" | "schema" | "stack";

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "flow", label: "Pipeline Flow" },
  { id: "schema", label: "Snapshot Pattern" },
  { id: "stack", label: "Tech Matrix" },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "3 Next.js Apps",
    subtitle: "Turborepo Clients",
    detail: "pos, pos-event, and dashboard sharing types and UI inside one Turborepo monorepo.",
    icon: Layers,
  },
  {
    step: "02",
    title: "69-Endpoint API",
    subtitle: "Hono + RBAC",
    detail: "7 domain modules migrated from Elysia with Zod validation, bcryptjs, and JWT httpOnly cookie RBAC.",
    icon: Server,
  },
  {
    step: "03",
    title: "21-Table PG 16",
    subtitle: "Drizzle + Snapshots",
    detail: "Integer IDR pricing and immutable order-item/modifier snapshots with automated 60-day backups.",
    icon: Database,
  },
  {
    step: "04",
    title: "5-Container Stack",
    subtitle: "GHCR · Caddy · VPN",
    detail: "GitHub Actions Buildx pushes a 4-service Docker matrix run behind Caddy, Tailscale, and Pi-hole.",
    icon: Printer,
  },
];

export function CaseStudy() {
  const [activeTab, setActiveTab] = useState<TabId>("flow");
  const flagship = getFeaturedSystem();

  return (
    <DossierSection
      id="case-study"
      indexLabel="02"
      tabLabel="Flagship POS"
      surface="light"
      zIndex={20}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -top-6 right-0 font-heading text-[11rem] font-bold leading-none text-stroke-dark select-none tabular-nums"
        >
          00
        </span>

        <SectionHeader
          number="02"
          title="Wargi Kopi"
          accentWord="POS"
          subtitle="Flagship Production Case Study · Freelance"
          surface="light"
        />

        {/* Hero split with floating tilted schematic mockup */}
        <MotionReveal
          variant="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-14"
        >
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-light-ink bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                Arcana {flagship.numeral} · {flagship.arcanaName}
              </span>
              <span className="rounded-full border-2 border-light-ink bg-light-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-light-ink">
                {flagship.status}
              </span>
            </div>

            <p className="font-body text-base sm:text-lg text-light-ink-2 leading-relaxed font-medium">
              {flagship.summary}
            </p>

            <div className="grid grid-cols-3 gap-2.5 font-mono">
              <div className="rounded-xl border-2 border-light-ink bg-light-2 px-3 py-2.5 shadow-poster-sm">
                <div className="text-[9px] uppercase tracking-wider text-light-muted">Endpoints</div>
                <div className="text-xs font-bold text-light-ink mt-0.5 tabular-nums">69 / 7 Mod</div>
              </div>
              <div className="rounded-xl border-2 border-light-ink bg-light-2 px-3 py-2.5 shadow-poster-sm">
                <div className="text-[9px] uppercase tracking-wider text-light-muted">Database</div>
                <div className="text-xs font-bold text-accent-strong mt-0.5 tabular-nums">21 Tables</div>
              </div>
              <div className="rounded-xl border-2 border-light-ink bg-light-2 px-3 py-2.5 shadow-poster-sm">
                <div className="text-[9px] uppercase tracking-wider text-light-muted">Deploy</div>
                <div className="text-xs font-bold text-light-ink mt-0.5 tabular-nums">5 Docker</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/projects/${flagship.slug}`}
                className="min-h-11 inline-flex items-center gap-2 rounded-full border-2 border-light-ink bg-accent-strong px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-poster-sm hover:-translate-y-0.5 transition-transform"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Tilted floating schematic browser + receipt preview */}
          <div className="lg:col-span-7 group">
            <div className="relative rounded-3xl border-2 border-light-ink bg-paper p-2 shadow-poster-cobalt lg:rotate-1 lg:group-hover:rotate-0 transition-transform duration-500">
              <SystemPreview
                title={flagship.name}
                slug={flagship.slug}
                numeral={flagship.numeral}
                previewKind={flagship.previewKind}
                tech={flagship.tech}
                image={flagship.image}
                className="border-0 rounded-2xl"
              />
            </div>
          </div>
        </MotionReveal>

        {/* Interactive architecture tabs */}
        <MotionReveal variant="fade-up" delay={0.08} className="flex flex-col gap-5 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b-2 border-light-ink/15 pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent-strong">
              System Pipeline &amp; Design Decisions
            </span>

            <div
              role="tablist"
              aria-label="Wargi Kopi architecture views"
              className="inline-flex flex-wrap gap-1 rounded-full border-2 border-light-ink bg-light-2 p-1 shadow-poster-sm"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-10 sm:min-h-9 px-4 py-1.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-light-ink-2 hover:text-light-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="case-study-tab-pill-v2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-paper -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "flow" && (
              <motion.div
                key="flow"
                role="tabpanel"
                id="panel-flow"
                aria-labelledby="tab-flow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: DH_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {PIPELINE_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl border-2 border-light-ink bg-light-2 p-5 flex flex-col gap-3 shadow-poster-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-accent-strong px-2 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                          {item.step}
                        </span>
                        <Icon className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-light-muted">
                          {item.subtitle}
                        </div>
                        <h4 className="font-heading text-xl font-bold uppercase text-light-ink mt-0.5">
                          {item.title}
                        </h4>
                      </div>
                      <p className="font-body text-xs sm:text-sm text-light-ink-2 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {activeTab === "schema" && (
              <motion.div
                key="schema"
                role="tabpanel"
                id="panel-schema"
                aria-labelledby="tab-schema"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: DH_EASE }}
                className="rounded-2xl border-2 border-light-ink bg-paper text-ink-2 p-5 sm:p-6 overflow-x-auto shadow-poster-cobalt"
              >
                <div className="font-mono text-xs font-bold text-accent mb-3">
                  {flagship.codeSnippet?.label}
                </div>
                <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                  {flagship.codeSnippet?.code}
                </pre>
              </motion.div>
            )}

            {activeTab === "stack" && (
              <motion.div
                key="stack"
                role="tabpanel"
                id="panel-stack"
                aria-labelledby="tab-stack"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: DH_EASE }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="rounded-2xl border-2 border-light-ink bg-paper text-ink p-5 shadow-poster-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                    Backend Runtime
                  </span>
                  <h4 className="font-heading text-2xl font-bold uppercase mt-1">Hono on Node.js</h4>
                  <p className="text-sm text-ink-2 mt-2 leading-relaxed">
                    Migrated from Elysia/Bun for predictable CPU compatibility on self-hosted home
                    server hardware while retaining clean TypeScript routing.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-light-ink bg-light-2 text-light-ink p-5 shadow-poster-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent-strong font-bold">
                    Database &amp; ORM
                  </span>
                  <h4 className="font-heading text-2xl font-bold uppercase mt-1">PostgreSQL 16</h4>
                  <p className="text-sm text-light-ink-2 mt-2 leading-relaxed">
                    Type-safe Drizzle ORM modeling with snapshot line-items, explicit foreign keys,
                    and atomic checkout commits.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-light-ink bg-accent-strong text-white p-5 shadow-poster-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider font-bold opacity-85">
                    Client &amp; Hardware
                  </span>
                  <h4 className="font-heading text-2xl font-bold uppercase mt-1">PWA + Print API</h4>
                  <p className="text-sm mt-2 leading-relaxed opacity-95">
                    Standalone tablet installation with offline-friendly state and direct browser
                    thermal slip formatting without proprietary drivers.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </MotionReveal>

        {/* Challenge -> Solution -> Impact pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {flagshipPillars.map((pillar, idx) => (
            <MotionReveal
              key={pillar.title}
              variant="fade-up"
              delay={idx * 0.06}
              className="rounded-2xl border-2 border-light-ink bg-light-2 p-6 flex flex-col justify-between gap-4 shadow-poster-sm"
            >
              <div className="flex flex-col gap-3">
                <span className="w-fit rounded bg-paper px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                  {pillar.badge}
                </span>
                <h4 className="font-heading text-2xl font-bold uppercase tracking-wide text-light-ink leading-tight">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-light-muted leading-relaxed">
                  <strong className="text-light-ink font-bold">Challenge:</strong>{" "}
                  <BoldText
                    text={pillar.problem}
                    strongClassName="font-semibold text-light-ink"
                    codeClassName="font-mono text-[11px] px-1 py-0.5 rounded bg-light-3 text-light-ink"
                  />
                </p>
                <p className="text-xs sm:text-sm text-light-ink-2 leading-relaxed">
                  <strong className="text-accent-strong font-bold">Solution:</strong>{" "}
                  <BoldText
                    text={pillar.solution}
                    strongClassName="font-bold text-light-ink"
                    codeClassName="font-mono text-[11px] px-1 py-0.5 rounded bg-light-3 text-accent-strong"
                  />
                </p>
              </div>
              <div className="pt-3 border-t border-light-rule flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-accent-strong mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium text-light-ink leading-relaxed">
                  <BoldText
                    text={pillar.impact}
                    strongClassName="font-bold text-accent-strong"
                  />
                </span>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </DossierSection>
  );
}
