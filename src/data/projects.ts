export type PreviewKind = "browser" | "mobile" | "game" | "plugin" | "terminal";

export type SystemCategory =
  | "Full-Stack"
  | "Games & Creative"
  | "Systems & Plugins";

export interface SystemEntry {
  slug: string;
  numeral: string;
  arcanaName: string;
  name: string;
  tagline: string;
  summary: string;
  category: SystemCategory;
  previewKind: PreviewKind;
  role: string;
  period: string;
  status: string;
  featured: boolean;
  tech: string[];
  /** Drop screenshot in public/images/projects/<slug>.png and set this path. */
  image?: string;
  gallery?: Array<{ src: string; caption: string }>;
  repoUrl?: string;
  liveUrl?: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  outcomes: string[];
  codeSnippet?: { label: string; code: string };
}

export const SYSTEM_CATEGORIES: Array<"All" | SystemCategory> = [
  "All",
  "Full-Stack",
  "Games & Creative",
  "Systems & Plugins",
];

export const systems: SystemEntry[] = [
  {
    slug: "wargi-kopi",
    numeral: "0",
    arcanaName: "the fool",
    name: "Wargi Kopi POS",
    tagline: "Self-hosted cafe ecosystem, monorepo API & CI/CD",
    summary:
      "Production Point of Sale ecosystem running in a Turborepo monorepo: 3 Next.js apps, 69-endpoint Hono API, 21-table PostgreSQL 16 schema, and 5-container Docker Compose self-hosting.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Full Stack Developer (Freelance)",
    period: "May 2026 — Present",
    status: "Live in Production",
    featured: true,
    tech: [
      "Turborepo",
      "Hono",
      "Next.js",
      "PostgreSQL 16",
      "Drizzle ORM",
      "Docker",
      "GitHub Actions",
      "GHCR",
      "Caddy",
      "Tailscale",
      "Pi-hole",
    ],
    challenge:
      "Operating a live coffee shop without drifting bookkeeping or fragile SaaS lock-in required **immutable financial records**, portable **Node.js** execution on personal home-server hardware, and automated recovery + backup workflows.",
    architecture:
      "A **Turborepo** monorepo powering **3 Next.js apps** (pos, pos-event, dashboard) and a modular **Hono** REST API (migrated from **Elysia**) with **69 endpoints** across **7 domain modules**, backed by a **21-table PostgreSQL 16** schema (**Drizzle ORM**) and deployed as a **5-container Docker Compose** stack behind **Caddy**, **Tailscale VPN**, and **Pi-hole DNS**.",
    highlights: [
      "Built **3 Next.js apps** + **69-endpoint Hono API** across **7 domain modules** with **Zod**, **bcryptjs**, and **JWT httpOnly cookie RBAC** (admin, kasir).",
      "Designed a **21-table PostgreSQL 16** schema using **integer IDR** pricing and **immutable order-item/modifier snapshots**.",
      "Automated **GitHub Actions CI/CD** running `tsc --noEmit` before building and pushing a **4-service Docker matrix** to **GHCR** via **Buildx**.",
      "Self-hosted the **5-container Docker Compose** stack behind **Caddy**, **Tailscale VPN**, and **Pi-hole DNS** with **Bash** `pg_dump | gzip` backups (**60-day retention**).",
      "Zero-driver **58mm/80mm** thermal receipt printing via CSS `@media print` splitting kitchen prep slips from customer bills.",
    ],
    outcomes: [
      "Actively powers daily real-world cafe operations with live outage recovery and **60-day automated backup retention**.",
      "Eliminated retroactive revenue and cost drift through snapshot-first relational modeling across **21 tables**.",
      "Shipped repeatable **GHCR** image deploys replacing error-prone manual builds on the home server.",
    ],
    codeSnippet: {
      label: "Order Snapshot Pattern (Drizzle ORM · PostgreSQL 16)",
      code: `// Orders table: immutable financial record (amounts stored as integer IDR)
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderNumber: varchar("order_number", { length: 32 }).notNull().unique(),
  status: orderStatusEnum("status").default("pending").notNull(),
  subtotal: integer("subtotal").notNull(),
  taxAmount: integer("tax_amount").notNull(),
  totalAmount: integer("total_amount").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Order items: snapshots protect historical data from future menu price edits
export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id").references(() => orders.id).notNull(),
  menuItemId: uuid("menu_item_id").references(() => menuItems.id),
  itemNameSnapshot: varchar("item_name_snapshot", { length: 128 }).notNull(),
  unitPriceSnapshot: integer("unit_price_snapshot").notNull(),
  quantity: integer("quantity").notNull(),
  subtotal: integer("subtotal").notNull(),
});`,
    },
  },
  {
    slug: "hibi",
    numeral: "I",
    arcanaName: "the magician",
    name: "Hibi",
    tagline: "Japanese learning platform (JLPT, JFT, SSW) & sync backend",
    summary:
      "Work-in-progress Japanese learning platform covering JLPT, JFT, and SSW tracks with a 10-table Supabase/RLS schema, 7 API routes, 6-gate GitHub Actions CI, and 355 Vitest tests.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Creator & Full-Stack Engineer",
    period: "Dec 2026 — Present",
    status: "Work in Progress",
    featured: false,
    tech: [
      "Next.js 16",
      "TypeScript",
      "Zod",
      "PostgreSQL / Supabase (RLS)",
      "Vitest",
      "Python",
      "GitHub Actions",
    ],
    repoUrl: "https://github.com/ZharfanFw/hibi",
    challenge:
      "Japanese exam prep spans multiple tracks (**JLPT**, **JFT**, and **SSW**) with fragmented tools. Supporting multi-track curricula and user progress sync safely requires strict **RLS policies**, **Zod** schema validation, and automated CI gates before deployment.",
    architecture:
      "**Next.js 16** + **TypeScript** frontend and sync backend powered by a **10-table portable PostgreSQL/Supabase schema** with **Row Level Security (RLS)** and **7 API routes**, guarded by a **6-gate GitHub Actions CI** pipeline.",
    highlights: [
      "Designed a **10-table PostgreSQL/Supabase** schema with **RLS** and **7 API routes** (Google OAuth, OTP auth, progress sync, TTS).",
      "Implemented a **6-gate GitHub Actions CI** pipeline running content validation, search-index freshness checks, typechecking, and builds.",
      "Backed by **355 Vitest tests (45 files)** and **7 Python unittest checks** covering core learning and validation logic.",
    ],
    outcomes: [
      "Active **work in progress** nearing initial deployment across core **JLPT, JFT, and SSW** study tracks.",
      "Enforces production-grade quality gates automatically on every change before shipping.",
    ],
  },
  {
    slug: "homevault",
    numeral: "II",
    arcanaName: "the priestess",
    name: "HomeVault",
    tagline: "Self-hosted family finance tracker with multi-arch GHCR CI",
    summary:
      "Multi-user personal & family finance tracker built with Next.js, SQLite (better-sqlite3), 3-stage non-root Docker builds, and 10 consecutive multi-arch GHCR releases.",
    category: "Full-Stack",
    previewKind: "mobile",
    role: "Creator & Full-Stack Engineer",
    period: "Aug 2026 — Oct 2026",
    status: "Self-Hosted · Completed",
    featured: false,
    tech: ["Next.js", "TypeScript", "SQLite (better-sqlite3)", "Docker", "GitHub Actions", "GHCR"],
    repoUrl: "https://github.com/ZharfanFw/homevault",
    challenge:
      "Household finance tracking on a self-hosted server requires strict **per-account data isolation**, fast iOS PWA logging, and repeatable zero-build updates across **amd64/arm64** home-server hardware.",
    architecture:
      "Containerized **Next.js** + **TypeScript** app over **SQLite (better-sqlite3)** packaged with a **3-stage non-root Dockerfile**, `/api/auth/me` healthcheck, **90-day** session persistence, and **GitHub Actions** publishing **multi-arch** images to **GHCR**.",
    highlights: [
      "Multi-user **per-account isolation**, real-time wallet balance calculations, monthly budgets, **CSV export**, and **90-day sessions**.",
      "Packaged via a **3-stage non-root Docker build** with an `/api/auth/me` healthcheck for reliable home-server uptime.",
      "Automated **multi-arch (linux/amd64, linux/arm64)** **GHCR** builds across **10 consecutive successful runs** (~6–19 min/build).",
    ],
    outcomes: [
      "Enabled zero-build `docker compose pull` updates with strict family data privacy and zero SaaS fees.",
      "Thumb-friendly **iOS PWA** logging with safe-area support and Nord palette.",
    ],
  },
  {
    slug: "haluan",
    numeral: "III",
    arcanaName: "the empress",
    name: "Haluan",
    tagline: "Under-50MB RAM self-hosted career application tracker",
    summary:
      "Lightweight job tracker running under 50 MB RAM with Express 4, Node.js 22, embedded SQLite (node:sqlite WAL mode), React, and a 2-stage non-root node:22-slim Dockerfile.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Creator & Full-Stack Engineer",
    period: "Nov 2026",
    status: "Self-Hosted · Completed",
    featured: false,
    tech: ["Express 4", "TypeScript", "Node.js 22", "SQLite (WAL)", "Docker", "React"],
    repoUrl: "https://github.com/ZharfanFw/haluan",
    challenge:
      "Job-search trackers often become bloated or require heavy external databases just to log a few fields on constrained home-server hardware.",
    architecture:
      "Modular **Express 4** + **TypeScript** backend on **Node.js 22** using embedded **SQLite (`node:sqlite` WAL mode)** and a **React** dual-view UI, shipped inside a **2-stage non-root `node:22-slim` Dockerfile** (`npm ci --omit=dev`).",
    highlights: [
      "Runs smoothly **under 50 MB RAM** on vintage hardware (ThinkPad X200) using embedded **node:sqlite (WAL mode)**.",
      "Packaged in a hardened **2-stage non-root `node:22-slim` Docker image** with `npm ci --omit=dev`.",
      "Anti-fatigue quick-add (**2 required fields**), dual **Kanban + Table** views, and native test suite.",
    ],
    outcomes: [
      "Demonstrates pragmatic, resource-constrained **Node.js 22** and **Docker** engineering with zero external database dependencies.",
    ],
  },
  {
    slug: "the-lethe-protocol",
    numeral: "IV",
    arcanaName: "the emperor",
    name: "The Lethe Protocol",
    tagline: "5-chapter Cyberpunk Noir Nusantara game in Godot 4",
    summary:
      "Narrative top-down detective & puzzle game (Concord 2084) built in Godot 4.7.2 with 5 chapters, Aseprite pixel art, custom asset compression, headless tests, and UML docs.",
    category: "Games & Creative",
    previewKind: "game",
    role: "Game & Systems Developer",
    period: "Nov 2026 — Dec 2026",
    status: "Completed · Capstone",
    featured: false,
    tech: ["Godot 4", "GDScript", "Aseprite", "Twine", "UML"],
    repoUrl: "https://github.com/ZharfanFw/the-lethe-protocol",
    challenge:
      "Coordinating a **5-chapter** branching detective narrative, evidence inventory logic, cutscenes, and pixel-art assets required strict tooling and documentation to stay lightweight and maintainable.",
    architecture:
      "Structured in **Godot 4.7.2** (**GDScript**) separating scenes, dialogue/evidence modules, Detective Notebook UI, **headless automated tests**, raw **.aseprite** sources, and custom asset compression scripts.",
    highlights: [
      "**5-chapter** narrative synced with a **Twine** script, NPC dialogue, and evidence inspection mechanics.",
      "Custom asset compression tool documented alongside formal **UML diagrams** and capstone specs.",
      "Includes **headless Godot tests**, formal technical report, and **JATIKOM** publication draft.",
    ],
    outcomes: [
      "Delivered a complete, documented **5-chapter** game capstone spanning engineering, tooling, and narrative craft.",
    ],
  },
  {
    slug: "daybar",
    numeral: "V",
    arcanaName: "the hierophant",
    name: "Daybar",
    tagline: "Zero-dependency Luau plugin for Noctalia Shell v5+",
    summary:
      "Local-first daily activity tracker plugin written in Luau (plugin_api v43) with a native stacked bar chart, zero external deps, zero SVG redraw flicker, and restart-safe storage.",
    category: "Systems & Plugins",
    previewKind: "plugin",
    role: "Plugin Author",
    period: "Dec 2026",
    status: "Completed · Open Source",
    featured: false,
    tech: ["Luau", "Noctalia API v43", "TOML", "Local-First"],
    repoUrl: "https://github.com/ZharfanFw/daybar",
    challenge:
      "Desktop bar trackers often flicker from SVG redraws or lose state on shell restarts while needing to satisfy strict community-plugin manifest checks.",
    architecture:
      "Built natively in **Luau** targeting **Noctalia Shell `plugin_api = 43`** with **0 external dependencies**, keyed panel rows to eliminate reconciler glyph reuse, and restart-safe local persistence.",
    highlights: [
      "**100% native stacked bar chart** with **0 SVG redraw flicker** and **0 external dependencies**.",
      "Keyed UI rows/buttons preventing reconciler glyph reuse bugs during live second-by-second updates.",
      "Passes **Noctalia community-plugins** manifest, README, thumbnail, and semantic color-role checks.",
    ],
    outcomes: [
      "Shows low-level UI engineering discipline and cross-ecosystem range beyond standard web stacks.",
    ],
  },
  {
    slug: "kailku",
    numeral: "VI",
    arcanaName: "the lovers",
    name: "KailKu Booking",
    tagline: "Security-hardened booking API (Team of 4) · Web & Mobile",
    summary:
      "Unified Fastify 5 + MySQL platform (Team of 4) featuring anti-IDOR server-side pricing, SHA-256 reset tokens, atomic FOR UPDATE row locking (up to 5 seats/tx), Vue 3, and React Native.",
    category: "Full-Stack",
    previewKind: "mobile",
    role: "Backend & Full-Stack Developer (Team of 4)",
    period: "Oct 2025 — Jan 2026",
    status: "Completed",
    featured: false,
    tech: ["Fastify 5", "Node.js", "MySQL", "@fastify/jwt", "bcrypt", "Vue 3", "React Native"],
    repoUrl: "https://github.com/ZharfanFw/kailku",
    challenge:
      "Concurrent pond seat reservations and gear rentals across **Vue 3** web and **React Native** mobile risked **IDOR** tampering, stack-trace leaks, and double-booking race conditions.",
    architecture:
      "Shared **Fastify 5** + **MySQL** REST API (**@fastify/jwt**, **bcrypt**) with server-side pricing, ownership checks, hashed reset tokens, and transactional **FOR UPDATE row-level locking** serving **2 clients** (`kailku` web + `kailku-mobile`).",
    highlights: [
      "Hardened API with **server-side price calculation (anti-IDOR)**, `WHERE user_id = ?` checks, **SHA-256** reset tokens, and stack-trace leak blocking.",
      "Eliminated double-booking race conditions via atomic **MySQL `FOR UPDATE` row-level locking** (**up to 5 seats/transaction**).",
      "Guaranteed safe pool recovery with `finally`-block connection release serving both **Vue 3** and **React Native** clients.",
    ],
    outcomes: [
      "Demonstrates practical security hardening and concurrency control across a **4-person team** platform.",
    ],
  },
  {
    slug: "riff-or-die",
    numeral: "VII",
    arcanaName: "the chariot",
    name: "Riff or Die",
    tagline: "60 FPS Java Swing rhythm-defense game · MVP & JUnit 5",
    summary:
      "2D rhythm survival game running at 800×600 @ 60 FPS where enemy attacks fuel your guitar ammo, structured in pure MVP architecture with MySQL/JDBC scores and JUnit 5 tests.",
    category: "Games & Creative",
    previewKind: "game",
    role: "Java Developer",
    period: "Dec 2025 — Nov 2026",
    status: "Completed",
    featured: false,
    tech: ["Java", "Swing GUI", "MySQL", "JDBC", "JUnit 5", "MVP Pattern"],
    repoUrl: "https://github.com/ZharfanFw/riff-or-die",
    challenge:
      "Building responsive **60 FPS** game loops, audio blending, and database scoring in **Java Swing** quickly tangles logic and UI without disciplined separation.",
    architecture:
      "Refactored strictly around pure **Model-View-Presenter (MVP)** separation, pairing an **800×600 @ 60 FPS** Swing loop with **MySQL/JDBC** leaderboards and a **JUnit 5** unit test suite.",
    highlights: [
      "Refactored into pure **MVP architecture** isolating combat rules, presenters, and **Java Swing** rendering.",
      "Added **JUnit 5** test suite verifying core mechanics independently of the GUI frame.",
      "Persists player scores and rankings in **MySQL** via **JDBC**.",
    ],
    outcomes: [
      "Strengthened OOP architecture discipline, automated testing, and real-time loop management in **Java**.",
    ],
  },
];

export function getFeaturedSystem(): SystemEntry {
  return systems.find((s) => s.featured) ?? systems[0];
}

export function getArchiveSystems(): SystemEntry[] {
  return systems.filter((s) => !s.featured);
}

export function getSystemBySlug(slug: string): SystemEntry | undefined {
  return systems.find((s) => s.slug === slug);
}

export function getAdjacentSystems(slug: string): {
  prev: SystemEntry | null;
  next: SystemEntry | null;
} {
  const index = systems.findIndex((s) => s.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? systems[index - 1] : null,
    next: index < systems.length - 1 ? systems[index + 1] : null,
  };
}

export function filterSystemsByCategory(
  category: "All" | SystemCategory
): SystemEntry[] {
  if (category === "All") return systems;
  return systems.filter((s) => s.category === category);
}
