/**
 * All projects. Two tiers:
 *  - "featured"  -> full case-study rows on the home page (newest first)
 *  - "earlier"   -> compact cards under "Earlier work"
 *
 * Edit this file to add or change a project. Every field is plain data.
 */

export interface Project {
  slug: string;
  tier: "featured" | "earlier";
  title: string;
  /** one-line hook */
  tagline: string;
  /** what it is and the problem it solves, 1–3 sentences */
  blurb: string;
  /** 2–3 concrete technical decisions or results (featured only) */
  highlights?: string[];
  /** what I personally did on the project (featured only; leave out if unsure) */
  role?: string;
  /** tech tags */
  stack: string[];
  /** short status label shown on the card, e.g. "Live", "Pre-launch" */
  status: string;
  /** repo / live links (null = not public) */
  repo: string | null;
  demo: string | null;
  /** one short line about where the project stands, shown next to the links */
  note?: string;
  /** poster image: shown until the clip plays, and the fallback if autoplay is off */
  cover: string;
  /** short looping preview clip */
  video?: string;
  /** "portrait" = phone-shaped clip, shown in a phone frame */
  orientation?: "landscape" | "portrait";
  /** small label over the card image, e.g. "Hand-written" */
  badge?: string;
}

export const projects: Project[] = [
  // ---------- featured ----------
  {
    slug: "nobe",
    tier: "featured",
    title: "NOBE",
    tagline: "Chat, tasks and a company handbook that answers back — for small ops teams.",
    blurb:
      "Teams of 10–50 (rentals, warehouses, cleaning) run on a WhatsApp group and a folder of PDFs. NOBE puts the feed, chat and task board in one app, turns problems reported in chat into tasks, and answers handbook questions with a link to the source.",
    highlights: [
      "Company isolation lives in Postgres: 175 row-level-security policies, so a bug in a page can't leak another company's data.",
      "Second Brain says “I couldn't find that” instead of guessing, and its accuracy is measured on a hidden test set the builders never see.",
      "Codes, PINs and passwords are masked before any document text reaches an AI model.",
    ],
    role: "Product owner end to end: specs, access and AI rules, pricing, legal documents with a lawyer, pilots with real companies, deploys and store releases.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase Postgres", "pgvector", "OpenAI", "Claude", "Stripe", "Capacitor", "Vercel"],
    status: "Live",
    repo: null,
    demo: "https://getnobe.com",
    note: "Live with a pilot client",
    cover: "/projects/nobe.jpg",
    video: "/projects/nobe.mp4",
  },
  {
    slug: "bridgeopsx",
    tier: "featured",
    title: "BridgeOpsX",
    tagline: "Turns a yacht crew's Telegram chat into a live dashboard for the bridge.",
    blurb:
      "The operational picture on a yacht lives in a group chat. BridgeOpsX reads it with an LLM and shows who is aboard, where each tender is, what is due and what is broken, without anyone filling in a form. A working proof of concept: accurate on the scenarios it was built against, less so on phrasings it has not seen.",
    highlights: [
      "The model advises, code decides: the LLM only classifies, and a deterministic reducer makes every state change, which makes it testable.",
      "One default setting (reasoning on) was silently dropping messages. Turning it down moved the acceptance score from 76.9% to 94.9% and the median from 44 s to 13 s.",
      "Audit trails are append-only through database triggers, so even application code can't rewrite them.",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Gemma", "Ollama", "Telegram Bot API", "Zod", "Vercel"],
    role: "Product and direction, with close testing throughout.",
    status: "Proof of concept",
    repo: null, // the client's repo — not mine to link
    demo: null, // login-protected, so there is nothing public to link
    note: "Work in progress. Private repo and login-protected, so there is no public demo.",
    cover: "/projects/bridgeopsx.jpg",
    video: "/projects/bridgeopsx.mp4",
  },
  {
    slug: "nordics-cameras",
    tier: "featured",
    title: "Nordics Cameras",
    tagline: "Type an order number, see the packing desk's camera footage.",
    blurb:
      "When a customer says an item was missing or damaged, staff used to hunt through NVR footage by hand. This tool links the order to the shipping-label print, the printer, the desk and its camera, then plays the moment back as a clip that can be trimmed and kept as evidence.",
    highlights: [
      "No shared ID exists, so the match is made by time alone across three clocks in three time zones, all stored as UTC.",
      "A Go agent on the warehouse PC asks the NVR for only the needed minute: about 1.8 s in a test, instead of a 49 s full-segment download.",
      "Progressive HLS upload over a slow line brings click-to-play to about 3 s in tests.",
    ],
    role: "I designed all of it: how it works, and how the Hikvision recorder, the label printers and the cameras fit together. That was about 10 hours of research and design. The code was an AI-first sprint: 12 hours of agent work with Claude Code, then 12 hours of fixes and speed-ups after the client tested it for two weeks.",
    stack: ["Next.js 16", "TypeScript", "Go", "Neon Postgres", "Cloudflare R2", "hls.js", "ffmpeg", "Vercel"],
    status: "Live",
    repo: null,
    demo: null,
    note: "Live for the client and integrated with NOBE. Private repo and login-protected, so there is no public demo.",
    cover: "/projects/nordics-cameras.jpg",
    video: "/projects/nordics-cameras.mp4",
  },
  {
    slug: "nordics-website",
    tier: "featured",
    title: "Nordics website",
    tagline: "A three-language marketing site a non-developer can edit.",
    blurb:
      "A static site for an Estonian fulfilment company in Estonian, English and Russian, with a Git-based CMS so the client can edit text without touching code. No database or server to maintain.",
    highlights: [
      "One template generates every page in all three languages, so translations can't drift apart.",
      "Hand-rolled GitHub OAuth proxy (about 70 lines) for the CMS login, with content kept as JSON in the repo.",
      "Content-hashed asset URLs fixed stale-CSS bugs, and the build fails if the noindex flag and header disagree.",
    ],
    role: "The brief and requirements, product decisions, assets, review of every round in the browser, and the deploy.",
    stack: ["Eleventy", "Nunjucks", "Decap CMS", "Vanilla JS", "Vercel"],
    status: "Pre-launch",
    repo: null,
    demo: null,
    note: "Not yet on the client's domain",
    cover: "/projects/nordics-website.jpg",
    video: "/projects/nordics-website.mp4",
  },
  {
    slug: "how-to-make-eggs",
    tier: "featured",
    title: "How To Make Eggs",
    tagline: "A free iOS and Android app that picks an egg recipe for you.",
    blurb:
      "Spin a slot machine or open an advent-calendar door and the app lands on one of 17 egg dishes, with step-by-step recipes and timers. Works fully offline in English, Estonian and Russian, with no backend or accounts.",
    highlights: [
      "A fair randomizer that never lands on the same egg twice in a row and filters by allergies using the real recipe logic, not a second hand-kept list.",
      "Paid themes sit behind a purchase interface, and the debug-only owner mode is compiled out of release builds.",
      "Timer alerts that still fire with the app in the background. About 485 tests across 55 files.",
    ],
    role: "Product idea and scope, design direction, testing on an iOS simulator and a Samsung Galaxy A56, and the store release.",
    stack: ["Flutter", "Dart", "In-app purchases", "Local notifications", "ARB i18n"],
    status: "Store submission in progress",
    repo: null,
    demo: null,
    note: "Not in the stores yet",
    cover: "/projects/eggs.jpg",
    video: "/projects/eggs.mp4",
    orientation: "portrait",
  },

  // ---------- earlier ----------
  {
    slug: "dating-app",
    tier: "earlier",
    title: "MatchMe",
    tagline: "A dating app — smart matching, profiles and real-time chat.",
    blurb:
      "A KOOD/Jõhvi team project. My part, written by hand: login, data collection and the matching algorithm, a weighted score over preferences, age, location and interests. The app also has WebSocket chat. React, Spring Boot, Postgres, Docker.",
    stack: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    status: "Source only",
    repo: "https://github.com/Aigarsorav/Matchme",
    demo: null,
    cover: "/projects/matchme.jpg",
    video: "/projects/matchme.mp4",
    badge: "Hand-written",
  },
  {
    slug: "webgame",
    tier: "earlier",
    title: "Apple Rush",
    tagline: "Real-time multiplayer browser game — race to collect apples.",
    blurb:
      "Written by hand. Server-authoritative multiplayer on Node and Socket.IO: the server owns movement, collision, spawning and scoring. Rendered with the DOM and CSS transforms, no canvas.",
    stack: ["TypeScript", "Node.js", "Socket.IO", "Express", "Vite"],
    status: "Source only",
    repo: "https://github.com/Aigarsorav/Apple-Rush",
    demo: null,
    cover: "/projects/apple-rush.jpg",
    video: "/projects/apple-rush.mp4",
    badge: "Hand-written",
  },
  {
    slug: "terramantes",
    tier: "earlier",
    title: "Terramantes",
    tagline: "An online store for Italian gourmet foods.",
    blurb:
      "A side project with a friend: a storefront with category navigation, price filter, sorting, quick-view and add-to-cart across 40+ products with variants. My part: shop setup, design and layout, products and content.",
    stack: ["WordPress", "WooCommerce"],
    status: "Live",
    repo: null,
    demo: "https://terramantes.ee",
    cover: "/projects/terramantes.jpg",
    video: "/projects/terramantes.mp4",
  },
  {
    slug: "this-site",
    tier: "earlier",
    title: "This site",
    tagline: "The one you're reading.",
    blurb:
      "Custom components, no UI library. Static-first Astro with a single React island for the terminal, deployed on Vercel.",
    stack: ["Astro", "TypeScript", "Tailwind", "React", "Vercel"],
    status: "Live",
    repo: "https://github.com/Aigarsorav/Aigar-portfolio",
    demo: null,
    cover: "/projects/thispage.jpg",
  },
];

export const featured = projects.filter((p) => p.tier === "featured");
export const earlier = projects.filter((p) => p.tier === "earlier");
