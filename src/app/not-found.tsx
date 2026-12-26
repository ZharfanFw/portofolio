import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-light pattern-grid-light text-light-ink flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full rounded-3xl border-2 border-light-ink bg-paper text-ink p-8 sm:p-10 text-center flex flex-col items-center gap-5 shadow-poster-cobalt">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent">
          24:00:00 · Signal Lost
        </span>
        <h1 className="font-heading text-8xl font-bold uppercase text-ink leading-none tabular-nums">
          404
        </h1>
        <p className="font-body text-sm sm:text-base text-ink-2 leading-relaxed">
          That page or system dossier could not be found. It may have been renamed or never existed.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="min-h-11 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/projects"
            className="min-h-11 inline-flex items-center gap-2 rounded-full border-2 border-rule bg-paper-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Systems</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
