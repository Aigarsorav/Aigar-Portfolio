# Plan: Prettify `claude.md` + record the 5 kickoff decisions

## Context
`claude.md` is the build gameplan for Aigar's portfolio site. Right now it's a single
115-line wall of text: section titles aren't real markdown headings (`Context`, `Stack
(locked in)`, etc. are bare lines), lists aren't bulleted, and code/stack names aren't
formatted. It's hard to scan. The folder is greenfield — only `claude.md` exists, no git,
no project scaffolding.

The user asked to (1) make the file prettier / more readable, and (2) ask the 5 questions
the doc itself requests under "Things I need to decide." Those questions have now been
answered, so this plan covers reformatting the file **and** baking the decisions into it so
the doc becomes a living spec.

This plan is intentionally scoped to the document only. Actually building the site (Phase 1
Astro init → deploy) is the recommended *next* step after this is approved — not part of
this change.

## Scope
- Single file: `claude.md` (rewrite/reformat in place; no rename).
- No code, no dependencies, no scaffolding in this step.

## What changes

### 1. Reformat into clean markdown
Restructure the existing content (no meaning changes) using:
- Real heading hierarchy — `#` title, `##` sections (Context, Stack, Design direction,
  Pages, Phased build plan, Constraints, Definition of done, What to do first).
- Bulleted/numbered lists for every run-on group (stack items, visual rules, pages, each
  phase's tasks, constraints, DoD checklist).
- Inline code for tech/tokens (`Astro`, `TypeScript`, `pnpm`, `Vercel`, `#FFB703`, `any`,
  `< 100KB`, route names like `/uses`, `/404`).
- A `## Stack` table (Layer → Choice → Why) so the locked-in stack scans in one glance.
- Phases as `### Phase 1 … Phase 5` with a one-line "Why first" callout preserved.
- Light copy cleanup only (whitespace, consistent capitalization) — wording stays the user's.

### 2. Add a new `## Decisions (locked)` section near the top
Records the answers just gathered so the build has no ambiguity:

| Decision | Choice |
| --- | --- |
| Name / brand | **Aigar Orav** — domain suggestion `aigarorav.dev` |
| Accent color | **Amber `#FFB703`** on a warm-dark background (e.g. `#1a1613`) |
| Display font | **Syne** (headers) |
| Body font | **Inter** (clean sans pairing — flexible, can swap to IBM Plex Sans) |
| Signature interaction | **Interactive terminal** — typeable `about` / `projects` / `contact` commands; must keyboard-nav and gracefully degrade on mobile |
| Hero tagline | "I build things for the browser — from games to dating apps to this site you're on right now." |

- The original "Things I need to decide" section is kept but rewritten to point at the
  Decisions section (so the history of what was asked is preserved, marked resolved).
- Body font is the one item not explicitly chosen by the user; defaulting to `Inter` and
  flagged as easily swappable.

## Files
- `claude.md` — full reformat + new Decisions section (only file touched).

## Out of scope (next step after approval)
- Phase 1: `pnpm create astro` (TS strict), add Tailwind + React + Framer Motion, push to a
  new GitHub repo, connect Vercel, confirm auto-deploy with a Hello-World page. The doc's
  own instruction is "do Phase 1 only and confirm the deploy works before Phase 2."
- Optional: rename `claude.md` → `CLAUDE.md` so Claude Code auto-loads it as project memory
  in future sessions (mention to user; not doing it unprompted).

## Verification
- Re-read `claude.md` after the edit and confirm: every section is a proper heading, no
  run-on list paragraphs remain, the Decisions table reflects all 5 answers, and no original
  intent/wording was lost (diff is structure + the new Decisions block only).
- Render check: open the file in the IDE markdown preview to confirm headings, the two
  tables, and lists display correctly.
