/**
 * The three featured projects.
 *
 *  1. webgame       -> SLOT: you supply the playable embed + assets
 *  2. dating-app    -> SLOT: you supply the demo/screenshots + links
 *  3. this-site     -> the portfolio itself, referenced meta-style (done)
 *
 * For the two SLOTs: fill in `repo`, `demo`, `cover`, and flip `status` to "live"
 * once the real demo exists. The Projects page already renders a clearly-marked
 * placeholder until you do.
 */

export type ProjectStatus = "live" | "placeholder";

export interface Project {
  slug: string;
  title: string;
  /** one-line hook */
  tagline: string;
  /** what it is + what I actually built, 1–3 sentences */
  blurb: string;
  /** tech tags */
  stack: string[];
  /** repo + live demo (null = not ready yet) */
  repo: string | null;
  demo: string | null;
  /** path to a screenshot in /public (null = show placeholder art) */
  cover: string | null;
  /** "placeholder" renders the "demo coming" slot + a TODO note */
  status: ProjectStatus;
  /** the webgame gets a live React-island embed on its card */
  embeddable?: boolean;
}

export const projects: Project[] = [
  {
    slug: "webgame",
    title: "The Web Game",
    tagline: "A browser game you can actually play right here.",
    blurb:
      "TODO: describe the game in a sentence or two — genre, what makes it fun, and what you built (engine, rendering, game loop, input).",
    stack: ["TypeScript", "Canvas/WebGL", "React island"],
    repo: null, // TODO: game repo URL
    demo: null, // TODO: live game URL (optional, it also embeds below)
    cover: null, // TODO: /public/projects/webgame.png
    status: "placeholder",
    embeddable: true, // playable embed slot is reserved on the card
  },
  {
    slug: "dating-app",
    title: "The Dating App",
    tagline: "Consumer product with personality — matching, profiles, chat.",
    blurb:
      "TODO: describe the dating app — the problem, the standout feature, and your role (frontend, API, realtime, auth, etc.).",
    stack: ["TypeScript", "React", "API", "Database"],
    repo: null, // TODO: dating app repo URL
    demo: null, // TODO: live demo URL
    cover: null, // TODO: /public/projects/dating-app.png
    status: "placeholder",
  },
  {
    slug: "this-site",
    title: "This Site",
    tagline: "The one you're reading — referenced meta-style.",
    blurb:
      "Built from scratch with hand-written components (no UI library) so the design is mine. Static-first Astro that ships near-zero JS, with a single React island for the interactive terminal. Type-safe end to end, Lighthouse-tuned, deployed on Vercel.",
    stack: ["Astro", "TypeScript", "Tailwind", "React", "Vercel"],
    repo: "https://github.com/aigarorav/portfolio", // TODO: confirm repo URL
    demo: "https://aigarorav.dev",
    cover: null,
    status: "live",
  },
];
