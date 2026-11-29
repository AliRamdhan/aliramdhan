# aliramdhan

Personal portfolio built with **Next.js 16** (static export), **Tailwind CSS v4 + daisyUI 5**, **Motion** and **Three.js** (via React Three Fiber).

Live: https://aliramdhan.github.io/aliramdhan/

## Edit content

All text, projects, experience, stack and links live in **`data/portfolio.ts`**. The current content is placeholder — replace it with your own.
To add a résumé, put the PDF in `public/` and set `profile.resumeUrl` (e.g. `"/resume.pdf"`).

## Develop

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build   # static site in ./out
```

## Structure

- `app/` — layout (fonts, metadata, theme script), page, 404
- `components/sections/` — Hero, About, Projects, Stack, Experience, Approach, Contact
- `components/three/` — hero particle sphere (custom shader) and starfield
- `components/ui/`, `components/layout/` — reusable bits, navbar, footer
- `app/globals.css` — daisyUI themes `cosmic` (dark) and `nebula` (light)

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `./out` to GitHub Pages.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
