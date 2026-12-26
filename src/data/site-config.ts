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
  period: string;
  description: string;
  gpa?: string;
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
    "Portfolio of Zharfan Faza Wibawa (ZharfanFw). Computer Science undergraduate at UPI building production POS infrastructure, self-hosted apps, and reliable full-stack systems.",
  eyebrow: "Software Engineer · Backend & Full-Stack",
  heroSummary:
    "Building reliable backend services, relational data models, and self-hosted production infrastructure — paired with crisp web interfaces in Next.js.",
  availabilityStatus: "Open for Opportunities",
  location: "Bandung, Indonesia",
  timeZone: "Asia/Jakarta",
  email: "zharfanfw.dev@gmail.com",
  githubUrl: "https://github.com/ZharfanFw",
  linkedinUrl: "https://linkedin.com/in/zharfanfw",
  cvUrl: null,
};

export const engineeringParameters: EngineeringParameter[] = [
  {
    name: "API & Backend Design",
    focus: "Hono · Fastify · Node.js",
    level: 6,
    maxLevel: 6,
    tier: "Core",
  },
  {
    name: "Data & Schema Integrity",
    focus: "PostgreSQL · SQLite · Drizzle",
    level: 5,
    maxLevel: 6,
    tier: "Strong",
  },
  {
    name: "Linux & Self-Hosted Ops",
    focus: "Docker · Reverse Proxy · LAN",
    level: 5,
    maxLevel: 6,
    tier: "Strong",
  },
  {
    name: "Frontend & App Craft",
    focus: "Next.js · React · Vue · PWA",
    level: 4,
    maxLevel: 6,
    tier: "Solid",
  },
];

export const educationData: EducationEntry[] = [
  {
    institution: "Universitas Pendidikan Indonesia",
    degree: "Bachelor of Computer Science",
    period: "2024 — Present",
    description:
      "Coursework and project focus across database systems, software architecture, algorithms, and backend engineering.",
    gpa: "GPA 3.47 / 4.00",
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
    context: "Family Business · Production",
    role: "Full Stack Engineer & DevOps",
    period: "May 2026 — Present",
    description:
      "Designed, shipped, and operate the live Point of Sale and operations platform powering daily coffee shop orders on self-hosted Linux infrastructure.",
    highlights: [
      "Provisioned an on-premise Linux home server running PostgreSQL, backend APIs, Docker containers, and local LAN routing with automatic service recovery.",
      "Migrated the modular REST API from Elysia to Hono so the runtime works reliably across home-server CPU architectures without sacrificing TypeScript ergonomics.",
      "Modeled immutable order-item snapshots in PostgreSQL with Drizzle ORM so future menu or price edits never alter historical bookkeeping.",
      "Built a standalone PWA tablet POS in Next.js with a dual-phase kitchen/customer workflow and CSS Print API thermal receipt dispatch.",
      "Shipped an operations dashboard with custom SVG analytics tracking revenue trends, peak hours, and menu profitability.",
    ],
    stack: ["Hono", "PostgreSQL", "Drizzle ORM", "Next.js", "PWA", "Docker", "Linux"],
  },
];

export const flagshipPillars: ArchitecturePillar[] = [
  {
    title: "Order Snapshot Integrity",
    badge: "PostgreSQL & Drizzle",
    problem:
      "Master-table references alone cause historical reports to drift whenever menu item names or prices change later.",
    solution:
      "Captured immutable line-item snapshots (item name, unit price, and subtotal) inside each order transaction at checkout time.",
    impact: "Audit-ready historical sales records resilient to ongoing menu updates.",
  },
  {
    title: "Zero-Driver Thermal Receipts",
    badge: "Web Print API",
    problem:
      "Proprietary printer drivers across mixed cafe tablets break frequently after OS updates and complicate device replacement.",
    solution:
      "Engineered 58mm/80mm @media print stylesheets with automatic kitchen-slip and customer-receipt splitting straight from the browser.",
    impact: "Plug-and-play tablet printing with near-instant dispatch and zero driver maintenance.",
  },
  {
    title: "Runtime Portability: Elysia to Hono",
    badge: "Backend & Infra",
    problem:
      "The initial Elysia/Bun prototype ran into CPU compatibility constraints on the cafe's on-premise home server hardware.",
    solution:
      "Refactored routing onto Hono's web-standard API so the service runs predictably inside Docker on standard Node.js environments.",
    impact: "Hardware-agnostic, low-latency local LAN API stability for daily cafe operations.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    summary: "Daily backend, web, game scripting, and plugin languages.",
    items: ["TypeScript", "JavaScript", "SQL", "Java", "GDScript", "Luau"],
  },
  {
    category: "Backend & Data",
    summary: "APIs, ORMs, validation, auth, and relational persistence.",
    items: [
      "Hono",
      "Elysia",
      "Fastify",
      "Node.js",
      "Drizzle ORM",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Zod",
      "JWT / bcrypt",
    ],
  },
  {
    category: "Frontend & Mobile",
    summary: "Responsive web interfaces, mobile clients, and standalone PWAs.",
    items: [
      "Next.js",
      "React",
      "Vue.js",
      "React Native",
      "Tailwind CSS",
      "PWA",
      "Swing GUI",
    ],
  },
  {
    category: "Infra, Testing & Creative",
    summary: "Self-hosted deployment, automated tests, and interactive tooling.",
    items: [
      "Docker",
      "Linux",
      "Git",
      "Supabase",
      "Vitest",
      "JUnit 5",
      "Godot 4",
      "Aseprite",
    ],
  },
];
