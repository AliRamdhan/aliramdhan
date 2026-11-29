/**
 * All site content lives here (sourced from the CV). Edit this file to update the portfolio.
 * The phone number is intentionally left out of the public site.
 */
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import {
  SiAngular,
  SiBitbucket,
  SiBootstrap,
  SiClaude,
  SiCloudflare,
  SiCss,
  SiCursor,
  SiDocker,
  SiDotnet,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiOpenjdk,
  SiPostgresql,
  SiReact,
  SiRust,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiWhatsapp,
} from "react-icons/si";

export const site = {
  url: "https://aliramdhan.github.io",
  title: "Farhan Ali Ramadhan — Full-stack Software Engineer",
  description:
    "Full-stack Software Engineer in Jakarta with 5+ years shipping production web platforms in B2B SaaS, HRIS and event tech, with AI at the core.",
};

export const profile = {
  name: "Farhan Ali Ramadhan",
  shortName: "ali",
  role: "Full-stack Software Engineer",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  available: true,
  email: "aliramdhan4551@gmail.com",
  summary:
    "Full-stack Software Engineer with 5+ years of experience shipping production web platforms in B2B SaaS, HRIS and event tech, with AI built into both the products and the way they ship. End-to-end feature delivery on an all-in-one business platform and an event and HR platform, from AI agentic workflows and AI omni chat to commerce, CRM and payroll.",
  strengths:
    "Strengths in AI agent and WhatsApp/Meta API integrations, query and page performance, and AI-assisted delivery with coding agents. Background in global, fast-paced teams across oil & gas, education and UMKM digitalization (including AI-integrated search), plus microservices-based systems.",
  languages: ["Indonesian (native)", "English (fluent)"],
  /** Leave empty to hide the résumé link. Put a PDF in /public and use e.g. "/resume.pdf". */
  resumeUrl: "",
};

export type Social = { label: string; handle: string; href: string; icon: IconType };

export const socials: Social[] = [
  { label: "Email", handle: profile.email, href: `mailto:${profile.email}`, icon: LuMail },
  {
    label: "LinkedIn",
    handle: "in/farhan-ali-ramadhan",
    href: "https://www.linkedin.com/in/farhan-ali-ramadhan-6857b9257",
    icon: FaLinkedinIn,
  },
  { label: "GitHub", handle: "@AliRamdhan", href: "https://github.com/AliRamdhan", icon: SiGithub },
];

export const stats = [
  { value: "5+", label: "Years shipping production platforms" },
  { value: "5,000+", label: "Commits & 100+ merged PRs on platforms" },
  { value: "65", label: "Live event sites patched in one fix" },
  { value: "1,000+", label: "Guests per WhatsApp campaign blast" },
];

export type Project = {
  title: string;
  year: string;
  org: string;
  kind: "Product" | "Mobile" | "Web" | "Enterprise" | "Competition";
  summary: string;
  highlights: string[];
  tags: string[];
  cover: [string, string];
};

export const projects: Project[] = [
  {
    title: "Renr AI",
    year: "2025—26",
    org: "PT Renr Teknologi Bangsa",
    kind: "Product",
    summary:
      "All-in-one business platform: workflow agent, channel, omni chat, commerce, CRM, finance, HR and CMS.",
    highlights: [
      "AI agent prompts and agentic workflows for client businesses; Real-time video calls on Cloudflare RealtimeKit.",
      "Core Planner: task search & sorting, kanban, Gantt and calendar views, custom fields with workflow automation.",
      "Commerce rental & manufacturing flows: rental duration, double-booking prevention, BOM, costing, WIP journals.",
      "1,000+ commits, security hardening across modules, and the v2 rewrite in Rust and Next.js.",
    ],
    tags: ["Kotlin", "Spring Boot", "Rust", "Next.js", "Cloudflare"],
    cover: ["oklch(55% 0.25 295)", "oklch(70% 0.15 215)"],
  },
  {
    title: "Celia AI",
    year: "2026",
    org: "PT Connectied Inovasi Digital",
    kind: "Product",
    summary:
      "Event and guest management with an AI agentic flow: omni chat, dynamic WhatsApp RSVP forms and campaign blasts.",
    highlights: [
      "AI agentic flow for omni chat and dynamic WhatsApp RSVP forms that automate guest communication.",
      "Campaign Blast via Qontak (BSP) and Meta Cloud API: manual & scheduled sends, retries, templates, delivery logs for 1,000+ guests per campaign.",
      "Request-metrics middleware to flag N+1 queries and slow requests; duplicate-API-call fix shipped to 65 live event sites.",
    ],
    tags: ["React", "Next.js", "AI Agent", "Meta Cloud API"],
    cover: ["oklch(65% 0.2 345)", "oklch(60% 0.22 295)"],
  },
  {
    title: "HRIS & Payroll",
    year: "2026",
    org: "PT Connectied Inovasi Digital",
    kind: "Product",
    summary: "Internal HRIS built end-to-end, moving HR and payroll off Google Sheets onto a .NET API.",
    highlights: [
      "Migrated from Google Sheets to an ASP.NET Core API with queue, logging and worker-scheduler.",
      "More accurate overtime and payroll calculations.",
    ],
    tags: ["ASP.NET Core", "C#", "React", "Background workers"],
    cover: ["oklch(62% 0.16 230)", "oklch(50% 0.18 270)"],
  },
  {
    title: "Company Profile",
    year: "2025",
    org: "Arvindo Indonesia",
    kind: "Web",
    summary: "Multilingual, fully responsive company profile website for Arvindo Indonesia.",
    highlights: [
      "Responsive UI/UX that presents the company cleanly on any device.",
      "Multilingual support so the site serves both local and international visitors.",
      "Kept security and performance up through unit testing, logging and CI/CD.",
    ],
    tags: ["Company Profile", "Responsive", "i18n", "CI/CD"],
    cover: ["oklch(66% 0.16 240)", "oklch(52% 0.2 285)"],
  },
  {
    title: "Toko Kecil AI",
    year: "2025",
    org: "Toko Kecil Project",
    kind: "Product",
    summary: "Business management platform for UMKM to handle inventory, products and sales data.",
    highlights: [
      "Mobile-friendly, usability-first design so small businesses can actually adopt it.",
      "AI-integrated search queries over products and sales.",
    ],
    tags: ["Next.js", "TypeScript", "AI search"],
    cover: ["oklch(75% 0.14 180)", "oklch(55% 0.2 280)"],
  },
  {
    title: "Realtime POS",
    year: "2025",
    org: "Laduny Computer",
    kind: "Web",
    summary: "Point-of-sale system with master data and real-time transaction processing.",
    highlights: [
      "Modules for products, categories and inventory.",
      "Receipt printing, low-stock notifications and report export.",
      "Designed for scale alongside cross-functional teams.",
    ],
    tags: ["Full-stack", "Real-time", "Reporting"],
    cover: ["oklch(70% 0.17 85)", "oklch(55% 0.2 30)"],
  },
  {
    title: "Internal System",
    year: "2024—25",
    org: "FPT Software",
    kind: "Enterprise",
    summary: "Java enterprise system for the oil & gas domain, rolled out across regional offices.",
    highlights: [
      "Deployed to multiple regional offices (Sumatra, Papua, Jakarta and more) with smooth integration.",
      "Designed scalable systems with cross-functional teams.",
      "Maintained security and performance through unit testing, logging and CI/CD.",
    ],
    tags: ["Java", "Spring Boot", "CI/CD"],
    cover: ["oklch(58% 0.18 25)", "oklch(45% 0.14 260)"],
  },
  {
    title: "Release Notes",
    year: "2023",
    org: "BetrBeta — Singapore",
    kind: "Product",
    summary: "Release notes manager that helps product teams publish updates and keep users informed of what's new.",
    highlights: [
      "Built responsive React.js UIs for writing, managing and publishing release updates.",
      "Refactored the legacy codebase, improving performance and load speed by roughly 10–20%.",
      "Improved state and data handling for a more maintainable, scalable front end.",
    ],
    tags: ["React", "JavaScript", "SaaS", "Refactoring"],
    cover: ["oklch(70% 0.18 320)", "oklch(55% 0.2 265)"],
  },
  {
    title: "Tanggap Lab",
    year: "2023",
    org: "Gemastik XVI — Finalist",
    kind: "Competition",
    summary: "National ICT competition finalist project with a resilient NoSQL data layer.",
    highlights: [
      "Designed the MongoDB architecture and built client-server features in React.js.",
    ],
    tags: ["React", "MongoDB", "JavaScript"],
    cover: ["oklch(68% 0.2 25)", "oklch(55% 0.22 330)"],
  },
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
    period: "Jan 2026 — Present",
    title: "Fullstack Developer",
    company: "PT Connectied Inovasi Digital",
    location: "Jakarta",
    highlights: [
      "Built an AI agentic flow for omni chat and dynamic WhatsApp RSVP forms to automate guest communication.",
      "Developed the internal HRIS end-to-end, migrating it from Google Sheets to a .NET API with queue, logging and worker-scheduler — making overtime and payroll calculations more accurate.",
      "Handled WhatsApp via BSP (Qontak Mekari) and direct Meta Cloud API: Campaign Blast with scheduled sends, retries, templates and delivery logs for 1,000+ guests per campaign.",
      "Added request-metrics middleware to flag N+1 queries and slow requests, patched a duplicate-API-call fix to 65 live event sites, and delivered 1,200+ commits and 100+ merged PRs across 6 repositories.",
    ],
  },
  {
    period: "Oct 2025 — Nov 2026",
    title: "Fullstack Developer",
    company: "PT Renr Teknologi Bangsa",
    location: "Jakarta",
    highlights: [
      "Maintained and developed features across all modules of Renr Omni: workflow agent, channel, omni chat, commerce, CRM, finance, HR and CMS.",
      "Set up AI agent prompts and agentic workflows for client businesses to automate daily operations.",
      "Built core Planner features: task search and sorting, kanban, Gantt and calendar views, custom fields with workflow automation.",
      "Built rental and manufacturing flows in Commerce and real-time video calls on Cloudflare RealtimeKit.",
      "Delivered 1,000+ commits, improved security across modules, and contributed to the v2 rewrite using Rust and Next.js.",
    ],
  },
  {
    period: "Jul 2025 — Sep 2025",
    title: "Web Developer",
    company: "Arvindo Indonesia",
    location: "Jakarta",
    highlights: [
      "Designed scalable systems with cross-functional teams.",
      "Optimized UI/UX with fully responsive design and multilingual support.",
      "Kept security and performance up through unit testing, logging and CI/CD.",
    ],
  },
  {
    period: "Jan 2025 — Jul 2025",
    title: "Fullstack Developer",
    company: "Laduny Computer & Toko Kecil Project",
    location: "Indonesia",
    highlights: [
      "Built a UMKM business management platform for inventory, products and sales, with AI-integrated search.",
      "Implemented POS master data, real-time transactions, receipt printing, low-stock alerts and report export.",
    ],
  },
  {
    period: "Apr 2024 — Apr 2025",
    title: "Java Developer",
    company: "FPT Software",
    location: "Jakarta",
    highlights: [
      "Designed scalable systems with cross-functional teams in the oil & gas domain.",
      "Deployed to multiple regional offices (Sumatra, Papua, Jakarta and more) with smooth integration.",
      "Maintained security and performance through unit testing, logging and CI/CD.",
    ],
  },
  {
    period: "Jan 2024 — Oct 2024",
    title: "Mentor Code",
    company: "Timedoor Academy",
    location: "Bekasi",
    highlights: [
      "Taught coding fundamentals with Scratch, Construct and web tools, from beginner to intermediate.",
      "Tracked each student's progress with weekly, actionable reports.",
    ],
  },
  {
    period: "Jan 2023 — Sep 2023",
    title: "Software Developer",
    company: "Laundry Lab",
    location: "Bekasi",
    highlights: [
      "Launched a Flutter laundry app with real-time scheduling, tracking and management.",
      "Integrated NestJS APIs for payments, orders and push notifications; maintained Play Store and App Store releases.",
    ],
  },
  {
    period: "Jun 2023 — Sep 2023",
    title: "Java Developer (Internship)",
    company: "FPT Software",
    location: "Jakarta",
    highlights: [
      "Built a Java system with Thymeleaf, Spring Boot, Angular and Spring Security.",
      "Wrote clean code and unit tests for functionality and security.",
    ],
  },
  {
    period: "Jul 2023 — Aug 2023",
    title: "Fullstack Developer",
    company: "Poscare",
    location: "Indonesia",
    highlights: [
      "Built pregnancy monitoring, growth tracking and visit scheduling for Posyandu workflows.",
      "Reduced manual tasks by roughly 30–40%.",
    ],
  },
  {
    period: "Jan 2023 — May 2023",
    title: "Fullstack Developer",
    company: "BetrBeta",
    location: "Singapore",
    highlights: [
      "Built responsive React UIs for better engagement.",
      "Refactored legacy code, improving load speed by roughly 10–20%.",
    ],
  },
  {
    period: "Oct 2022 — Dec 2022",
    title: "Web Developer",
    company: "AKAB V Event",
    location: "Pekalongan",
    highlights: ["Built the promotional website for AKAB V 2023 with clean, responsive UI."],
  },
];

export type StackItem = { name: string; icon?: IconType };
export type StackGroup = { title: string; items: StackItem[] };

export const stack: StackGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Kotlin", icon: SiKotlin },
      { name: "Java", icon: SiOpenjdk },
      { name: "C#", icon: SiDotnet },
      { name: "Rust", icon: SiRust },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "ASP.NET Core", icon: SiDotnet },
      { name: "axum (Rust)", icon: SiRust },
      { name: "GraphQL", icon: SiGraphql },
      { name: "NestJS", icon: SiNestjs },
      { name: "Flutter", icon: SiFlutter },
      { name: "Angular", icon: SiAngular },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "SQL Server", icon: SiDotnet },
      { name: "MongoDB", icon: SiMongodb },
      { name: "IndexedDB" },
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      { name: "Docker", icon: SiDocker },
      { name: "Cloudflare R2 & RealtimeKit", icon: SiCloudflare },
      { name: "WhatsApp / Meta Cloud API", icon: SiWhatsapp },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Bitbucket", icon: SiBitbucket },
      { name: "Claude Code", icon: SiClaude },
      { name: "Cursor agents", icon: SiCursor },
    ],
  },
  {
    title: "Soft skills",
    items: [
      { name: "Leadership" },
      { name: "Time management" },
      { name: "Communication" },
      { name: "Teamwork" },
      { name: "Problem solving" },
    ],
  },
];

export const education = [
  {
    period: "Aug 2022 — Aug 2025",
    school: "President University",
    location: "Bekasi, West Java",
    degree: "Bachelor · GPA 3.81 / 4.00",
    notes: [
      "Jababeka Scholarship Awardee — merit-based scholarship covering up to 75% of tuition.",
      "Represented the university at GEMASTIK (Software Development).",
    ],
  },
  {
    period: "Jul 2019 — Jul 2022",
    school: "MAN Insan Cendekia Pekalongan",
    location: "Pekalongan, Central Java",
    degree: "Senior High School · Natural Science",
    notes: ["National Top 20 finalist, Madrasah Robotics Competition (line follower robot)."],
  },
];

export const organisation = {
  period: "Nov 2023 — Jun 2024",
  title: "MOC — Web Developer",
  org: "President University Student Board (PUSB)",
  body: "Built and maintained the PUSB website: frontend, design, bug fixing, data collection and management.",
};

export const achievements = [
  { year: "2025", title: "Use Generative AI as Your Thought Partner — Course Certificate" },
  { year: "2023", title: "Finalist, Gemastik XVI National ICT Competition (Tanggap Lab)" },
  { year: "2023", title: "Top 20, Setsail BizAccel Business Plan Competition" },
  { year: "2022", title: "Participant, UI/UX Design Competition" },
];
