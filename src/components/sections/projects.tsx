"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DossierSection } from "@/components/shared/dossier-section";
import { SectionHeader } from "@/components/shared/section-header";
import { TarotCard } from "@/components/shared/tarot-card";
import { DH_EASE, MotionReveal } from "@/components/shared/motion-reveal";
import { getArchiveSystems, systems, type SystemEntry } from "@/data/projects";
import { useIsDesktop } from "@/lib/use-media-query";

function DesktopProjectsTrack({ archiveSystems }: { archiveSystems: SystemEntry[] }) {
  const count = archiveSystems.length;
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(0);

  const [maxShift, setMaxShift] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const shift = Math.max(0, track.scrollWidth - viewport.clientWidth + 48);
      setMaxShift(shift);
    };

    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);

    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -maxShift]);
  const barScale = useTransform(scrollYProgress, [0.05, 0.95], [1 / count, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const normalized = Math.min(1, Math.max(0, (latest - 0.05) / 0.9));
    const idx = Math.min(count - 1, Math.round(normalized * (count - 1)));
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActiveIndex(idx);
    }
  });

  const jumpToCard = (targetIdx: number) => {
    const wrapper = pinRef.current;
    if (!wrapper) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollable = wrapper.offsetHeight - window.innerHeight;
    const targetProgress = 0.05 + (clamped / Math.max(1, count - 1)) * 0.9;
    const targetY = wrapperTop + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeSystem = archiveSystems[activeIndex] ?? archiveSystems[0];

  return (
    <div ref={pinRef} className="hidden lg:block relative h-[340vh]">
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-6 font-heading text-[18rem] xl:text-[22rem] font-bold leading-none text-stroke-light select-none"
        >
          {activeSystem.numeral}
        </div>

        <div className="mx-auto w-full max-w-7xl flex flex-col gap-6 relative z-10">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              number="03"
              title="Selected"
              accentWord="Systems"
              subtitle="Scroll to slide · Click any card to flip"
              surface="dark"
              className="mb-0"
            />

            <div className="flex flex-col items-end gap-3 shrink-0 pb-1">
              <div className="flex items-center gap-3">
                <span className="font-heading text-3xl font-bold text-accent tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-sm text-muted tabular-nums">
                  / {String(count).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={() => jumpToCard(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous system"
                    className="min-h-10 min-w-10 rounded-full border-2 border-rule bg-paper-2 text-ink hover:border-accent hover:text-accent disabled:opacity-35 transition-colors inline-flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToCard(activeIndex + 1)}
                    disabled={activeIndex >= count - 1}
                    aria-label="Next system"
                    className="min-h-10 min-w-10 rounded-full border-2 border-accent bg-accent text-accent-ink hover:brightness-110 disabled:opacity-35 transition-all inline-flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 w-56">
                <div className="h-1.5 flex-1 rounded-full bg-paper-3 overflow-hidden">
                  <motion.div
                    style={{ scaleX: barScale }}
                    className="h-full bg-accent origin-left"
                  />
                </div>
                <Link
                  href="/projects"
                  className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent hover:underline shrink-0"
                >
                  All {systems.length} →
                </Link>
              </div>
            </div>
          </div>

          <div ref={viewportRef} className="w-full py-2">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-7 w-max pr-16"
            >
              {archiveSystems.map((system, idx) => (
                <div key={system.slug} className="w-[430px] xl:w-[460px] shrink-0">
                  <TarotCard system={system} index={idx} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileTabletProjectsDeck({ archiveSystems }: { archiveSystems: SystemEntry[] }) {
  const count = archiveSystems.length;
  const deckRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const indexRef = useRef(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleDeckScroll = () => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const deck = deckRef.current;
      if (!deck || !deck.firstElementChild) return;
      const cardWidth = (deck.firstElementChild as HTMLElement).offsetWidth + 16;
      const idx = Math.max(0, Math.min(count - 1, Math.round(deck.scrollLeft / cardWidth)));
      if (idx !== indexRef.current) {
        indexRef.current = idx;
        setMobileIndex(idx);
      }
    });
  };

  const jumpToMobileCard = (targetIdx: number) => {
    const deck = deckRef.current;
    if (!deck || !deck.firstElementChild) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const cardWidth = (deck.firstElementChild as HTMLElement).offsetWidth + 16;
    deck.scrollTo({ left: clamped * cardWidth, behavior: "smooth" });
    indexRef.current = clamped;
    setMobileIndex(clamped);
  };

  const activeMobileSystem = archiveSystems[mobileIndex] ?? archiveSystems[0];

  return (
    <>
      {/* Mobile (< md): Native snap-swipe carousel with zero per-card JS frame overhead */}
      <div className="md:hidden relative py-14 flex flex-col gap-6 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-6 font-heading text-[7rem] font-bold leading-none text-ink/10 select-none"
        >
          {activeMobileSystem.numeral}
        </div>

        <div className="px-5 relative z-10 flex flex-col gap-5">
          <SectionHeader
            number="03"
            title="Selected"
            accentWord="Systems"
            subtitle="Swipe to browse · Tap card to flip"
            surface="dark"
            className="mb-0"
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-1.5">
              <motion.span
                key={mobileIndex}
                initial={{ opacity: 0.4, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: DH_EASE }}
                className="font-heading text-3xl font-bold text-accent tabular-nums"
              >
                {String(mobileIndex + 1).padStart(2, "0")}
              </motion.span>
              <span className="font-mono text-xs text-muted tabular-nums">
                / {String(count).padStart(2, "0")}
              </span>
            </div>

            <div className="flex-1 mx-2 h-1.5 rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ transform: `scaleX(${(mobileIndex + 1) / count})` }}
                className="h-full bg-accent origin-left transition-transform duration-300 ease-out"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToMobileCard(mobileIndex - 1)}
                disabled={mobileIndex === 0}
                aria-label="Previous system"
                className="min-h-10 min-w-10 rounded-full border-2 border-rule bg-paper-2 text-ink disabled:opacity-35 active:scale-95 transition-transform inline-flex items-center justify-center"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => jumpToMobileCard(mobileIndex + 1)}
                disabled={mobileIndex >= count - 1}
                aria-label="Next system"
                className="min-h-10 min-w-10 rounded-full border-2 border-accent bg-accent text-accent-ink disabled:opacity-35 active:scale-95 transition-transform inline-flex items-center justify-center"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={deckRef}
          onScroll={handleDeckScroll}
          className="relative z-10 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {archiveSystems.map((system, idx) => (
            <div
              key={system.slug}
              className="snap-center w-[84vw] max-w-[360px] shrink-0"
            >
              <TarotCard system={system} index={idx} />
            </div>
          ))}
        </div>

        <div className="px-5 relative z-10">
          <Link
            href="/projects"
            className="min-h-12 w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-accent bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink active:scale-95 transition-transform"
          >
            <span>Browse All {systems.length} Systems</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Tablet (md to < lg): Staggered animated 2-column grid */}
      <div className="hidden md:flex lg:hidden mx-auto max-w-6xl px-8 py-16 flex-col gap-8">
        <SectionHeader
          number="03"
          title="Selected"
          accentWord="Systems"
          subtitle="Tap any card to flip for engineering notes"
          surface="dark"
          className="mb-0"
        />

        <div className="grid grid-cols-2 gap-6">
          {archiveSystems.map((system, idx) => (
            <MotionReveal
              key={system.slug}
              variant="fade-up"
              delay={(idx % 2) * 0.06}
              className="h-full"
            >
              <TarotCard system={system} index={idx} />
            </MotionReveal>
          ))}
        </div>

        <Link
          href="/projects"
          className="min-h-12 w-fit inline-flex items-center justify-center gap-2 rounded-full border-2 border-accent bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink active:scale-95 transition-transform"
        >
          <span>Browse All {systems.length} Systems</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export function Projects() {
  const archiveSystems = getArchiveSystems();
  const isDesktop = useIsDesktop();

  return (
    <DossierSection
      id="projects"
      indexLabel="03"
      tabLabel="Selected Systems"
      surface="dark"
      zIndex={30}
      allowSticky
    >
      {isDesktop ? (
        <DesktopProjectsTrack archiveSystems={archiveSystems} />
      ) : (
        <MobileTabletProjectsDeck archiveSystems={archiveSystems} />
      )}
    </DossierSection>
  );
}
