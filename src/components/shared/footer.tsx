"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { CvAction } from "@/components/shared/cv-action";

export function Footer({
  onSubpage = false,
  hasStickyBar = false,
}: {
  onSubpage?: boolean;
  hasStickyBar?: boolean;
}) {
  const currentYear = new Date().getFullYear();

  const navLinks = onSubpage
    ? [
        { label: "Home", href: "/" },
        { label: "All Systems", href: "/projects" },
        { label: "Wargi Kopi POS", href: "/projects/wargi-kopi" },
        { label: "Contact", href: "/#contact" },
      ]
    : [
        { label: "Profile", href: "#about" },
        { label: "Wargi Kopi POS", href: "#case-study" },
        { label: "Systems", href: "#projects" },
        { label: "Stack", href: "#skills" },
        { label: "Contact", href: "#contact" },
      ];

  return (
    <footer
      className={`relative z-[60] border-t-2 border-accent/60 bg-paper-2 pattern-grid-dark px-5 sm:px-10 pt-16 ${
        hasStickyBar ? "pb-24" : "pb-10"
      }`}
    >
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Dark Hour Dossier · 2026
            </span>
            <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.88] text-ink mt-2">
              Thanks for visiting.
            </h2>
          </div>

          <a
            href={onSubpage ? "#top" : "#home"}
            onClick={(event) => {
              if (onSubpage) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="min-h-12 w-fit inline-flex items-center gap-2 rounded-full border-2 border-accent bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-rule">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              Navigate
            </span>
            <ul className="flex flex-col gap-2 font-body text-sm text-ink-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              Connect
            </span>
            <ul className="flex flex-col gap-2 font-body text-sm text-ink-2">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1">
                <CvAction
                  onSubpage={onSubpage}
                  className="px-4 py-1.5 bg-paper-3 border border-rule text-ink hover:border-accent hover:text-accent"
                />
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              Location
            </span>
            <p className="font-body text-sm font-medium text-ink">{siteConfig.location}</p>
          </div>
        </div>

        <div className="pt-6 border-t border-rule/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>
            &copy; {currentYear} {siteConfig.name}. Built with Next.js &amp; Framer Motion.
          </span>
          <span className="text-accent font-bold">24:00:00</span>
        </div>
      </div>
    </footer>
  );
}
