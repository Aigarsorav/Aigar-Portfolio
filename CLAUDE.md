# Portfolio Site — Build Gameplan

## Context

I'm a junior dev finishing **KOOD/Jõhvi** in ~2 months. I want a portfolio website that
doubles as my CV and as a demo of my web dev skills. The site itself counts as the
"website" project in my portfolio, so I only need to feature my **game** and **dating app**
as separate project demos.

Languages I work in: `Java`, `TypeScript` (strongest), some `Python`, learning `PHP`. I
want to write this site in `TypeScript` to flex my strongest language.

## Decisions (locked)

These were the open questions at kickoff — now resolved.

| Decision | Choice |
| --- | --- |
| **Name / brand** | **Aigar Orav** — domain suggestion `aigarorav.dev` |
| **Accent color** | **Amber `#FFB703`** on a warm-dark background (e.g. `#1a1613`) |
| **Display font** | **Syne** (headers) |
| **Body font** | **Inter** — clean sans pairing; flexible, can swap to `IBM Plex Sans` |
| **Signature interaction** | **Interactive terminal** — typeable `about` / `projects` / `contact` commands. Must support keyboard nav and degrade gracefully on mobile. |
| **Hero tagline** | "I build things for the browser — from games to dating apps to this site you're on right now." |

## Stack (locked in)

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | `Astro` | Static-first, fast, ships near-zero JS by default |
| Language | `TypeScript` everywhere | `.astro` files with TS, components in TS |
| Interactivity | `React` islands | For interactive components (embedded game demo, animated hero) |
| Styling | `Tailwind CSS` | Utility-first, custom design tokens |
| Animation | `Framer Motion` (or `Motion One` if lighter is better) | The signature animation |
| Package manager | `pnpm` | — |
| Deployment | `Vercel` | Hobby plan, free tier |
| CI/CD | `GitHub` repo | Auto-deploy on push to `main` |

- **No Next.js.**
- **No component libraries** — I want to write my own components so the design is mine.

## Design direction

**Vibe:** playful but disciplined. I build games and a dating app — consumer stuff with
personality — so a generic "dark background + Inter font" minimalist portfolio would lie
about who I am as a dev.

**Visual rules:**

- Dark background (not pure black — something with warmth or depth)
- One bold accent color used consistently — **Amber `#FFB703`** (NOT default blue)
- Two fonts max: one display font with character for headers (**Syne**), one clean sans for
  body (**Inter**)
- One signature animation/interaction that's mine — **the interactive terminal** (see "The
  weird thing" below)
- Mobile must be perfect — half the recruiters will open on phone
- Lighthouse score **95+** on all metrics

**The "weird thing"** — one memorable detail that makes visitors stop. **Chosen: the
interactive terminal** (typeable `about` / `projects` / `contact`). Other options that were
on the table:

- Custom interactive cursor
- A `/404` page that's a tiny playable mini-game
- ~~A terminal you can actually type commands into~~ ✅ **chosen**
- Hero element that responds to mouse movement in a non-obvious way
- A hidden easter egg triggered by a key combo or konami code

> Pick one, execute it well. Don't try to do all of them.

## Pages / sections

- **Home** — Hero with name + the one-liner tagline + the signature interaction (terminal).
  Then three project highlights below.
- **Projects** — Detailed cards for: (a) the webgame with a playable embed, (b) the dating
  app demo, (c) the portfolio site itself referenced meta-style. Each card needs:
  screenshot / live preview, stack used, what I built, GitHub link, live demo link.
- **About** — short, no "passionate developer eager to learn" energy. KOOD/Jõhvi, languages,
  what I actually care about building.
- **`/tools`** (or `/stack`) — list of tools, editor, OS, libraries. Small page, dev-culture
  signal.
- **`/404`** — the weird thing if I go that route.
- **Contact / footer** — email, GitHub, LinkedIn, maybe a Bluesky/X.

## Phased build plan

### Phase 1 — Setup & deploy first

> Do this **before** writing any real content.

- Init `Astro` project with `TypeScript` strict mode
- Add `Tailwind`, `React` integration, `Framer Motion`
- Set up `pnpm`
- Push to a new `GitHub` repo
- Connect to `Vercel`, get a live `*.vercel.app` URL with a "Hello World" page
- Confirm auto-deploy on push works

**Why first:** the worst pattern is building locally for 3 weeks then trying to deploy at
the deadline. Get the boring infra out of the way.

### Phase 2 — Layout & hero

- Global layout (nav, footer, font loading, dark theme)
- Design tokens in `Tailwind` config (accent color, font families, spacing scale)
- Hero section with name, one-liner, primary CTA
- Project section scaffolding (three placeholder cards)
- About section with placeholder copy

### Phase 3 — Project pages & interactive demos

- Build out individual project pages (or expanding cards) for the game and the dating app
- Embed the game as a `React` island so it actually runs in the browser
- Add real screenshots / live previews
- Wire up GitHub and live demo links

### Phase 4 — The signature interaction

- Build the **interactive terminal** (commands: `about`, `projects`, `contact`)
- Implement it well — this is the thing recruiters remember
- Make sure it works on mobile (or gracefully degrades)

### Phase 5 — Polish & ship

- Mobile pass — every breakpoint, every page
- Lighthouse audit, fix anything below **95**
- SEO basics (meta tags, OG image, favicon)
- `/tools` page
- Custom `/404` page
- Copy editing — kill anything that sounds generic
- Set up custom domain on `Vercel` (buy from Cloudflare Registrar — `.dev` or `.com`
  ~$12/yr; suggested: `aigarorav.dev`)

## Constraints / preferences

- Write components in a way that I can understand and modify later — clean, commented where
  non-obvious, no over-clever abstractions
- `TypeScript` strict mode on, no `any` unless genuinely needed
- Accessibility matters — semantic HTML, alt text on images, keyboard navigation works
- Performance budget: home page should ship **< 100KB** of JS
- Don't install dependencies I don't actually need
- If you want to suggest a different library/approach than what I specified, **ask first** —
  don't silently swap

## Definition of done (v1)

- [ ] Live on a `*.vercel.app` URL
- [ ] All three projects featured with working demo links
- [ ] Lighthouse **95+** on home page (mobile and desktop)
- [ ] The signature interaction works on at least Chrome and Safari, mobile + desktop
- [ ] README in the repo explaining the stack and how to run locally
- [ ] Custom domain optional for v1 — can add after

## What to do first

The five kickoff decisions are now locked (see **Decisions** above). Next:

1. Do **Phase 1 only** and confirm the deploy works before moving to Phase 2.
2. I want to see something live before we go deep on design.
