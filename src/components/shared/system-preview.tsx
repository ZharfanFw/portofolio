"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PreviewKind } from "@/data/projects";

interface SystemPreviewProps {
  title: string;
  slug: string;
  numeral: string;
  previewKind: PreviewKind;
  tech: string[];
  image?: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}

function SchematicArtwork({
  title,
  slug,
  numeral,
  tech,
}: Pick<SystemPreviewProps, "title" | "slug" | "numeral" | "previewKind" | "tech">) {
  if (slug === "wargi-kopi") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-3.5 sm:p-5 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between border-b border-rule pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-status-err/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-status-warn/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-status-ok/80" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              warkop.local / pos
            </span>
          </div>
          <span className="rounded bg-accent/15 border border-accent/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent font-bold">
            Schematic
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 pt-3 pb-2 items-stretch">
          <div className="col-span-8 flex flex-col gap-2.5 rounded-xl border border-rule bg-paper-2 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-bold">
                Cashier Grid · PWA
              </span>
              <span className="font-mono text-[9px] text-status-ok">LAN OK</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {["Espresso", "Latte", "Matcha", "Aren", "Toast", "Croissant"].map((item, i) => (
                <div
                  key={item}
                  className={cn(
                    "rounded-md border px-1.5 py-2 text-center font-mono text-[9px] font-semibold",
                    i === 1 || i === 3
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-rule bg-paper-3 text-ink-2"
                  )}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-end gap-1 h-9 pt-1">
              {[35, 55, 42, 78, 92, 68, 84, 58].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={cn("flex-1 rounded-t-xs", i === 4 ? "bg-accent" : "bg-accent/35")}
                />
              ))}
            </div>
          </div>

          <div className="col-span-4 rounded-xl border-2 border-light-ink/20 bg-light text-light-ink p-2.5 flex flex-col justify-between shadow-poster-dark rotate-1">
            <div className="border-b border-dashed border-light-muted/60 pb-1.5 text-center">
              <div className="font-heading text-xs font-bold uppercase tracking-wider">
                Wargi Kopi
              </div>
              <div className="font-mono text-[8px] text-light-muted">KITCHEN SLIP</div>
            </div>
            <div className="flex flex-col gap-1 font-mono text-[8px] my-auto py-1">
              <div className="flex justify-between">
                <span>1x Aren</span>
                <span className="font-bold">#042</span>
              </div>
              <div className="flex justify-between">
                <span>1x Latte</span>
                <span className="font-bold">HOT</span>
              </div>
              <div className="flex justify-between text-accent-strong font-bold pt-1 border-t border-dashed border-light-muted/50">
                <span>SNAP</span>
                <span>IMMUT.</span>
              </div>
            </div>
            <div className="text-center font-mono text-[7px] uppercase tracking-widest text-light-muted">
              58mm PRINT
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-muted pt-1 border-t border-rule/60">
          <span>Hono · PostgreSQL</span>
          <span className="text-accent font-bold">ARCANA {numeral}</span>
        </div>
      </div>
    );
  }

  if (slug === "hibi") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-4 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between border-b border-rule pb-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="text-accent font-bold">hibi</span>
            <span className="text-muted">· JLPT / JFT / SSW</span>
          </div>
          <span className="rounded bg-status-warn/15 border border-status-warn/50 px-2 py-0.5 font-mono text-[8px] font-bold uppercase text-status-warn">
            WIP
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 items-center py-2">
          <div className="col-span-5 rounded-xl border-2 border-accent bg-paper-2 p-3 text-center shadow-poster-dark -rotate-2">
            <div className="font-mono text-[8px] uppercase text-accent font-bold">SRS Card</div>
            <div className="font-heading text-3xl font-bold text-ink my-1.5">日々</div>
            <div className="font-mono text-[9px] text-ink-2">hibi · daily</div>
          </div>
          <div className="col-span-7 flex flex-col gap-2">
            <div className="flex items-center justify-between rounded-lg border border-rule bg-paper-2 px-3 py-2 font-mono text-[9px]">
              <span className="text-ink-2">JLPT N4 · S1</span>
              <span className="text-accent font-bold">ACTIVE</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-rule bg-paper-2 px-3 py-2 font-mono text-[9px]">
              <span className="text-ink-2">JFT &amp; SSW</span>
              <span className="text-muted">TRACK</span>
            </div>
            <div className="flex items-center gap-1.5 pt-0.5 font-mono text-[8px] text-status-ok">
              <span>✓ Zod</span>
              <span>·</span>
              <span>✓ Vitest</span>
              <span>·</span>
              <span>✓ E2E</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>{tech.slice(0, 2).join(" · ")}</span>
          <span className="text-accent font-bold">Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === "homevault") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-4 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="text-accent font-bold">HomeVault · iOS PWA</span>
          <span className="text-status-ok text-[9px]">DOCKER</span>
        </div>

        <div className="my-auto flex items-end justify-center gap-3 pt-1">
          <div className="w-36 rounded-xl border-2 border-rule bg-paper-2 p-2.5 flex flex-col gap-1.5">
            <div className="font-mono text-[8px] uppercase text-muted">Family Wallets</div>
            <div className="h-6 rounded bg-paper-3 border border-rule px-2 flex items-center justify-between font-mono text-[8px]">
              <span>Main</span>
              <span className="text-accent font-bold">Isolated</span>
            </div>
            <div className="h-6 rounded bg-paper-3 border border-rule px-2 flex items-center justify-between font-mono text-[8px]">
              <span>Savings</span>
              <span className="text-status-ok font-bold">SQLite</span>
            </div>
          </div>

          <div className="w-24 rounded-t-2xl border-2 border-b-0 border-accent bg-light text-light-ink p-2 flex flex-col gap-1.5 shadow-poster-dark rotate-2">
            <div className="mx-auto h-1 w-7 rounded-full bg-light-ink/25" />
            <div className="font-mono text-[7px] uppercase text-light-muted text-center">
              Quick Log
            </div>
            <div className="grid grid-cols-2 gap-1 font-mono text-[7px] font-bold">
              <span className="rounded bg-light-3 py-1 text-center">+10k</span>
              <span className="rounded bg-accent-strong text-white py-1 text-center">+50k</span>
            </div>
            <div className="rounded bg-light-ink text-light py-1 text-center font-mono text-[7px] font-bold">
              SAVE
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>{tech.slice(0, 2).join(" · ")}</span>
          <span className="text-accent font-bold">Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === "haluan") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-4 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="text-accent font-bold">Haluan · Kanban</span>
          <span className="rounded border border-accent/40 bg-accent/15 px-1.5 py-0.5 text-[8px] text-accent font-bold">
            &lt;50MB RAM
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2 py-2">
          {[
            { label: "Applied", items: ["Studio A", "Corp B"], active: false },
            { label: "Interview", items: ["Tech C"], active: true },
            { label: "Offer", items: ["—"], active: false },
          ].map((col) => (
            <div
              key={col.label}
              className={cn(
                "rounded-xl border p-2 flex flex-col gap-1.5",
                col.active ? "border-accent bg-accent/10" : "border-rule bg-paper-2"
              )}
            >
              <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-muted">
                {col.label}
              </div>
              {col.items.map((item) => (
                <div
                  key={item}
                  className={cn(
                    "rounded px-1.5 py-1.5 font-mono text-[8px] font-semibold",
                    col.active ? "bg-accent text-accent-ink" : "bg-paper-3 text-ink-2"
                  )}
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>{tech.slice(0, 2).join(" · ")}</span>
          <span className="text-accent font-bold">Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === "the-lethe-protocol") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-4 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="text-accent font-bold">Concord 2084</span>
          <span className="text-muted text-[9px]">GODOT 4.7</span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-2.5 items-stretch py-2">
          <div className="col-span-7 rounded-xl border-2 border-rule bg-paper-2 p-2.5 grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-7 rounded-xs border",
                  i === 2
                    ? "bg-accent border-accent"
                    : i === 5
                    ? "bg-status-warn/30 border-status-warn"
                    : "bg-paper-3 border-rule/70"
                )}
              />
            ))}
          </div>
          <div className="col-span-5 rounded-xl border-2 border-accent/60 bg-paper-2 p-2.5 flex flex-col justify-between font-mono text-[8px]">
            <span className="text-accent font-bold uppercase">Case File</span>
            <span className="text-ink-2 leading-snug">5 Chapters · Noir Mystery</span>
            <span className="text-status-ok">✓ Headless Test</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>GDScript · Aseprite</span>
          <span className="text-accent font-bold">Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === "daybar") {
    return (
      <div className="relative h-full w-full bg-paper text-ink p-4 flex flex-col justify-between overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between rounded-full border border-rule bg-paper-2 px-3 py-1.5 font-mono text-[9px]">
          <span className="text-ink-2 font-bold">Noctalia Bar</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-5 rounded-xs bg-accent" />
            <span className="h-2 w-3 rounded-xs bg-status-ok" />
            <span className="h-2 w-2 rounded-xs bg-status-warn" />
          </span>
        </div>

        <div className="my-auto flex flex-col gap-2 py-2">
          <div className="font-mono text-[9px] uppercase tracking-wider text-muted">
            Native Stacked Chart · 0 SVG Flicker
          </div>
          <div className="flex h-7 w-full overflow-hidden rounded-lg border-2 border-rule">
            <div className="w-[46%] bg-accent" />
            <div className="w-[28%] bg-status-ok" />
            <div className="w-[14%] bg-status-warn" />
            <div className="flex-1 bg-paper-3" />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-ink-2">
            <span>Study</span>
            <span>Code</span>
            <span>Review</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>Luau · API v43</span>
          <span className="text-accent font-bold">Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === "kailku") {
    return (
      <div className="relative h-full w-full flex flex-col justify-between bg-paper p-4 overflow-hidden pattern-grid-fine-dark">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="text-accent font-bold">Web + Mobile</span>
          <span className="rounded border border-accent/40 bg-accent/15 px-1.5 py-0.5 text-[8px] text-accent font-bold">
            Schematic
          </span>
        </div>
        <div className="my-auto flex items-end justify-center gap-3 pt-2">
          <div className="w-36 h-24 rounded-t-xl border-2 border-b-0 border-rule bg-paper-2 p-2.5 flex flex-col gap-1.5 -rotate-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] text-accent font-bold">VUE WEB</span>
              <span className="h-1.5 w-1.5 rounded-full bg-status-ok" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-1">
              <div className="h-10 rounded bg-paper-3 border border-rule p-1 font-mono text-[7px] text-ink-2">
                Spot A1
              </div>
              <div className="h-10 rounded bg-accent text-accent-ink p-1 font-mono text-[7px] font-bold">
                Booked
              </div>
            </div>
          </div>
          <div className="w-16 h-28 rounded-t-2xl border-2 border-b-0 border-accent bg-light text-light-ink p-2 flex flex-col gap-1.5 rotate-3 shadow-poster-dark">
            <div className="mx-auto h-1 w-6 rounded-full bg-light-ink/30" />
            <div className="mt-1 rounded bg-accent-strong text-white p-1 text-center font-mono text-[7px] font-bold">
              API
            </div>
            <div className="h-2 rounded bg-light-rule" />
            <div className="h-2 w-4/5 rounded bg-light-rule" />
            <div className="mt-auto h-4 rounded bg-light-ink text-light font-mono text-[7px] flex items-center justify-center font-bold">
              BOOK
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-muted uppercase tracking-wider border-t border-rule/60 pt-2">
          <span>{tech.slice(0, 2).join(" · ")}</span>
          <span className="text-accent font-bold">{numeral}</span>
        </div>
      </div>
    );
  }

  // Riff or Die rhythm wave bars
  return (
    <div className="relative h-full w-full flex flex-col justify-between bg-paper overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-rule bg-paper-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-status-err/75" />
          <span className="h-2 w-2 rounded-full bg-status-warn/75" />
          <span className="h-2 w-2 rounded-full bg-status-ok/75" />
        </div>
        <span className="font-mono text-[9px] text-muted">/{slug}</span>
        <span className="font-mono text-[8px] font-bold uppercase text-accent">Schematic</span>
      </div>

      <div className="flex-1 p-4 pattern-grid-fine-dark flex flex-col justify-center gap-2">
        {[
          [40, 80, 55, 95, 30, 70, 50, 85],
          [25, 65, 90, 45, 75, 40, 85, 60],
        ].map((bars, row) => (
          <div
            key={row}
            className="flex items-end gap-1.5 h-10 px-2 py-1 rounded border border-rule bg-paper-2"
          >
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={cn("flex-1 rounded-t-xs", i % 3 === 0 ? "bg-accent" : "bg-ink/35")}
              />
            ))}
          </div>
        ))}
        <div className="flex items-center justify-between font-mono text-[8px] text-status-ok">
          <span>{title} · 60 FPS</span>
          <span>✓ JUnit 5</span>
        </div>
      </div>

      <div className="flex items-center justify-between px-3.5 py-2 border-t border-rule/70 bg-paper-2 font-mono text-[9px] text-muted uppercase tracking-wider">
        <span>{tech.slice(0, 2).join(" · ")}</span>
        <span className="text-accent font-bold">{numeral}</span>
      </div>
    </div>
  );
}

export function SystemPreview({
  title,
  slug,
  numeral,
  previewKind,
  tech,
  image,
  caption,
  className,
  priority = false,
}: SystemPreviewProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(image) && !hasError;

  return (
    <div
      className={cn(
        "relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-rule bg-paper select-none",
        className
      )}
    >
      {showImage ? (
        <Image
          src={image as string}
          alt={caption ?? `${title} preview screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          priority={priority}
          onError={() => setHasError(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <SchematicArtwork
          title={title}
          slug={slug}
          numeral={numeral}
          previewKind={previewKind}
          tech={tech}
        />
      )}
    </div>
  );
}
