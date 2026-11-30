/**
 * Site-wide content + links. Edit THIS file to update your identity everywhere.
 * Anything marked TODO is a placeholder — drop in the real value when you have it.
 */
export const site = {
  name: "Aigar Orav",
  /** short handle used in the terminal prompt + footer */
  handle: "aigar",
  domain: "aigarorav.ee",
  url: "https://aigarorav.ee",

  role: "Full Stack web developer",
  location: "Tallinn, Estonia",

  /** hero one-liner (locked in the gameplan) */
  tagline:
    "I build software people actually use — from a yacht bridge dashboard to a warehouse camera tool to an app that picks your eggs.",

  /** one-sentence meta description for SEO/OG */
  description:
    "Aigar Orav — Full Stack web developer based in Tallinn (KOOD/Jõhvi graduate). Operations tools, mobile apps, AI products and games, built with Claude Code agents.",

  email: "orav.aigar@gmail.com",

  /** Footer + contact links. TODO: confirm/replace usernames + URLs. */
  links: {
    github: "https://github.com/Aigarsorav",
    linkedin: "https://www.linkedin.com/in/aigarorav", // TODO: confirm LinkedIn URL
    // Optional extras — set to null to hide them in the footer:
    bluesky: null as string | null, // e.g. "https://bsky.app/profile/aigar.dev"
    x: null as string | null,
  },
} as const;

export type Site = typeof site;
