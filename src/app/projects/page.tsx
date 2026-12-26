import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NavPill } from "@/components/shared/nav-pill";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Footer } from "@/components/shared/footer";
import { ProjectsArchive } from "@/components/projects/projects-archive";
import { systems } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: `All Systems — ${siteConfig.shortName} (${siteConfig.handle})`,
  description:
    "Complete archive of production, backend, full-stack, IoT, and systems projects built by Zharfan Faza Wibawa.",
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <NavPill mode="subpage" activeRoute="/projects" />
      <main id="top" className="flex-1 bg-paper pattern-grid-dark pt-28 sm:pt-32 pb-16 px-5 sm:px-10">
        <div className="mx-auto max-w-7xl flex flex-col gap-10">
          <div className="flex flex-col gap-4 border-b-2 border-rule pb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 w-fit font-mono text-xs font-bold uppercase tracking-wider text-accent hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted">
                  Arcana Archive · 2024 — 2026
                </span>
                <h1 className="font-heading text-5xl sm:text-7xl font-bold uppercase tracking-wide text-ink mt-1 leading-[0.9]">
                  All{" "}
                  <span className="inline-block bg-accent text-accent-ink px-3 -skew-x-6">
                    <span className="inline-block skew-x-6 tabular-nums">{systems.length}</span>
                  </span>{" "}
                  Systems
                </h1>
              </div>

              <p className="font-body text-sm sm:text-base text-ink-2 max-w-md leading-relaxed">
                Every card shows core details up front. Click any card to flip for engineering
                highlights, or open its dedicated case study.
              </p>
            </div>
          </div>

          <ProjectsArchive />
        </div>
      </main>
      <Footer onSubpage />
    </>
  );
}
