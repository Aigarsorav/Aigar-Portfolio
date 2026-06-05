/**
 * Site-wide content + links. Edit THIS file to update your identity everywhere.
 * Anything marked TODO is a placeholder — drop in the real value when you have it.
 */
export const site = {
  name: "Aigar Orav",
  /** short handle used in the terminal prompt + footer */
  handle: "aigar",
  domain: "aigarorav.dev",
  url: "https://aigarorav.dev",

  role: "Full Stack web developer",
  location: "Jõhvi, Estonia",

  /** hero one-liner (locked in the gameplan) */
  tagline:
    "I build things for the browser — from games to dating apps to this site you're on right now.",

  /** one-sentence meta description for SEO/OG */
  description:
    "Aigar Orav — Full Stack web developer from KOOD/Jõhvi. I build playful things for the browser: games, a dating app, and this site.",

  email: "orav.aigar@gmail.com",

  /** Footer + contact links. TODO: confirm/replace usernames + URLs. */
  links: {
    github: "https://github.com/aigarorav", // TODO: confirm GitHub username
    linkedin: "https://www.linkedin.com/in/aigarorav", // TODO: confirm LinkedIn URL
    // Optional extras — set to null to hide them in the footer:
    bluesky: null as string | null, // e.g. "https://bsky.app/profile/aigar.dev"
    x: null as string | null,
  },
} as const;

export type Site = typeof site;
