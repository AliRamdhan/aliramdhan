/**
 * All site content lives here. Edit this file to update the portfolio.
 *
 * NOTE: Everything below is PLACEHOLDER content — replace it with your own
 * role, projects, experience, numbers and links before sharing the site.
 */
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import {
  SiDocker,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGo,
  SiGraphql,
  SiJest,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVitest,
  SiVuedotjs,
} from "react-icons/si";

export const site = {
  url: "https://aliramdhan.github.io",
  title: "Ali Ramdhan — Fullstack Engineer",
  description:
    "Portfolio of Ali Ramdhan, a fullstack engineer building fast, reliable web products from database to pixel.",
};

export const profile = {
  name: "Ali Ramdhan",
  shortName: "ali",
  role: "Fullstack Engineer",
  focus: ["Web Apps", "APIs", "Interactive UI"],
  headline: "I build web products that feel fast, look sharp, and stay reliable.",
  intro:
    "From database schema to the last micro-interaction, I turn fuzzy ideas into shipped software — with clean code, solid tests, and a soft spot for motion and 3D.",
  location: "Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  available: true,
  email: "hello@example.com",
  /** Leave empty to hide the "Résumé" button. Put the PDF in /public and use e.g. "/resume.pdf". */
  resumeUrl: "",
};

export type Social = { label: string; href: string; icon: IconType };

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/AliRamdhan", icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, icon: LuMail },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a fullstack engineer who enjoys owning a feature end to end — talking to users, shaping the data model, writing the API, and polishing the interface until it feels effortless.",
    "Lately I've been exploring how motion and real-time 3D can make interfaces more delightful without hurting performance or accessibility.",
  ],
  stats: [
    { value: 4, suffix: "+", label: "Years building for the web" },
    { value: 25, suffix: "+", label: "Projects shipped" },
    { value: 120, suffix: "+", label: "API endpoints designed" },
    { value: 40, suffix: "%", label: "Avg. load-time cut on rewrites" },
  ],
};

export const marquee = [
  "Clean code",
  "Fast interfaces",
  "Reliable APIs",
  "Thoughtful motion",
  "Accessible by default",
  "Shipped, not just built",
];

export type Project = {
  title: string;
  year: number;
  category: "Web App" | "Backend" | "Open Source";
  summary: string;
  tags: string[];
  repo?: string;
  live?: string;
  /** Two oklch/hex colors used to paint the card cover. */
  cover: [string, string];
};

export const projectCategories = ["All", "Web App", "Backend", "Open Source"] as const;

export const projects: Project[] = [
  {
    title: "Orbit Analytics",
    year: 2026,
    category: "Web App",
    summary:
      "Real-time product analytics dashboard with live charts, saved views and role-based sharing for teams.",
    tags: ["Next.js", "Go", "PostgreSQL", "WebSockets"],
    repo: "https://github.com/AliRamdhan",
    cover: ["oklch(55% 0.25 295)", "oklch(70% 0.15 215)"],
  },
  {
    title: "Kasir Cloud",
    year: 2025,
    category: "Web App",
    summary:
      "Point-of-sale SaaS for small shops: offline-first checkout, inventory sync and daily sales reports.",
    tags: ["Laravel", "Vue", "MySQL", "PWA"],
    repo: "https://github.com/AliRamdhan",
    cover: ["oklch(65% 0.2 345)", "oklch(60% 0.22 295)"],
  },
  {
    title: "Trackr API",
    year: 2025,
    category: "Backend",
    summary:
      "Shipment-tracking API with webhooks, rate limiting and an audit trail, serving thousands of events per minute.",
    tags: ["NestJS", "Redis", "Docker", "OpenAPI"],
    repo: "https://github.com/AliRamdhan",
    cover: ["oklch(60% 0.15 200)", "oklch(45% 0.12 260)"],
  },
  {
    title: "Nebula UI",
    year: 2024,
    category: "Open Source",
    summary:
      "Themeable React component kit with design tokens, dark mode and full keyboard support.",
    tags: ["React", "TypeScript", "Tailwind", "Storybook"],
    repo: "https://github.com/AliRamdhan",
    cover: ["oklch(75% 0.14 180)", "oklch(55% 0.2 280)"],
  },
  {
    title: "Ledger Sync",
    year: 2024,
    category: "Backend",
    summary:
      "Background worker that reconciles payment-gateway reports with internal ledgers and flags mismatches.",
    tags: ["Go", "PostgreSQL", "Cron", "gRPC"],
    repo: "https://github.com/AliRamdhan",
    cover: ["oklch(70% 0.17 85)", "oklch(55% 0.2 30)"],
  },
  {
    title: "This Portfolio",
    year: 2026,
    category: "Open Source",
    summary:
      "The site you're on: a statically exported Next.js app with a custom Three.js particle shader and Motion animations.",
    tags: ["Next.js", "Three.js", "Motion", "daisyUI"],
    repo: "https://github.com/AliRamdhan/AliRamdhan.github.io",
    live: "https://aliramdhan.github.io",
    cover: ["oklch(50% 0.25 290)", "oklch(78% 0.14 205)"],
  },
];

export type StackItem = { name: string; icon: IconType };
export type StackGroup = { title: string; blurb: string; items: StackItem[] };

export const stack: StackGroup[] = [
  {
    title: "Languages",
    blurb: "What I think in.",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Go", icon: SiGo },
      { name: "PHP", icon: SiPhp },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    title: "Frontend",
    blurb: "Interfaces that feel alive.",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vue", icon: SiVuedotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Motion", icon: SiFramer },
      { name: "Three.js", icon: SiThreedotjs },
    ],
  },
  {
    title: "Backend & Data",
    blurb: "APIs and storage that hold up.",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Laravel", icon: SiLaravel },
      { name: "GraphQL", icon: SiGraphql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Redis", icon: SiRedis },
      { name: "Prisma", icon: SiPrisma },
    ],
  },
  {
    title: "DevOps & Tooling",
    blurb: "Shipping, safely and often.",
    items: [
      { name: "Docker", icon: SiDocker },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Linux", icon: SiLinux },
      { name: "Nginx", icon: SiNginx },
      { name: "Git", icon: SiGit },
    ],
  },
  {
    title: "Quality & Design",
    blurb: "Confidence before every deploy.",
    items: [
      { name: "Vitest", icon: SiVitest },
      { name: "Jest", icon: SiJest },
      { name: "Postman", icon: SiPostman },
      { name: "Figma", icon: SiFigma },
    ],
  },
];

/** Shown in the scrolling band under the hero. */
export const marqueeTech: StackItem[] = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Go", icon: SiGo },
  { name: "Laravel", icon: SiLaravel },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Redis", icon: SiRedis },
  { name: "Docker", icon: SiDocker },
  { name: "Three.js", icon: SiThreedotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];

export type Role = {
  period: string;
  title: string;
  company: string;
  location: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    period: "2024 — Present",
    title: "Fullstack Engineer",
    company: "Acme Labs",
    location: "Remote",
    highlights: [
      "Lead development of the customer dashboard used by 10k+ monthly users.",
      "Cut median page load from 3.1s to 1.4s by moving heavy views to streaming and edge caching.",
      "Introduced typed API contracts and CI checks that halved production regressions.",
    ],
  },
  {
    period: "2022 — 2024",
    title: "Backend Developer",
    company: "Northwind Studio",
    location: "Jakarta, Indonesia",
    highlights: [
      "Designed REST and GraphQL APIs for e-commerce and logistics clients.",
      "Built a queue-based notification service handling 1M+ messages per day.",
      "Mentored two junior developers through code reviews and pairing.",
    ],
  },
  {
    period: "2021 — 2022",
    title: "Freelance Web Developer",
    company: "Self-employed",
    location: "Indonesia",
    highlights: [
      "Delivered 10+ websites and internal tools for local businesses.",
      "Handled everything from requirements and design to deployment and support.",
    ],
  },
  {
    period: "2017 — 2021",
    title: "B.Sc. Informatics",
    company: "University (placeholder)",
    location: "Indonesia",
    highlights: ["Final project: a real-time attendance system using QR codes and WebSockets."],
  },
];

export const approach = [
  {
    title: "Understand first",
    body: "I start with the people and the problem, not the stack. Clear goals make every later decision easier.",
  },
  {
    title: "Ship small, ship often",
    body: "Thin vertical slices, feature flags and CI keep momentum high and risk low — feedback beats guesswork.",
  },
  {
    title: "Own it end to end",
    body: "Schema, API, UI, tests, monitoring. I care about how it runs in production, not just how it demos.",
  },
];
