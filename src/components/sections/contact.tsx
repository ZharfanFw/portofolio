"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { DossierSection } from "@/components/shared/dossier-section";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { CvAction } from "@/components/shared/cv-action";
import { siteConfig } from "@/data/site-config";

type CopyState = "idle" | "copied" | "error";

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2400);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 3500);
    }
  };

  return (
    <DossierSection
      id="contact"
      indexLabel="05"
      tabLabel="Contact"
      surface="dark"
      zIndex={50}
    >
      <SectionHeader
        number="05"
        title="Let's"
        accentWord="Build"
        subtitle="Direct Inquiries · Backend & Full-Stack"
        surface="dark"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <MotionReveal
          variant="fade-up"
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 w-fit rounded-full border-2 border-accent bg-accent/15 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{siteConfig.availabilityStatus}</span>
            </span>

            <p className="font-body text-base sm:text-lg text-ink-2 leading-relaxed">
              Looking for a backend or full-stack engineer who actually ships and operates real
              systems? Email is the fastest way to reach me.
              {!siteConfig.cvUrl && " Ask for my latest CV PDF anytime."}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="min-h-12 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-accent-ink hover:brightness-110 transition-all"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-12 inline-flex items-center gap-2 rounded-full border-2 border-rule bg-paper-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                {copyState === "copied" ? (
                  <>
                    <Check className="h-4 w-4 text-status-ok" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {siteConfig.cvUrl && (
                <CvAction className="min-h-12 border-2 border-rule bg-paper-2 px-5 py-3 text-ink hover:border-accent hover:text-accent" />
              )}
            </div>

            <div aria-live="polite" className="min-h-5 font-mono text-xs">
              <AnimatePresence mode="wait">
                {copyState === "copied" && (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-status-ok"
                  >
                    Email address copied to clipboard.
                  </motion.span>
                )}
                {copyState === "error" && (
                  <motion.span
                    key="error"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-status-warn"
                  >
                    Clipboard blocked — please copy manually: {siteConfig.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal
          variant="scale-up"
          delay={0.08}
          className="lg:col-span-7 rounded-3xl border-2 border-accent/70 bg-paper-2 overflow-hidden shadow-poster-cyan flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-rule bg-paper-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-status-err/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-status-warn/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-status-ok/75" />
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
              contact.json
            </span>
            <span className="font-mono text-[10px] text-muted">WIB</span>
          </div>

          <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm text-ink-2 flex flex-col gap-3 flex-1 justify-center select-text">
            <div>
              <span className="text-accent font-bold">zharfanfw</span>
              <span className="text-muted">:~$ </span>
              <span className="text-ink">cat contact.json</span>
            </div>

            <div className="pl-4 border-l-2 border-accent/50 flex flex-col gap-2">
              <span className="text-muted">&#123;</span>
              <span className="pl-3">
                <span className="text-accent">&quot;status&quot;</span>:{" "}
                <span className="text-ink">&quot;{siteConfig.availabilityStatus}&quot;</span>,
              </span>
              <span className="pl-3">
                <span className="text-accent">&quot;location&quot;</span>:{" "}
                <span className="text-ink">&quot;{siteConfig.location}&quot;</span>,
              </span>
              <span className="pl-3">
                <span className="text-accent">&quot;email&quot;</span>:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink underline decoration-accent/60 hover:text-accent break-all"
                >
                  &quot;{siteConfig.email}&quot;
                </a>
                ,
              </span>
              <span className="pl-3 inline-flex flex-wrap items-center gap-1">
                <span className="text-accent">&quot;github&quot;</span>:{" "}
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink underline decoration-accent/60 hover:text-accent"
                >
                  <span>&quot;github.com/ZharfanFw&quot;</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                ,
              </span>
              <span className="pl-3 inline-flex flex-wrap items-center gap-1">
                <span className="text-accent">&quot;linkedin&quot;</span>:{" "}
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink underline decoration-accent/60 hover:text-accent"
                >
                  <span>&quot;in/zharfanfw&quot;</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </span>
              <span className="text-muted">&#125;</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-accent font-bold">zharfanfw</span>
              <span className="text-muted">:~$</span>
              <span
                className="inline-block h-4 w-2 bg-accent animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </MotionReveal>
      </div>
    </DossierSection>
  );
}
