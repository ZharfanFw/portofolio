"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CvAction } from "@/components/shared/cv-action";
import { DH_EASE } from "@/components/shared/motion-reveal";

interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

const HOME_NAV_ITEMS: NavItem[] = [
  { label: "Profile", href: "#about" },
  { label: "POS Case Study", href: "#case-study" },
  { label: "Systems", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const SUBPAGE_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", isRoute: true },
  { label: "All Systems", href: "/projects", isRoute: true },
  { label: "Contact", href: "/#contact", isRoute: true },
];

export function NavPill({
  mode = "home",
  activeRoute,
}: {
  mode?: "home" | "subpage";
  activeRoute?: string;
}) {
  const items = mode === "home" ? HOME_NAV_ITEMS : SUBPAGE_NAV_ITEMS;
  const [activeId, setActiveId] = useState("#home");
  const [isOpen, setIsOpen] = useState(false);

  const currentActiveId = mode === "home" ? activeId : (activeRoute ?? "/projects");

  useEffect(() => {
    if (mode !== "home") return;

    let offsets: Array<{ href: string; top: number }> = [];
    let rafId: number | null = null;
    let lastActive = "#home";

    const computeOffsets = () => {
      offsets = HOME_NAV_ITEMS.map((item) => {
        const el = document.querySelector(item.href);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
        return { href: item.href, top };
      });
    };

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.36;
      let nextActive = "#home";

      if (window.scrollY >= 160) {
        for (let i = offsets.length - 1; i >= 0; i -= 1) {
          if (marker >= offsets[i].top) {
            nextActive = offsets[i].href;
            break;
          }
        }
      }

      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActiveId(nextActive);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateActive();
      });
    };

    const onResize = () => {
      computeOffsets();
      updateActive();
    };

    computeOffsets();
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [mode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const currentLabel =
    items.find((item) => item.href === currentActiveId)?.label ??
    (mode === "home" ? "Menu" : "Navigate");

  return (
    <header className="fixed top-4 left-0 right-0 z-[80] flex justify-center px-4 pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.button
            key="mobile-nav-backdrop"
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="pointer-events-auto fixed inset-0 z-40 bg-black/75 lg:bg-black/65 lg:backdrop-blur-xs md:hidden"
          />
        )}
      </AnimatePresence>

      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative z-50 flex items-center gap-2 rounded-full border-2 border-light-ink/90 bg-paper/95 lg:bg-paper/92 lg:backdrop-blur-md px-2.5 py-1.5 shadow-poster-sm max-w-full"
      >
        <div className="hidden md:flex items-center gap-0.5">
          {items.map((item) => {
            const isActive = currentActiveId === item.href;
            const cls = cn(
              "relative px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap",
              isActive ? "text-accent-ink font-bold" : "text-ink-2 hover:text-ink"
            );

            const content = (
              <>
                {isActive && (
                  <motion.span
                    layoutId={mode === "home" ? "nav-active-pill-v2" : "sub-nav-active-pill-v2"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent -z-10"
                  />
                )}
                <span>{item.label}</span>
              </>
            );

            if (item.isRoute) {
              return (
                <Link key={item.href} href={item.href} className={cls}>
                  {content}
                </Link>
              );
            }

            return (
              <a key={item.href} href={item.href} className={cls}>
                {content}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex pl-1 border-l border-rule">
          <CvAction
            compact
            onSubpage={mode === "subpage"}
            className="px-3.5 py-1.5 bg-paper-3 border border-accent/40 text-accent hover:bg-accent hover:text-accent-ink"
          />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          className="md:hidden inline-flex items-center gap-2 min-h-10 px-4 rounded-full bg-paper-3 border border-rule text-xs font-mono font-bold uppercase tracking-wider text-ink hover:border-accent transition-colors"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{currentLabel}</span>
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: DH_EASE }}
              className="md:hidden absolute top-14 right-0 w-60 rounded-2xl border-2 border-accent/60 bg-paper-2 p-2 shadow-poster-dark z-50 flex flex-col gap-1"
            >
              {items.map((item) => {
                const isActive = currentActiveId === item.href;
                const cls = cn(
                  "min-h-11 px-4 rounded-xl flex items-center justify-between font-mono text-xs uppercase tracking-wider transition-colors",
                  isActive
                    ? "bg-accent text-accent-ink font-bold"
                    : "text-ink-2 hover:bg-paper-3 hover:text-ink"
                );

                if (item.isRoute) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cls}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cls}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <div className="pt-1.5 mt-1 border-t border-rule/70">
                <CvAction
                  onSubpage={mode === "subpage"}
                  className="w-full min-h-11 bg-paper-3 border border-accent/40 text-accent hover:bg-accent hover:text-accent-ink"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
