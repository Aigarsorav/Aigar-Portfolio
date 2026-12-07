# Aigar Orav — Portfolio

Playful but disciplined. A static-first portfolio that doubles as a CV and a demo of
what I build. Custom components (no UI library) and one React island for the
signature **interactive terminal**.

**Live:** https://aigarorav.ee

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
    site.ts        # name, links, email, tagline  <- edit your identity here
    projects.ts    # every project (featured + earlier)  <- edit project content here
  components/
    Terminal.tsx   # the signature interactive terminal (React island)
    CaseStudy.astro     # a featured project: clip, highlights, stack, links
    ProjectCard.astro   # a compact card for earlier work
    Hero.astro     Nav.astro     Footer.astro     SEO.astro
  layouts/BaseLayout.astro
  pages/
    index.astro    about.astro   tools.astro   resume.astro   404.astro
  styles/global.css  # design tokens + base styles
resume-src/        # editable source of the resume PDF (not served)
public/
  projects/        # poster image (.jpg) + short preview clip (.mp4) per project
  resume.pdf       resume-page-1.jpg   resume-small-1.jpg
  favicon.svg      og.png (social share image; og.svg is its source)
```

## Themes

Dark is the default; the sun/moon button in the nav switches to light and remembers the
choice. Both themes use the same tokens in `src/styles/global.css` — the light values
are in the `[data-theme="light"]` block. The terminal stays dark in both.

## Updating content

- **Add or edit a project:** `src/data/projects.ts`. Put a poster image and a short
  muted clip in `public/projects/` and point `cover` / `video` at them.
  `tier: "featured"` renders a full case study, `tier: "earlier"` a compact card.
  Clips play at 70% speed; change `PREVIEW_SPEED` in `src/layouts/BaseLayout.astro`.
- **Name, email, links, location:** `src/data/site.ts`.
- **Resume:** the source is `resume-src/resume.html` (needs the Poppins font installed).
  Print it to `public/resume.pdf` (A4, no margins, no headers), then regenerate the page
  images (full size, and a smaller copy for phones):
  `pdftoppm -jpeg -r 200 -scale-to-x 1655 -scale-to-y 2340 -jpegopt quality=88,progressive=y public/resume.pdf public/resume-page`
  `pdftoppm -jpeg -r 200 -scale-to-x 900 -scale-to-y 1272 -jpegopt quality=85,progressive=y public/resume.pdf public/resume-small`

## Deploy (Vercel + GitHub)

The repo is connected to Vercel, which auto-detects Astro (build `astro build`, output
`dist/`). Every push to `main` redeploys https://aigarorav.ee.

## Notes

- **Performance:** home page ships only the terminal island; the rest is static HTML/CSS.
- **Accessibility:** semantic landmarks, skip link, visible focus, `aria-live` terminal log,
  keyboard-navigable everything, honors `prefers-reduced-motion`.
- **OG image:** `public/og.png` (1200×630) is what social previews use. `og.svg` is the
  editable source; re-export the PNG after changing it.
