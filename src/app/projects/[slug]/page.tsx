import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import {
  getAdjacentSystems,
  getSystemBySlug,
  systems,
} from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { NavPill } from "@/components/shared/nav-pill";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Footer } from "@/components/shared/footer";
import { SystemPreview } from "@/components/shared/system-preview";
import { StickyReadingBar } from "@/components/projects/sticky-reading-bar";
import { BoldText, stripBold } from "@/components/shared/bold-text";

export function generateStaticParams() {
  return systems.map((system) => ({ slug: system.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const system = getSystemBySlug(slug);
  if (!system) {
    return { title: `System Not Found — ${siteConfig.handle}` };
  }
  return {
    title: `${system.name} — Case Study | ${siteConfig.handle}`,
    description: stripBold(system.summary),
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    notFound();
  }

  const { prev, next } = getAdjacentSystems(system.slug);

  return (
    <>
      <ScrollProgress />
      <NavPill mode="subpage" activeRoute="/projects" />

      {/* Dramatic Dark Header */}
      <div id="top" className="bg-paper pattern-grid-dark text-ink pt-28 sm:pt-32 pb-16 px-5 sm:px-10">
        <div className="mx-auto max-w-5xl flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Systems</span>
            </Link>

            <span className="rounded-full bg-accent px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-ink tabular-nums">
              Arcana {system.numeral} · {system.arcanaName}
            </span>
          </div>

          <h1 className="font-heading text-5xl sm:text-7xl font-bold uppercase tracking-wide leading-[0.9] text-ink">
            {system.name}
          </h1>

          <p className="font-body text-base sm:text-xl text-ink-2 leading-relaxed max-w-3xl">
            {system.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {system.liveUrl && (
              <a
                href={system.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {system.repoUrl && (
              <a
                href={system.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 rounded-full border-2 border-rule bg-paper-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <span>View Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {!system.repoUrl && (
              <span className="rounded-full border border-rule bg-paper-2 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                Private Production Repository
              </span>
            )}
          </div>

          <div className="pt-4">
            <div className="rounded-3xl border-2 border-accent/60 bg-paper-2 p-2 shadow-poster-cyan">
              <SystemPreview
                title={system.name}
                slug={system.slug}
                numeral={system.numeral}
                previewKind={system.previewKind}
                tech={system.tech}
                image={system.image}
                priority
                className="border-0 rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Ice-Paper Reading Body */}
      <main className="bg-light pattern-grid-light text-light-ink rounded-t-[2.25rem] sm:rounded-t-[3rem] -mt-6 relative z-10 border-t-2 border-light-ink px-5 sm:px-10 py-14 sm:py-20">
        <article className="mx-auto max-w-5xl flex flex-col gap-10">
          {/* Metadata strip */}
          <section
            aria-label="Project metadata"
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border-2 border-light-ink bg-light-2 p-5 shadow-poster-sm"
          >
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                Category
              </div>
              <div className="font-body text-sm font-bold text-light-ink mt-1">
                {system.category}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                Role
              </div>
              <div className="font-body text-sm font-bold text-light-ink mt-1">{system.role}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                Timeline
              </div>
              <div className="font-mono text-xs font-bold text-light-ink mt-1 tabular-nums">
                {system.period}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                Status
              </div>
              <div className="font-body text-sm font-bold text-accent-strong mt-1">
                {system.status}
              </div>
            </div>
          </section>

          {/* Stack strip */}
          <section className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {system.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border-2 border-light-ink bg-light-2 px-3.5 py-1.5 font-mono text-xs font-semibold text-light-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Challenge & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border-2 border-light-ink bg-light-2 p-6 sm:p-7 flex flex-col gap-3 shadow-poster-sm">
              <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-light-ink">
                Problem &amp; Context
              </h2>
              <p className="font-body text-sm sm:text-base text-light-ink-2 leading-relaxed">
                <BoldText
                  text={system.challenge}
                  strongClassName="font-bold text-light-ink"
                  codeClassName="font-mono text-[12px] px-1.5 py-0.5 rounded bg-light-3 text-accent-strong"
                />
              </p>
            </section>

            <section className="rounded-2xl border-2 border-light-ink bg-paper text-ink p-6 sm:p-7 flex flex-col gap-3 shadow-poster-cobalt">
              <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-accent">
                Architecture
              </h2>
              <p className="font-body text-sm sm:text-base text-ink-2 leading-relaxed">
                <BoldText
                  text={system.architecture}
                  strongClassName="font-bold text-ink"
                  codeClassName="font-mono text-[12px] px-1.5 py-0.5 rounded bg-paper-3 text-accent"
                />
              </p>
            </section>
          </div>

          {/* Highlights */}
          <section className="rounded-2xl border-2 border-light-ink bg-light-2 p-6 sm:p-8 flex flex-col gap-4 shadow-poster-sm">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-light-ink">
              Key Engineering Highlights
            </h2>
            <ul className="flex flex-col gap-3">
              {system.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 font-body text-sm sm:text-base text-light-ink-2 leading-relaxed"
                >
                  <span
                    className="mt-2 h-2 w-2 rounded-xs bg-accent-strong -skew-x-12 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <BoldText
                      text={highlight}
                      strongClassName="font-bold text-light-ink"
                      codeClassName="font-mono text-[12px] px-1.5 py-0.5 rounded bg-light-3 text-accent-strong"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Optional code snippet */}
          {system.codeSnippet && (
            <section className="rounded-2xl border-2 border-light-ink bg-paper text-ink-2 overflow-hidden shadow-poster-cobalt">
              <div className="border-b border-rule bg-paper-2 px-5 py-3 font-mono text-xs font-bold text-accent">
                {system.codeSnippet.label}
              </div>
              <pre className="p-5 sm:p-6 overflow-x-auto font-mono text-xs leading-relaxed whitespace-pre">
                {system.codeSnippet.code}
              </pre>
            </section>
          )}

          {/* Optional numbered gallery */}
          {system.gallery && system.gallery.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-light-ink">
                Visual Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {system.gallery.map((item, idx) => (
                  <figure key={item.src} className="flex flex-col gap-2">
                    <SystemPreview
                      title={`${system.name} screenshot ${idx + 1}`}
                      slug={system.slug}
                      numeral={`0${idx + 1}`}
                      previewKind={system.previewKind}
                      tech={system.tech}
                      image={item.src}
                      caption={item.caption}
                      className="border-light-ink"
                    />
                    <figcaption className="font-mono text-[11px] font-semibold text-light-muted">
                      0{idx + 1} · {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Outcomes */}
          <section className="rounded-2xl border-2 border-light-ink bg-accent-strong text-white p-6 sm:p-8 flex flex-col gap-4 shadow-poster-dark">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide">
              Outcomes &amp; Next Improvements
            </h2>
            <ul className="flex flex-col gap-3">
              {system.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 font-body text-sm sm:text-base leading-relaxed opacity-95"
                >
                  <CheckCircle2 className="h-4 w-4 mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <BoldText
                      text={outcome}
                      strongClassName="font-bold text-white"
                      codeClassName="font-mono text-[12px] px-1.5 py-0.5 rounded bg-white/15 text-white"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Adjacent system navigation */}
          <nav
            aria-label="Adjacent systems"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t-2 border-light-ink/15"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group rounded-2xl border-2 border-light-ink bg-light-2 p-5 shadow-poster-sm hover:-translate-y-0.5 transition-transform flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Previous System</span>
                </span>
                <span className="font-heading text-2xl font-bold uppercase text-light-ink group-hover:text-accent-strong transition-colors">
                  {prev.name}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group rounded-2xl border-2 border-light-ink bg-light-2 p-5 shadow-poster-sm hover:-translate-y-0.5 transition-transform flex flex-col items-end text-right gap-1"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                  <span>Next System</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="font-heading text-2xl font-bold uppercase text-light-ink group-hover:text-accent-strong transition-colors">
                  {next.name}
                </span>
              </Link>
            )}
          </nav>
        </article>
      </main>

      <StickyReadingBar title={system.name} />
      <Footer onSubpage hasStickyBar />
    </>
  );
}
