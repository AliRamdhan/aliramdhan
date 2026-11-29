# Farhan Ali Ramadhan

**Full-stack Software Engineer · Jakarta, Indonesia**

[Portfolio](https://aliramdhan.github.io) · [CV](https://aliramdhan.github.io/cv/) · [LinkedIn](https://www.linkedin.com/in/farhan-ali-ramadhan-6857b9257) · [GitHub](https://github.com/AliRamdhan) · [aliramdhan4551@gmail.com](mailto:aliramdhan4551@gmail.com)

Full-stack Software Engineer with 5+ years of experience shipping production web platforms in B2B SaaS, HRIS and event tech, with AI built into both the products and the way they ship. End-to-end feature delivery on an all-in-one business platform and an event and HR platform, from AI agentic workflows and AI omni chat to commerce, CRM and payroll.

Strengths in AI agent and WhatsApp/Meta API integrations, query and page performance, and AI-assisted delivery with coding agents. Background in global, fast-paced teams across oil & gas, education and UMKM digitalization (including AI-integrated search), plus microservices-based systems.

| 5+ | 1,200+ | 65 | 1,000+ |
| :-: | :-: | :-: | :-: |
| Years shipping production platforms | Commits & 100+ merged PRs at Connectied | Live event sites patched in one fix | Guests per WhatsApp campaign blast |

## Recent roles

**Fullstack Developer, PT Connectied Inovasi Digital** · Jakarta · Jan 2026 — Present

- Built an AI agentic flow for omni chat and dynamic WhatsApp RSVP forms, plus Campaign Blast via Qontak (BSP) and Meta Cloud API: scheduled sends, retries, templates and delivery logs for 1,000+ guests per campaign.
- Developed the internal HRIS end-to-end, migrating it from Google Sheets to a .NET API with queue, logging and worker-scheduler for accurate overtime and payroll.
- Added request-metrics middleware to flag N+1 queries and slow requests, and shipped a duplicate-API-call fix to 65 live event sites. 1,200+ commits and 100+ merged PRs across 6 repositories.

**Fullstack Developer, PT Renr Teknologi Bangsa** · Jakarta · Oct 2025 — Nov 2026

- Maintained and developed features across every module of Renr Omni: workflow agent, channel, omni chat, commerce, CRM, finance, HR and CMS.
- Built core Planner features (kanban, Gantt and calendar views, custom fields with workflow automation), Commerce rental and manufacturing flows, and real-time video calls on Cloudflare RealtimeKit.
- Delivered 1,000+ commits, improved security across modules, and contributed to the v2 rewrite in Rust and Next.js.

**Earlier:** Arvindo Indonesia · Laduny Computer & Toko Kecil Project · FPT Software (Java, oil & gas) · Timedoor Academy · Laundry Lab · Poscare · BetrBeta (Singapore) · AKAB V Event. Full history on the [CV page](https://aliramdhan.github.io/cv/).

## Selected projects

| Project | Year | What it is | Stack |
| --- | --- | --- | --- |
| **Renr Omni** | 2025—26 | All-in-one business platform: workflow agent, channel, omni chat, commerce, CRM, finance, HR and CMS. | Kotlin, Spring Boot, Rust, Next.js, Cloudflare |
| **Event & HR Platform** | 2026 | Event tech and internal HRIS: AI omni chat, dynamic WhatsApp RSVP forms, campaign blasts and payroll. | ASP.NET Core, React, Next.js, Meta Cloud API |
| **Toko Kecil** | 2025 | Business management platform for UMKM to handle inventory, products and sales data, with AI-integrated search. | Next.js, TypeScript, AI search |
| **Laundry Lab** | 2023 | Mobile laundry platform with real-time order scheduling and tracking, shipped to Google Play and the App Store. | Flutter, NestJS, Payments |

Also Laduny POS, Poscare, Tanggap Lab (Gemastik XVI finalist) and AKAB V 2023. See the Projects window on the [site](https://aliramdhan.github.io).

## Stack

- **Languages:** TypeScript · JavaScript · Kotlin · Java · C# · Rust · HTML5 · CSS
- **Frameworks:** React · Next.js · Spring Boot · ASP.NET Core · axum (Rust) · GraphQL · NestJS · Flutter · Angular · Tailwind · Bootstrap
- **Databases:** PostgreSQL · MySQL · SQL Server · MongoDB · IndexedDB
- **Cloud & tools:** Docker · Cloudflare R2 & RealtimeKit · WhatsApp / Meta Cloud API · Git · GitHub · Bitbucket · Claude Code · Cursor agents
- **Spoken:** Indonesian (native) · English (fluent)

## Education

**President University**, Bachelor · GPA 3.81 / 4.00 · Aug 2022 — Aug 2025. Jababeka Scholarship Awardee; represented the university at GEMASTIK (Software Development).

---

## About this site

This repo is the source of [aliramdhan.github.io](https://aliramdhan.github.io): the portfolio above, presented as **AliOS**, a small desktop OS in the browser. Built with **Next.js 16** (static export), **React 19**, **Tailwind CSS v4 + daisyUI 5**, **Motion**, **Three.js** (via React Three Fiber) and **react-icons**.

- **`/` (AliOS desktop):** boot screen (once per session), menu bar with local clock, desktop icons, dock and windows for About, Projects, Experience, Stack, Education, Contact and Settings. Windows drag and maximize on desktop and open full-screen on mobile. `Esc` closes the focused window. The wallpaper is a 3D dot wave field that reacts to the pointer.
- **Settings window:** Mood (light/dark), Motion (full/reduced) and 3D wallpaper on/off, remembered in `localStorage`.
- **`/cv/`:** the same content as one plain, printable page. It's linked from the menu bar ("Read as a page"), the dock and the desktop.

### Edit content

All content lives in **`data/portfolio.ts`**, sourced from the CV: `site`, `profile`, `socials`, `stats`, `projects`, `experience`, `stack`, `education`, `organisation` and `achievements`. Both the desktop windows and `/cv/` read from it. The phone number is left out of the public site on purpose.

To offer a résumé download, put the PDF in `public/` and set `profile.resumeUrl` (e.g. `"/resume.pdf"`).

If you change the CV data, update the snapshot at the top of this README to match.

### Add a window

1. Add the id to `AppId` in `components/os/os-store.tsx`.
2. Create the component in `components/os/apps/`.
3. Register it in `apps` and `appOrder` in `components/os/apps.tsx` (title, icon, default size and position).

### Develop

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build   # static site in ./out
```

### Structure

- `app/`: layout (fonts, metadata, theme/boot script), `page.tsx` (renders the desktop), `cv/page.tsx`, `not-found.tsx`
- `app/globals.css`: monochrome daisyUI themes `nebula` (light, default) and `cosmic` (dark)
- `components/os/`: `Desktop`, `BootLoader`, `MenuBar`, `Dock`, `DesktopIcons`, `Window`, `os-store.tsx` (window and settings state), `apps.tsx` (app registry), `apps/` (one component per window)
- `components/three/`: `HeroCanvas`, `HeroScene`, `WaveField` (dot wave field shader)
- `components/ui/`, `components/layout/`: theme toggle, copy-email button, local clock
- `lib/`: `theme.ts` (theme state), `use-media.ts`
- `data/portfolio.ts`: all site content

### Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `./out` to GitHub Pages.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
The repo is the user site `aliramdhan.github.io`, so it's served from the root with no `basePath`.
