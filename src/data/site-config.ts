export interface SiteConfig {
  name: string;
  shortName: string;
  handle: string;
  title: string;
  description: string;
  eyebrow: string;
  heroSummary: string;
  availabilityStatus: string;
  location: string;
  timeZone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** Set to "/cv.pdf" after placing the PDF at public/cv.pdf. */
  cvUrl: string | null;
}

export interface EngineeringParameter {
  name: string;
  focus: string;
  level: number;
  maxLevel: number;
  tier: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  track?: string;
  period: string;
  description: string;
  gpa?: string;
  coursework?: string;
}

export interface ExperienceEntry {
  company: string;
  context: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface ArchitecturePillar {
  title: string;
  badge: string;
  problem: string;
  solution: string;
  impact: string;
}

export const siteConfig: SiteConfig = {
  name: "Zharfan Faza Wibawa",
  shortName: "Zharfan",
  handle: "ZharfanFw",
  title: "ZharfanFw — Backend & Full-Stack Software Engineer",
  description:
    "Portfolio of Zharfan Faza Wibawa (ZharfanFw). Computer Science undergraduate at UPI building production POS infrastructure, security-hardened APIs, and CI/CD pipelines.",
  eyebrow: "Software Engineer · Backend & DevOps",
  heroSummary:
    "Building production backend APIs, transactional SQL schemas, and self-hosted Docker infrastructure — complete with GitHub Actions CI/CD and Next.js interfaces.",
  availabilityStatus: "Open for Opportunities",
  location: "Bandung, Indonesia",
  timeZone: "Asia/Jakarta",
  email: "zharfanfw.dev@gmail.com",
  githubUrl: "https://github.com/ZharfanFw",
  linkedinUrl: "https://linkedin.com/in/zharfanfw",
  cvUrl: "/cv.pdf",
};

export const engineeringParameters: EngineeringParameter[] = [
  {
    name: "API & Backend Design",
    focus: "Hono · Fastify 5 · Express 4 · Node 22",
    level: 6,
    maxLevel: 6,
    tier: "Core",
  },
  {
    name: "Data & Security",
    focus: "PG 16 · RLS · FOR UPDATE · SQLite WAL",
    level: 5,
    maxLevel: 6,
    tier: "Strong",
  },
  {
    name: "DevOps & Self-Hosting",
    focus: "Docker · GHCR · Caddy · Tailscale",
    level: 5,
    maxLevel: 6,
    tier: "Strong",
  },
  {
    name: "Frontend & Testing",
    focus: "Next.js 16 · Vue · Vitest · CI Gates",
    level: 4,
    maxLevel: 6,
    tier: "Solid",
  },
];

export const educationData: EducationEntry[] = [
  {
    institution: "Universitas Pendidikan Indonesia",
    degree: "Bachelor of Computer Science",
    track: "Game Development Track",
    period: "Sep 2024 — Present",
    description:
      "Focusing on **Operating Systems**, **Database Systems**, **Cloud Computing**, **Information Security**, and **Software Testing**.",
    gpa: "GPA 3.58 / 4.00",
  },
  {
    institution: "SMA Negeri 24 Bandung",
    degree: "Mathematics and Science",
    period: "2021 — 2024",
    description:
      "Built foundations in analytical problem solving, mathematics, and computing prior to entering Computer Science.",
  },
];

export const experienceData: ExperienceEntry[] = [
  {
    company: "Wargi Kopi",
    context: "Freelance · Production",
    role: "Full Stack Developer",
    period: "May 2026 — Present",
    description:
      "Architected, shipped, and self-host the live cafe ecosystem powering daily operations inside a **Turborepo** monorepo on personal **Linux** infrastructure.",
    highlights: [
      "Built a **Turborepo** monorepo powering **3 Next.js apps** (pos, pos-event, dashboard) and a modular **Hono** REST API (migrated from **Elysia**) with **69 endpoints** across **7 domain modules**, **Zod** validation, **bcryptjs**, and **JWT httpOnly cookie RBAC** (admin, kasir).",
      "Designed a **21-table PostgreSQL 16** schema with **Drizzle ORM** using **integer IDR** pricing and an immutable order-item/modifier snapshot pattern so historical revenue and cost records stay accurate after menu price changes.",
      "Automated **CI/CD** with **GitHub Actions** running `tsc --noEmit` checks before building and pushing a **4-service Docker matrix** (api, pos, pos-event, dashboard) to **GHCR** via **Buildx**.",
      "Self-hosted the **5-container Docker Compose** stack behind **Caddy**, **Tailscale VPN**, and **Pi-hole DNS**, handling live outage recovery and automated `pg_dump | gzip` backups with **60-day retention** (**Bash**).",
    ],
    stack: [
      "Turborepo",
      "Hono",
      "Next.js",
      "PostgreSQL 16",
      "Drizzle ORM",
      "Docker",
      "GHCR",
      "Caddy",
      "Tailscale",
      "Pi-hole",
    ],
  },
];

export const flagshipPillars: ArchitecturePillar[] = [
  {
    title: "21-Table Snapshot Schema",
    badge: "PostgreSQL 16 & Drizzle",
    problem:
      "Master-table joins alone cause historical revenue and cost reports to drift whenever menu names, modifiers, or prices change.",
    solution:
      "Designed a **21-table PostgreSQL 16** schema using **integer IDR** pricing and immutable **order-item & modifier snapshots** committed inside checkout transactions.",
    impact: "Audit-ready sales and COGS records resilient to ongoing menu edits.",
  },
  {
    title: "69-Endpoint Monorepo API",
    badge: "Turborepo · Hono · RBAC",
    problem:
      "The initial **Elysia/Bun** prototype hit CPU compatibility issues on home-server hardware while multiple apps needed shared auth and types.",
    solution:
      "Built a **Turborepo** monorepo uniting **3 Next.js apps** (pos, pos-event, dashboard) and a **Hono** REST API with **69 endpoints** across **7 domain modules**, **Zod**, and **JWT httpOnly RBAC**.",
    impact: "Portable Node.js runtime serving role-scoped admin and cashier workflows.",
  },
  {
    title: "Automated CI/CD & Self-Hosting",
    badge: "Docker · GHCR · Caddy",
    problem:
      "Manual server builds slow down production fixes, and losing local database state during power cuts risks daily bookkeeping.",
    solution:
      "Wired **GitHub Actions** + **Buildx** to push a **4-service Docker matrix** to **GHCR**, running a **5-container Compose** stack behind **Caddy**, **Tailscale**, and **Pi-hole** with **Bash** `pg_dump | gzip` backups.",
    impact: "Zero-hassle updates, secure remote ops, and **60-day backup retention**.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    summary: "Daily backend, web, scripting, game, and plugin languages.",
    items: ["TypeScript", "JavaScript", "SQL", "Bash", "Python", "Java", "GDScript", "Luau"],
  },
  {
    category: "Backend & APIs",
    summary: "Modular monorepos, REST APIs, schema validation, and auth.",
    items: [
      "Hono",
      "Elysia",
      "Fastify 5",
      "Express 4",
      "Node.js 22",
      "Turborepo",
      "REST APIs",
      "Zod",
      "JWT (httpOnly)",
      "RBAC",
      "Drizzle ORM",
    ],
  },
  {
    category: "Databases & Security",
    summary: "Transactional SQL modeling, isolation, row locking, and backups.",
    items: [
      "PostgreSQL 16",
      "Supabase (RLS)",
      "MySQL 8 / MariaDB",
      "SQLite (WAL)",
      "better-sqlite3",
      "FOR UPDATE Locking",
      "pg_dump Backups",
    ],
  },
  {
    category: "DevOps, Testing & Frontend",
    summary: "Multi-arch CI/CD, self-hosted networking, automated tests, and UIs.",
    items: [
      "Docker & Compose",
      "Multi-Arch Builds",
      "GitHub Actions",
      "GHCR",
      "Caddy",
      "Tailscale",
      "Pi-hole",
      "Linux (Arch)",
      "Vitest",
      "JUnit 5",
      "Next.js 16",
      "Vue.js",
      "React Native",
      "Godot 4",
    ],
  },
];
