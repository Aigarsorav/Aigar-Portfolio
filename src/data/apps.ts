// The free apps shown under the hero and on /apps. Order = order on the page.
//
// Downloads are zips attached to GitHub Releases in the public repo
// Aigarsorav/mp-releases (the app agents build them). Leave `download` empty
// until a release exists: the page then shows "Download coming soon".
// `repo` is set only once the app's source repo is public.

export interface AppDownload {
  version: string; // "1.0"
  sizeMB: number; // zip size, shown next to the button
  url: string; // https://github.com/Aigarsorav/mp-releases/releases/download/<tag>/<file>.zip
}

export interface AppInfo {
  slug: string; // URL: /apps/<slug>
  name: string; // the real app name
  playful: string; // the big name on the cards
  oneLiner: string;
  /** what the app does, in short true sentences */
  does: string[];
  /** where the web version stands */
  live: "soon" | "live";
  /** what the free web version will do (shown until it is live) */
  liveNote: string;
  icon: string; // /apps/<slug>/icon.webp (192 px)
  /** brand colour of the icon, tints the card glow */
  tint: string;
  screenshots: { src: string; alt: string; width: number; height: number }[];
  download?: AppDownload;
  repo?: string;
}

export const apps: AppInfo[] = [
  {
    slug: "music-video",
    name: "Music Video",
    playful: "Music video machine",
    oneLiner: "Add your clips and a song, describe the vibe, and get a finished edit cut to the beat.",
    does: [
      "Cuts your clips to the music, as a music video or a regular video.",
      "Styles, aspect ratios and subtitles from the lyrics.",
      "Your original clips are never changed.",
    ],
    live: "soon",
    liveNote: "On the web: video ideas, titles and descriptions for your song. The video editing itself stays in the Mac app.",
    icon: "/apps/music-video/icon.webp",
    tint: "#f5a623",
    screenshots: [
      {
        src: "/apps/music-video/screen-1.webp",
        alt: "Music Video home screen: add clips, a song and lyrics, describe the vibe, then Create video.",
        width: 1600,
        height: 1000,
      },
    ],
  },
  {
    slug: "job-search",
    name: "Job Search",
    playful: "Find-a-job bot",
    oneLiner: "Finds jobs that fit you, scores the match and writes your CV and cover letter for each one.",
    does: [
      "Searches job postings, or you add one by hand.",
      "Scores each job against your profile, with reasons and concerns.",
      "Writes a tailored CV and cover letter using only facts from your own profile.",
      "Everything stays on your Mac, and nothing is sent without your approval.",
    ],
    live: "soon",
    liveNote: "On the web: paste your CV and a job ad to get a fit score, a tailored CV and a cover letter.",
    icon: "/apps/job-search/icon.webp",
    tint: "#ff8a4c",
    screenshots: [],
  },
  {
    slug: "lead-finder",
    name: "Lead Finder",
    playful: "Lead finder bot",
    oneLiner: "Tell it what you sell and who to look for. It finds companies, scores the fit and drafts the e-mails.",
    does: [
      "Searches public company data by market, industry and company size.",
      "Reads public company websites and scores how well each one fits.",
      "Drafts outreach e-mails for you to review. Sending is off until you turn it on.",
      "Companies only, never private people.",
    ],
    live: "soon",
    liveNote: "On the web: describe your business to get scored leads from public business data and draft e-mails to download. It never sends anything.",
    icon: "/apps/lead-finder/icon.webp",
    tint: "#2fbf8a",
    screenshots: [
      {
        src: "/apps/lead-finder/screen-1.webp",
        alt: "Lead Finder search screen: the product being sold, markets, industries and company size.",
        width: 1600,
        height: 1000,
      },
    ],
  },
];

export const appBySlug = (slug: string) => apps.find((a) => a.slug === slug);
