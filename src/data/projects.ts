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
    tagline: "Self-hosted cafe POS, kitchen routing & analytics",
    summary:
      "Production Point of Sale and operations platform powering daily cafe orders on an on-premise Linux home server with Hono, PostgreSQL, and Next.js PWA.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Full Stack Engineer & DevOps",
    period: "May 2026 — Present",
    status: "Live in Production",
    featured: true,
    tech: ["Hono", "PostgreSQL", "Drizzle ORM", "Next.js", "PWA", "Docker", "Linux"],
    challenge:
      "Running a busy family-owned coffee shop with manual notes or generic SaaS POS apps created bookkeeping drift after menu edits, brittle tablet printer setup, and unwanted dependence on external internet uptime.",
    architecture:
      "A modular monolith deployed via Docker and a reverse proxy on an on-premise Linux server. Cashier tablets install a standalone Next.js PWA communicating over local LAN to a Hono REST API backed by PostgreSQL 16 and Drizzle ORM, dispatching dual-phase kitchen and customer thermal receipts via CSS Print API.",
    highlights: [
      "Immutable order-item snapshots keep historical revenue and reports intact through any menu or price edit.",
      "Migrated backend routing from Elysia/Bun to Hono/Node.js to ensure reliable execution on home-server CPU architectures.",
      "Zero-driver 58mm/80mm thermal slip printing using tailored @media print stylesheets directly from cafe tablets.",
      "Dual-phase checkout workflow separating unpaid kitchen prep slips from finalized customer receipts.",
      "Custom SVG admin analytics highlighting revenue trends, peak hours, and menu profitability.",
    ],
    outcomes: [
      "Actively runs real-world daily operations on local self-hosted infrastructure with automated container restarts.",
      "Eliminated retroactive reporting corruption through snapshot-first relational modeling.",
      "Next improvements: scheduled automated off-site database backups and lightweight uptime alerting.",
    ],
    codeSnippet: {
      label: "Order Snapshot Pattern (Drizzle ORM · PostgreSQL)",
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
    tagline: "Japanese study & SRS platform for JLPT, JFT & SSW",
    summary:
      "Work-in-progress Japanese learning platform covering JLPT, JFT, and SSW tracks with structured units, active SRS review, mock exams, Focus Mode, and automated CI checks.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Creator & Full-Stack Engineer",
    period: "Dec 2026 — Present",
    status: "Work in Progress",
    featured: false,
    tech: ["Next.js", "React", "TypeScript", "Zod", "Vitest", "Supabase"],
    repoUrl: "https://github.com/ZharfanFw/hibi",
    challenge:
      "Japanese exam prep spans multiple tracks (JLPT, JFT, and SSW) with fragmented resources. Building a multi-track curriculum safely requires strict schema validation so malformed lessons or broken routes never slip into production.",
    architecture:
      "Built on Next.js 16, React 19, and TypeScript with centralized track descriptors, Zod-validated content bundles, a prebuild search-index generator, Vitest unit tests, and automated E2E/visual verification scripts running ahead of deployment.",
    highlights: [
      "Multi-track curriculum architecture designed around JLPT, JFT, and SSW tracks with centralized routing.",
      "Active SRS review and mock-exam Focus Mode built into a calm sidebar shell.",
      "Automated prebuild content validator, search-index builder, Vitest suite, and E2E visual audit scripts.",
    ],
    outcomes: [
      "Currently in active development and nearing initial deployment across core tracks (starting with N4 Stage 1).",
      "Demonstrates strong engineering hygiene: coding standards, schema guardrails, and CI checks baked in early.",
    ],
  },
  {
    slug: "homevault",
    numeral: "II",
    arcanaName: "the priestess",
    name: "HomeVault",
    tagline: "Self-hosted family finance tracker & iOS PWA",
    summary:
      "Lightweight, multi-user personal and family finance tracker designed for Docker home servers and iOS standalone PWA usage with fast thumb-friendly logging.",
    category: "Full-Stack",
    previewKind: "mobile",
    role: "Creator & Full-Stack Engineer",
    period: "Aug 2026 — Oct 2026",
    status: "Self-Hosted · Completed",
    featured: false,
    tech: ["Next.js", "TypeScript", "Drizzle ORM", "SQLite", "Docker", "PWA"],
    repoUrl: "https://github.com/ZharfanFw/homevault",
    challenge:
      "Tracking household spending across multiple family members on a home server demands strict per-user data isolation, quick mobile logging under ten seconds, and zero heavy external database overhead.",
    architecture:
      "A containerized Next.js application powered by Drizzle ORM over SQLite (better-sqlite3) with bcryptjs password hashing, jose JWT sessions (90-day persistence), and safe-area-aware iOS PWA layouts styled in a calm Nord palette.",
    highlights: [
      "Multi-user isolated wallets, balances, and transaction histories with dynamic balance adjustments.",
      "Thumb-friendly bottom-sheet quick logging with amount shortcuts (+10k, +50k, +100k, 000).",
      "Date-navigated daily expense breakdowns, calendar picker modal, and Docker Compose home-server deployment.",
    ],
    outcomes: [
      "Delivers private, lightweight family finance tracking without recurring SaaS subscriptions or external cloud lock-in.",
      "Next improvements: optional CSV export/import and scheduled SQLite snapshot backups.",
    ],
  },
  {
    slug: "haluan",
    numeral: "III",
    arcanaName: "the empress",
    name: "Haluan",
    tagline: "Ultra-light self-hosted career application tracker",
    summary:
      "Distraction-free job application tracker tuned for vintage home servers (<50MB RAM) with anti-fatigue quick add, dual Kanban/Table views, Docker, and native tests.",
    category: "Full-Stack",
    previewKind: "browser",
    role: "Creator & Full-Stack Engineer",
    period: "Nov 2026",
    status: "Self-Hosted · Completed",
    featured: false,
    tech: ["TypeScript", "Node.js", "SQLite", "Docker", "REST APIs"],
    repoUrl: "https://github.com/ZharfanFw/haluan",
    challenge:
      "Marathon job hunting gets exhausting when tracking spreadsheets or bloated SaaS CRMs demand too many fields and heavy server resources just to log one application.",
    architecture:
      "A modular client/server/shared TypeScript workspace packaged in a slim Docker container (node:22-slim) with file-backed SQLite persistence (haluan.db), hardened server routes, and a native test suite tuned to run cleanly under 50MB RAM.",
    highlights: [
      "Anti-fatigue quick-add requiring only Company and Role so logging takes seconds.",
      "Dual Kanban Board and sortable Table View with one-click stage advancement and pipeline stats.",
      "Tuned Docker image (node:22-slim) verified for constrained home-server hardware like a ThinkPad X200.",
    ],
    outcomes: [
      "Shipped complete with SPEC.md, architecture docs, modularized server/client boundaries, and automated tests.",
      "Proves pragmatic resource-constrained engineering over over-engineered infrastructure.",
    ],
  },
  {
    slug: "the-lethe-protocol",
    numeral: "IV",
    arcanaName: "the emperor",
    name: "The Lethe Protocol",
    tagline: "Cyberpunk Noir Nusantara detective game in Godot 4",
    summary:
      "Narrative-driven top-down detective and puzzle adventure (Concord 2084) built in Godot 4.7.2 with 5 chapters, Aseprite pixel art, headless tests, and technical docs.",
    category: "Games & Creative",
    previewKind: "game",
    role: "Game & Systems Developer",
    period: "Nov 2026 — Dec 2026",
    status: "Completed · Capstone",
    featured: false,
    tech: ["Godot 4", "GDScript", "Aseprite", "Twine", "UML"],
    repoUrl: "https://github.com/ZharfanFw/the-lethe-protocol",
    challenge:
      "Coordinating a 5-chapter branching detective narrative, evidence inventory logic, custom cutscenes, and pixel-art assets required strict tooling and documentation so the game stayed maintainable and lightweight.",
    architecture:
      "Structured in Godot 4.7.2 with separated scenes, dialogue/evidence data modules, Detective Notebook and item systems, headless automated test harnesses, raw .aseprite sources, and custom asset compression scripts.",
    highlights: [
      "5-chapter narrative synced with a Twine script, interactive NPC dialogue, and evidence inspection.",
      "Custom asset compression pipeline documented alongside formal UML diagrams and speaker notes.",
      "Includes headless Godot tests, formal capstone technical report, and JATIKOM publication draft.",
    ],
    outcomes: [
      "Shipped as a complete, well-documented 5-chapter game project spanning engineering, tooling, and narrative craft.",
    ],
  },
  {
    slug: "daybar",
    numeral: "V",
    arcanaName: "the hierophant",
    name: "Daybar",
    tagline: "Local-first activity tracker plugin for Noctalia Shell",
    summary:
      "Zero-dependency Luau plugin for Noctalia Shell v5+ tracking daily study and work sessions from the top bar with a native stacked bar chart and restart-safe storage.",
    category: "Systems & Plugins",
    previewKind: "plugin",
    role: "Plugin Author",
    period: "Dec 2026",
    status: "Completed · Open Source",
    featured: false,
    tech: ["Luau", "Noctalia API", "TOML", "Local-First"],
    repoUrl: "https://github.com/ZharfanFw/daybar",
    challenge:
      "Desktop bar trackers often stutter with heavy SVG redraws or lose session state across shell restarts. The plugin also had to satisfy strict community-plugin manifest and color-role rules.",
    architecture:
      "Built natively in Luau against Noctalia Shell plugin_api v43 with keyed panel rows to eliminate reconciler glyph reuse bugs, manual time entry controls, translations, and zero external dependencies.",
    highlights: [
      "100% native stacked bar chart with zero SVG redraw flicker and restart-safe local storage.",
      "Keyed UI rows and buttons preventing reconciler glyph reuse artifacts during live updates.",
      "Passes Noctalia community-plugins manifest, README, thumbnail, and semantic color-role checks.",
    ],
    outcomes: [
      "Demonstrates crisp low-level UI engineering and cross-ecosystem versatility outside standard web frameworks.",
    ],
  },
  {
    slug: "kailku",
    numeral: "VI",
    arcanaName: "the lovers",
    name: "KailKu Booking",
    tagline: "Unified web & mobile fishing reservation platform",
    summary:
      "Dual web and mobile platform for pond seat reservations, gear rentals, and multi-method payment simulation backed by one Fastify 5 REST API and MySQL.",
    category: "Full-Stack",
    previewKind: "mobile",
    role: "Backend & Full-Stack Developer",
    period: "Oct 2025 — Jan 2026",
    status: "Completed",
    featured: false,
    tech: ["Fastify", "MySQL", "Vue.js", "React Native", "JWT", "REST APIs"],
    repoUrl: "https://github.com/ZharfanFw/kailku",
    challenge:
      "Supporting both web customers/admins and mobile anglers risked duplicating booking rules, pricing logic, and payment workflows across separate backends.",
    architecture:
      "A single Fastify 5 REST server with JWT authentication and bcrypt password hashing exposes seat availability, gear rentals, reviews, and payment simulation against a shared MySQL/MariaDB schema consumed by Vue 3 (web) and React Native/Expo (mobile).",
    highlights: [
      "Unified reservation, equipment rental, and multi-method payment workflows under one Fastify API contract.",
      "Shared relational MySQL schema preventing conflicting bookings across web and mobile clients.",
      "Companion mobile repository (kailku-mobile) built in React Native & Expo against the same backend.",
    ],
    outcomes: [
      "Proved clean multi-client API consistency separating backend domain rules from web and mobile UIs.",
    ],
  },
  {
    slug: "riff-or-die",
    numeral: "VII",
    arcanaName: "the chariot",
    name: "Riff or Die",
    tagline: "2D Java Swing rhythm-defense game with MVP & JUnit 5",
    summary:
      "Rhythm-themed survival game running at 60 FPS where enemy attacks fuel your guitar ammo, refactored into pure MVP architecture with MySQL/JDBC scores and JUnit 5 tests.",
    category: "Games & Creative",
    previewKind: "game",
    role: "Java Developer",
    period: "Dec 2025 — Nov 2026",
    status: "Completed",
    featured: false,
    tech: ["Java", "Swing GUI", "MySQL", "JUnit 5", "MVP Pattern"],
    repoUrl: "https://github.com/ZharfanFw/riff-or-die",
    challenge:
      "Building responsive 60 FPS game loops, audio blending, and database persistence inside Java Swing quickly tangles rendering, input handling, and business logic without strict separation.",
    architecture:
      "Structured strictly around Model-View-Presenter (MVP) separation, pairing an 800×600 Swing render loop with JDBC-backed MySQL score persistence and a dedicated JUnit 5 test suite.",
    highlights: [
      "Refactored into pure MVP architecture separating combat rules, presenters, and Swing rendering.",
      "Added JUnit 5 unit test suite verifying core mechanics independently of the GUI frame.",
      "Persists player scores and rankings in MySQL via JDBC.",
    ],
    outcomes: [
      "Strengthened object-oriented design discipline, testability, and real-time loop management in Java.",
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
