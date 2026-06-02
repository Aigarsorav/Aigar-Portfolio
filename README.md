# Aigar Orav — Portfolio

Playful but disciplined. A static-first portfolio that doubles as a CV and a demo of
what I build. Hand-written components (no UI library), one React island for the
signature **interactive terminal**, tuned for Lighthouse 95+.

**Live:** https://aigarorav.dev _(after first deploy)_

## Stack

| Layer | Tool |
| --- | --- |
| Framework | [Astro](https://astro.build) (static output, near-zero JS) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (tokens in `src/styles/global.css` under `@theme`) |
| Islands | React 19 (`@astrojs/react`) |
| Animation | Motion (`motion/react`) |
| Fonts | Self-hosted via `@fontsource-variable` — Syne (display), Inter (body), JetBrains Mono |
| Hosting | Vercel (auto-deploy on push to `main`) |

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # production build -> dist/
pnpm preview    # serve the build
pnpm check      # astro + TypeScript checks
```

Requires Node 18+ and pnpm.

## Project structure

```
src/
  data/
    site.ts        # name, links, email, tagline  ← edit your identity here
    projects.ts    # the three featured projects   ← edit project content here
  components/
    Terminal.tsx   # the signature interactive terminal (React island)
    Hero.astro     Nav.astro     Footer.astro
    ProjectCard.astro   SEO.astro
  layouts/BaseLayout.astro
  pages/
    index.astro    about.astro   uses.astro   404.astro
  styles/global.css  # design tokens + base styles
public/
  favicon.svg   og.svg
```

## Filling in the placeholders

Everything personal lives in two files — search for `TODO`:

- **`src/data/site.ts`** — GitHub/LinkedIn URLs, optional Bluesky/X (set to `null` to hide).
- **`src/data/projects.ts`** — for the **web game** and **dating app**: set `repo`, `demo`,
  `cover` (a screenshot in `public/projects/…`), the `blurb`, and flip `status` to `"live"`.

### Adding the playable game embed

The web-game card reserves a `client:visible` island slot (see the `SLOT` comment in
`src/components/ProjectCard.astro`). When the game is ready:

1. Add `src/components/GameEmbed.tsx` (your game as a React component).
2. Import it in `ProjectCard.astro` and replace the placeholder block with
   `<GameEmbed client:visible />`.

## Deploy (Vercel + GitHub)

```bash
git init && git add -A && git commit -m "init portfolio"
gh repo create aigarorav-portfolio --public --source=. --push   # or push manually
```

Then on [vercel.com](https://vercel.com): **New Project → import the repo**. Vercel
auto-detects Astro (build `astro build`, output `dist/`). Every push to `main` redeploys.
Add the custom domain `aigarorav.dev` under **Project → Settings → Domains**.

## Notes

- **Performance:** home page ships only the terminal island; the rest is static HTML/CSS.
- **Accessibility:** semantic landmarks, skip link, visible focus, `aria-live` terminal log,
  keyboard-navigable everything, honors `prefers-reduced-motion`.
- **OG image:** `public/og.svg` works in-browser; for best social previews on
  Twitter/LinkedIn, export a 1200×630 **PNG** (`og.png`) and update the default in
  `src/components/SEO.astro`.
