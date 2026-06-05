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
  /** path to a screenshot in /public (null = show placeholder art); also used as the video poster */
  cover: string | null;
  /**
   * path to a short looping preview video in /public, e.g. "/projects/apple-rush.mp4"
   * (null = no video). Always pair it with `cover` — that image is the poster shown
   * before the clip loads and if autoplay is blocked / reduced-motion is on.
   */
  video?: string | null;
  /** "placeholder" renders the "demo coming" slot + a TODO note */
  status: ProjectStatus;
  /** the webgame gets a live React-island embed on its card */
  embeddable?: boolean;
}

export const projects: Project[] = [
  {
    slug: "webgame",
    title: "Apple Rush",
    tagline: "Real-time multiplayer browser game — race to collect apples.",
    blurb:
      "Server-authoritative multiplayer on Node + Socket.IO: the server owns movement, collision, spawning and scoring so every session stays fair and in sync. Rendered entirely with the DOM and CSS transforms — no canvas. First to 10 apples wins.",
    stack: ["TypeScript", "Node.js", "Socket.IO", "Express", "Vite"],
    repo: "https://github.com/Aigarsorav/Apple-Rush",
    demo: null, // no always-on demo: runs locally behind a Cloudflare Quick Tunnel that changes each run
    cover: "/projects/apple-rush.jpg", // poster shown before the clip plays
    video: "/projects/apple-rush.mp4", // looping in-view preview
    status: "live",
    embeddable: false, // multiplayer game needs a running server — show the looping preview + link instead
  },
  {
    slug: "dating-app",
    title: "MatchMe",
    tagline: "A dating app — smart matching, profiles, and real-time chat.",
    blurb:
      "Full-stack dating app: a matching algorithm pairs people on gender preference, age, location and shared interests, then a WebSocket-powered chat — typing indicators, unread badges, live delivery — lets matches talk in real time. React front end, Spring Boot API, Dockerized with Postgres.",
    stack: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    repo: "https://github.com/Aigarsorav/Matchme",
    demo: null, // no always-on demo — runs locally via Docker
    cover: "/projects/matchme.jpg",
    video: "/projects/matchme.mp4",
    status: "live",
  },
  {
    slug: "terramantes",
    title: "Terramantes",
    tagline: "An online store for Italian gourmet foods.",
    blurb:
      "A full e-commerce storefront — browsable catalog with category navigation, a price-range filter, sortable results, quick-view and add-to-cart across 40+ products with size/variant options. Built and themed end to end.",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript"], // inferred from the screenshot — correct if you built it differently
    repo: null, // no public source for this one
    demo: "https://terramantes.ee", // the live store
    cover: "/projects/terramantes.jpg",
    video: "/projects/terramantes.mp4",
    status: "live",
  },
  {
    slug: "this-site",
    title: "This Site",
    tagline: "The one you're reading — referenced meta-style.",
    blurb:
      "Built from scratch with hand-written components (no UI library) so the design is mine. Static-first Astro that ships near-zero JS, with a single React island for the interactive terminal. Type-safe end to end, Lighthouse-tuned, deployed on Vercel.",
    stack: ["Astro", "TypeScript", "Tailwind", "React", "Vercel"],
    repo: "https://github.com/Aigarsorav/Aigar-portfolio",
    demo: null, // it's the page you're already on — no separate "live demo" link needed
    cover: "/projects/thispage.jpg",
    status: "live",
  },
];
