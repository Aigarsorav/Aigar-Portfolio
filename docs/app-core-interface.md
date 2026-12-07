# Web core interface (for the app agents)

Each app (mp-jobs, mp-leads, mp-music-video) gets a folder `web/` with a small TypeScript
core: logic, prompts, types and parsing. **No UI, no keys, no network of its own, no npm
dependencies.** The website (aigarorav.ee) copies `web/` in at build time and supplies the
UI, the tries, Turnstile, the AI gateway and the kill switch.

## Where the core runs

The same code runs in two places, so it must use only plain TypeScript and standard
web APIs (no `fs`, no `process`, no Node or browser-only globals):

- **Free tries**: on the server (a Vercel function). `ctx.ai` goes to the free-provider
  gateway (Cloudflare Workers AI, then Gemini).
- **Own key**: in the visitor's browser. `ctx.ai` calls Anthropic, OpenAI or Gemini directly
  with the visitor's key.

The core never knows which one is in use, never sees a key, and must not import
anything outside `web/`.

## Files

```
web/
  contract.ts   copied unchanged from the block below (the site checks it matches)
  index.ts      export default core   (one AppCore)
  *.ts          your logic and prompts
  examples/     sample inputs + canned AI replies (made-up data only)
  *.test.ts     unit tests with a fake ctx.ai (run with `node --test` / your own runner)
```

## contract.ts

```ts
// Version of this contract. The site refuses a core with a different major.
export const CONTRACT_VERSION = "1.0.0";

/** One message to the model. Plain text only. */
export interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AiRequest {
  system: string;
  messages: AiMessage[];
  /** Hard cap on the reply. Keep it small: free models are slow and limited (<= 2000). */
  maxTokens: number;
  temperature?: number;
  /** Ask the provider for a JSON reply. Still parse defensively: small models break JSON. */
  json?: boolean;
  /** "small" = fast cheap model, "large" = best available. The gateway maps it per provider. */
  tier?: "small" | "large";
}

export interface AiReply {
  text: string;
  provider: string; // e.g. "workers-ai", "gemini", "anthropic" (for display only)
  model: string;
}

/** Thrown by ctx.ai; the core must let these bubble up, never catch and retry them. */
export class AiUnavailableError extends Error {
  constructor(public reason: "quota" | "disabled" | "provider" | "timeout") {
    super(reason);
  }
}

/** Thrown by the core for bad input; message is shown to the visitor as is. */
export class CoreInputError extends Error {}

export interface TaskContext {
  /** The only way to call a model. */
  ai: (req: AiRequest) => Promise<AiReply>;
  /** GET-only fetch, limited to the hosts the task lists in `hosts`. Returns parsed JSON or text. */
  fetchPublic: (url: string, as: "json" | "text") => Promise<unknown>;
  now: Date;
  signal: AbortSignal;
  /** Progress line for the UI, e.g. "Scoring fit (2/3)". Optional to call. */
  progress: (message: string) => void;
}

export interface Task<I = unknown, O = unknown> {
  id: string;            // stable, kebab-case: "fit-score"
  title: string;         // shown on the page: "Fit score"
  /** Hosts fetchPublic may call, e.g. ["overpass-api.de"]. Empty if none. */
  hosts: string[];
  /** Upper bound of ctx.ai calls in one run (the site aborts above it). Keep it <= 4. */
  maxAiCalls: number;
  /** Check and normalise raw form input; throw CoreInputError with a short message. */
  validate(input: unknown): I;
  /** Do the work. Output must be plain JSON (no Dates, no classes, no functions). */
  run(input: I, ctx: TaskContext): Promise<O>;
}

export interface FileExport {
  filename: string;      // "leads.csv"
  mime: string;          // "text/csv"
  content: string;
}

export interface AppCore {
  contract: typeof CONTRACT_VERSION;
  id: "job-search" | "lead-finder" | "music-video";
  version: string;       // the core's own version, shown in the page footer
  tasks: Task[];
  /** Optional pure helpers that turn a task output into downloads or links. */
  exports?: Record<string, (output: unknown) => FileExport[] | { label: string; url: string }[]>;
  /** Made-up example for demo buttons, e2e tests and screenshots. */
  examples: {
    taskId: string;
    input: unknown;
    /** Canned replies in the order ctx.ai is called; lets the site test without any AI. */
    aiReplies: string[];
  }[];
}
```

## Rules for every core

- One run of a task is one "try". Keep `maxAiCalls` small and inputs bounded: `validate`
  rejects oversized input (for example a CV over 20,000 characters).
- Prompts must work on small free models (Llama 3.x 8B on Workers AI, Gemini Flash):
  short system prompts, explicit JSON shape, tolerant parsing with one clear error.
- Never invent facts: a task that writes about a person may use only facts from its input.
- No personal data in examples, prompts or tests: made-up names, companies and CVs only.
- No `console.log` of inputs; nothing is stored by the core.

## Per app

**Job Search (`job-search`)**
- `fit-score`: input `{ cv: string, jobAd: string }`, output
  `{ score: 0-100, verdict: string, reasons: { point: string, evidence: string }[], gaps: string[] }`.
- `tailor`: input `{ cv, jobAd }`, output `{ cv: string (markdown), coverLetter: string (markdown), usedFacts: string[] }`.
- `job-search` (optional): input `{ query, location }`, uses `fetchPublic` only on job boards
  whose terms allow it (list the hosts), output `{ jobs: { title, company, url, snippet, postedAt? }[] }`.

**Lead Finder (`lead-finder`)**
- `find-leads`: input `{ business: string, area: string, max: number <= 25 }`, uses
  `fetchPublic` for public business data only (OpenStreetMap Overpass, Estonian Business
  Register open data), output `{ leads: { name, regCode?, website?, email?, phone?, address?, source, score: 0-100, why: string }[] }`.
  Companies only, never private people.
- `outreach`: input `{ business, lead }`, output `{ subject: string, body: string }`.
- `exports`: `csv`, `eml` (one .eml per lead) and `gmail` (compose links). It never sends anything.

**Music Video (`music-video`)**
- `concepts`: input `{ title?, artist?, lyrics?: string, mood?: string }`, output `{ concepts: { name, logline, scenes: string[] }[] }`.
- `metadata`: input the same, output `{ titles: string[], description: string, tags: string[] }`.

Field names above are a starting point: the agent may change them, as long as the
input and output types are exported from `index.ts` and the examples match.

## Handing it over

Tell me when `web/` is committed on the app's main branch. I copy it with
`scripts/sync-cores.sh` (read-only from your repo), run the site's tests against the
examples, and report any contract mismatch back to you.
