"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { systems } from "@/data/projects";
import { CvAction } from "@/components/shared/cv-action";
import { DH_EASE } from "@/components/shared/motion-reveal";
import { useIsDesktop } from "@/lib/use-media-query";

const CHAPTER_DOCK = [
  { num: "01", label: "Profile", href: "#about" },
  { num: "02", label: "Wargi Kopi POS", href: "#case-study" },
  { num: "03", label: "Systems", href: "#projects" },
  { num: "04", label: "Stack", href: "#skills" },
  { num: "05", label: "Contact", href: "#contact" },
];

const COLLAGE_CARDS = [
  {
    code: "00",
    title: "Wargi Kopi POS",
    meta: "Live · Hono + Postgres",
    href: "/projects/wargi-kopi",
    baseClass: "top-[14%] left-[5%] xl:left-[8%] -rotate-6",
    xRange: [160, 0] as [number, number],
    yRange: [40, -18] as [number, number],
    rotateRange: [0, -8] as [number, number],
  },
  {
    code: "I",
    title: "Hibi",
    meta: "JLPT · JFT · SSW (WIP)",
    href: "/projects/hibi",
    baseClass: "bottom-[22%] left-[4%] xl:left-[7%] rotate-3",
    xRange: [180, 0] as [number, number],
    yRange: [-20, 14] as [number, number],
    rotateRange: [0, -4] as [number, number],
  },
  {
    code: "II",
    title: "HomeVault",
    meta: "Docker · SQLite · PWA",
    href: "/projects/homevault",
    baseClass: "top-[15%] right-[5%] xl:right-[8%] rotate-6",
    xRange: [-160, 0] as [number, number],
    yRange: [45, -16] as [number, number],
    rotateRange: [0, 7] as [number, number],
  },
  {
    code: "IV",
    title: "The Lethe Protocol",
    meta: "Godot 4 · GDScript",
    href: "/projects/the-lethe-protocol",
    baseClass: "bottom-[23%] right-[4%] xl:right-[7%] -rotate-3",
    xRange: [-180, 0] as [number, number],
    yRange: [-16, 12] as [number, number],
    rotateRange: [0, 4] as [number, number],
  },
];

function CollageCard({
  card,
  progress,
}: {
  card: (typeof COLLAGE_CARDS)[number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const x = useTransform(progress, [0.05, 0.7], card.xRange);
  const y = useTransform(progress, [0.05, 0.7], card.yRange);
  const rotate = useTransform(progress, [0.05, 0.7], card.rotateRange);
  const opacity = useTransform(progress, [0.02, 0.35], [0, 1]);
  const scale = useTransform(progress, [0.02, 0.45], [0.78, 1]);

  return (
    <motion.div
      style={{ x, y, rotate, opacity, scale }}
      className={`hidden lg:block absolute z-10 w-52 xl:w-56 ${card.baseClass}`}
    >
      <Link
        href={card.href}
        className="block rounded-2xl border-2 border-light-ink bg-paper text-ink p-4 shadow-poster-cobalt hover:-translate-y-1 transition-transform"
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="rounded bg-accent px-1.5 py-0.5 text-accent-ink font-bold tabular-nums">
            {card.code}
          </span>
          <span className="text-muted">Arcana</span>
        </div>
        <div className="font-heading text-xl font-bold uppercase tracking-wide mt-2.5 leading-none">
          {card.title}
        </div>
        <div className="font-mono text-[10px] text-accent mt-1.5">{card.meta}</div>
      </Link>
    </motion.div>
  );
}

function DesktopCollage({ stageRef }: { stageRef: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {COLLAGE_CARDS.map((card) => (
        <CollageCard key={card.code} card={card} progress={scrollYProgress} />
      ))}
    </>
  );
}

export function Hero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const isDesktop = useIsDesktop();

  // Lightweight scroll parallax across both mobile and desktop.
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const bgWordLeftX = useTransform(parallaxProgress, [0, 1], [0, -90]);
  const bgWordRightX = useTransform(parallaxProgress, [0, 1], [0, 90]);
  const portraitY = useTransform(parallaxProgress, [0, 1], [0, -24]);
  const clockRotate = useTransform(parallaxProgress, [0, 1], [0, 110]);

  return (
    <section
      ref={stageRef}
      id="home"
      className="relative bg-light pattern-grid-light text-light-ink lg:h-[175vh] z-0"
    >
      <div className="relative lg:sticky lg:top-0 lg:h-[100svh] flex flex-col justify-between pt-20 sm:pt-28 pb-8 px-5 sm:px-8 overflow-x-clip">
        {/* Giant background kinetic outline typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden select-none z-0"
        >
          <motion.span
            style={{ x: bgWordLeftX }}
            className="font-heading font-bold uppercase whitespace-nowrap text-[24vw] lg:text-[18vw] leading-[0.8] tracking-tight text-light-ink/10 lg:text-stroke-dark -ml-6"
          >
            ZHARFAN
          </motion.span>
          <motion.span
            style={{ x: bgWordRightX }}
            className="font-heading font-bold uppercase whitespace-nowrap text-[22vw] lg:text-[16vw] leading-[0.8] tracking-tight text-accent-strong/10 text-right -mr-4"
          >
            PORTFOLIO
          </motion.span>
        </div>

        {/* Mount 4 collage cards & their 20 useTransform hooks only on desktop */}
        {isDesktop && <DesktopCollage stageRef={stageRef} />}

        {/* Top center eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: DH_EASE }}
          className="relative z-20 mx-auto flex flex-wrap items-center justify-center gap-2.5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-light-ink bg-light-2 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-light-ink shadow-poster-sm">
            <span className="h-2 w-2 rounded-full bg-accent-strong" aria-hidden="true" />
            <span>{siteConfig.eyebrow}</span>
          </span>
        </motion.div>

        {/* Center editorial stage */}
        <div className="relative z-20 mx-auto w-full max-w-6xl my-auto py-6 lg:py-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* Left flanking callout */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: DH_EASE }}
            className="lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right gap-3 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 rounded-xl border-2 border-light-ink bg-paper text-ink px-4 py-2 font-mono text-xs uppercase tracking-wider shadow-poster-cobalt">
              <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Hono · TypeScript · PostgreSQL</span>
            </div>
            <p className="font-body text-sm sm:text-base text-light-ink-2 max-w-xs leading-relaxed font-medium">
              Shipping production POS infrastructure on self-hosted Linux, backed by clean web
              interfaces in Next.js.
            </p>
            <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-strong">
              <span className="h-px w-8 bg-accent-strong" aria-hidden="true" />
              <span>Scroll to reveal systems</span>
            </div>
          </motion.div>

          {/* Centerpiece: Real Portrait in slanted P3 Reload poster frame */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: DH_EASE }}
            className="lg:col-span-4 relative flex flex-col items-center order-1 lg:order-2"
          >
            <div className="relative w-52 sm:w-72 lg:w-[19rem] xl:w-[21rem] aspect-[4/5]">
              {/* Hard cobalt offset plate */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[1.75rem] bg-accent-strong border-2 border-light-ink translate-x-3 translate-y-3 -rotate-2"
              />
              {/* Crisp real portrait */}
              <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border-2 border-light-ink bg-paper shadow-poster-dark rotate-1">
                <Image
                  src="/images/profile.png"
                  alt="Zharfan Faza Wibawa portrait"
                  fill
                  sizes="(max-width: 640px) 208px, (max-width: 1024px) 288px, 340px"
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-paper border-t-2 border-accent px-4 py-3 text-ink">
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent font-bold">
                    Bandung · Indonesia
                  </div>
                  <h1 className="font-heading text-xl sm:text-[1.7rem] font-bold uppercase tracking-wide leading-none mt-0.5">
                    {siteConfig.name}
                  </h1>
                </div>
              </div>

              {/* Rotating Dark Hour mini clock emblem */}
              <motion.div
                style={{ rotate: clockRotate }}
                aria-hidden="true"
                className="absolute -top-5 -right-5 h-16 w-16 rounded-full border-2 border-light-ink bg-paper flex items-center justify-center shadow-md lg:shadow-poster-cobalt"
              >
                <svg viewBox="0 0 64 64" className="h-12 w-12">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="32"
                    y1="32"
                    x2="32"
                    y2="14"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="32"
                    y1="32"
                    x2="44"
                    y2="24"
                    stroke="var(--color-accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="32" cy="32" r="3" fill="var(--color-accent)" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Right flanking stat cluster & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: DH_EASE }}
            className="lg:col-span-4 flex flex-col items-center lg:items-start gap-4 order-3"
          >
            <div className="grid grid-cols-2 gap-2.5 w-full max-w-xs">
              <div className="rounded-xl border-2 border-light-ink bg-light-2 px-3.5 py-2.5 shadow-poster-sm">
                <div className="font-heading text-2xl font-bold text-accent-strong leading-none tabular-nums">
                  3.47
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-light-muted mt-1">
                  GPA · CS @ UPI
                </div>
              </div>
              <div className="rounded-xl border-2 border-light-ink bg-paper text-ink px-3.5 py-2.5 shadow-poster-sm">
                <div className="font-heading text-2xl font-bold text-accent leading-none tabular-nums">
                  {systems.length}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted mt-1">
                  Shipped Systems
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href="#case-study"
                className="min-h-11 inline-flex items-center gap-2 rounded-full border-2 border-light-ink bg-accent-strong px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-poster-sm hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span>Case Study</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/projects"
                className="min-h-11 inline-flex items-center gap-2 rounded-full border-2 border-light-ink bg-light-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-light-ink shadow-poster-sm hover:bg-paper hover:text-ink active:scale-95 transition-all"
              >
                <span>All {systems.length}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <CvAction className="min-h-11 px-4 py-2.5 border-2 border-light-ink bg-light-3 text-light-ink hover:bg-paper hover:text-accent active:scale-95" />
            </div>
          </motion.div>
        </div>

        {/* Mobile featured Arcana quick-peek strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: DH_EASE }}
          className="lg:hidden relative z-20 -mx-5 sm:-mx-8 px-5 sm:px-8 pb-4 overflow-x-auto flex gap-3 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {COLLAGE_CARDS.map((card) => (
            <Link
              key={card.code}
              href={card.href}
              className="snap-start shrink-0 w-48 rounded-2xl border-2 border-light-ink bg-paper text-ink p-3.5 shadow-poster-cobalt active:scale-95 transition-transform"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className="rounded bg-accent px-1.5 py-0.5 text-accent-ink font-bold tabular-nums">
                  {card.code}
                </span>
                <span className="text-muted">Arcana</span>
              </div>
              <div className="font-heading text-lg font-bold uppercase tracking-wide mt-2 leading-none">
                {card.title}
              </div>
              <div className="font-mono text-[10px] text-accent mt-1">{card.meta}</div>
            </Link>
          ))}
        </motion.div>

        {/* Bottom quick-jump chapter dock */}
        <div className="relative z-20 mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-light-ink/15">
          <div className="flex flex-wrap items-center gap-2">
            {CHAPTER_DOCK.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-light-ink/30 bg-light-2/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-light-ink hover:border-accent-strong hover:text-accent-strong active:scale-95 transition-all"
              >
                <span className="text-accent-strong font-bold tabular-nums">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-muted">
            {siteConfig.availabilityStatus}
          </span>
        </div>
      </div>
    </section>
  );
}
