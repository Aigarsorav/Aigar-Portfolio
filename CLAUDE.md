# Portfolio Site — Project Guide

## Context

This is the portfolio of **Aigar Orav**, a Full Stack web developer based in Tallinn
(KOOD/Jõhvi graduate, open to work). It is live at **https://aigarorav.ee** and doubles
as a CV. The first version (three projects, built while finishing KOOD) has shipped;
this guide describes the site as it is now.

## Decisions (locked)

| Decision | Choice |
| --- | --- |
| **Name / brand** | **Aigar Orav** — domain `aigarorav.ee` |
| **Accent color** | **Amber `#FFB703`** for solid fills in both themes. Accent *text* is amber on dark and `#9A4A00` on light (amber text is unreadable on a light page). |
| **Display font** | **Syne** (headers) |
| **Body font** | **Inter**; **JetBrains Mono** for labels and the terminal |
| **Signature interaction** | **Interactive terminal** — typeable `about` / `projects` / `contact`. Keyboard-friendly, works on mobile, readable before the script loads. |
| **Themes** | Dark is the default. A sun/moon button in the nav switches to light and remembers the choice. The hero and the terminal stay dark in both. |
| **Hero** | Full-screen starry night clip (`public/hero/`), poster first, clip only when motion is allowed. Content stays in the left column, clear of the figure. |

## Stack (locked)

| Layer | Choice |
| --- | --- |
| Framework | `Astro` (static output) |
| Language | `TypeScript` everywhere, strict mode |
| Interactivity | `React` islands (only the terminal) |
| Styling | `Tailwind CSS` v4, tokens in `src/styles/global.css` |
| Animation | `Motion` |
| Package manager | `pnpm` |
| Deployment | `Vercel`, auto-deploy on push to `main` |

- **No Next.js.**
- **No component libraries** — components are written for this site.

## Where things live

- `src/data/site.ts` — name, role, location, email, links, tagline.
- `src/data/projects.ts` — every project. `tier: "featured"` renders a full case study
  on the home page (newest first); `tier: "earlier"` renders a compact card.
- `src/components/` — `Hero`, `Terminal` (React), `CaseStudy`, `ProjectCard`, `Nav`
  (includes the theme button), `Footer`, `SEO`.
- `src/pages/` — `index`, `about`, `tools`, `resume`, `404`.
- `public/projects/` — one poster image (`.jpg`) and one short muted clip (`.mp4`) per project.
- `resume-src/` — editable source of `public/resume.pdf`. The README has the commands.

## Content rules

- **Every claim must be true and match the project's own notes.** No "shipped", "in
  production" or "real users" unless that is the project's actual status. Each featured
  project carries a status label (Live, Proof of concept, Pre-launch, …) — keep it current.
- **How the work is described:** MatchMe and Apple Rush are hand-written. The five newer
  products were built AI-assisted, and Nordics Cameras was a deliberate AI-first sprint.
  Never write that the newer products were hand-coded. "My part" lines say what Aigar
  personally did, nothing more.
- **Client-owned material:** the BridgeOpsX repo belongs to the client — do not link it.
  Do not link private repos or pre-launch sites.
- **Tone:** short and concrete. No "passionate developer eager to learn" filler.

## Design rules

- Deep midnight background by default (`#0b1020`, never pure black) that continues the hero sky,
  with a matching cool light theme (`#f5f6fa`). Starry touches stay sparse and calm: a faint
  starfield, a soft glow behind section headings, glass panels (`.glass`). No particle effects.
  **Check every UI change in both themes.**
- One bold accent (amber), two fonts plus mono.
- Mobile must be perfect — many visitors open the site on a phone.
- Accessibility: semantic HTML, alt text, keyboard navigation, visible focus, and
  `prefers-reduced-motion` respected (clips do not autoplay; posters stay).
- The page must still read correctly with JavaScript off.

## Constraints / preferences

- Write components so they are easy to understand and change later — clean, commented
  where non-obvious, no over-clever abstractions.
- `TypeScript` strict mode, no `any` unless genuinely needed.
- Performance budget: the home page ships **< 100KB** of JS (gzipped). Lighthouse **95+**.
- Don't install dependencies that aren't needed.
- To suggest a different library or approach than what is specified here, **ask first** —
  don't silently swap.

## Workflow

1. Work on a branch and push it. Vercel builds a preview for every push.
2. Before pushing: `pnpm build` must pass, and check the pages in both themes on desktop
   and mobile widths.
3. **Merge to `main` only when Aigar says so** — `main` deploys straight to aigarorav.ee.

Known issue: `pnpm check` reports 5 type errors, all in `src/pages/resume.astro`, because
the Node type definitions (`@types/node`) are not installed. The build is not affected.
Adding that dev dependency is a pending decision.
