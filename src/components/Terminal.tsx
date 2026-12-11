import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { site } from "../data/site";

/**
 * The signature interaction: a tiny terminal you can actually type into.
 * Commands: help, about, projects, contact, whoami, clear (+ a couple of hidden ones).
 *
 * Accessibility:
 *  - the output is an aria-live log so screen readers hear new lines
 *  - a real <input> drives it (mobile keyboards work; tap anywhere to focus)
 *  - ↑/↓ walk command history; clickable chips below mirror every command
 *  - honors prefers-reduced-motion (no entrance animation)
 */

type LineType = "system" | "input" | "output" | "error";
interface Line {
  id: number;
  type: LineType;
  text: string;
  href?: string;
}
type Out = Omit<Line, "id">;

/** The few project fields the `projects` command prints (passed in from Hero.astro). */
export interface TerminalProject {
  title: string;
  status: string;
  slug: string;
}

const PROMPT = `${site.handle}@portfolio:~$`;

const out = (text: string, href?: string): Out => ({ type: "output", text, href });
const err = (text: string): Out => ({ type: "error", text });

interface Command {
  desc: string;
  run: () => Out[];
}

const commands: Record<string, Command> = {
  help: {
    desc: "list everything you can type",
    run: () => [
      out("available commands:"),
      out("  about      — the short version of who I am"),
      out("  projects   — what I've built"),
      out("  contact    — how to reach me"),
      out("  whoami     — one-liner"),
      out("  clear      — wipe the screen"),
      out("  help       — this list"),
      out("tip: ↑/↓ for history. or tap a chip below."),
    ],
  },
  about: {
    desc: "the short version of who I am",
    run: () => [
      out(`${site.name} — ${site.role.toLowerCase()}, ${site.location}.`),
      out("Tallinn-based, trained at KOOD/Jõhvi. TypeScript and Java/Spring Boot, plus Go and Dart."),
      out("I build AI-assisted and own the spec, the rules and the testing."),
      out("By hand too: Apple Rush (solo), and login, data collection and matching in MatchMe (team)."),
      out("full story →", "/about"),
    ],
  },
  contact: {
    desc: "how to reach me",
    run: () => {
      const lines: Out[] = [out(site.email, `mailto:${site.email}`)];
      if (site.links.github) lines.push(out("github →", site.links.github));
      if (site.links.linkedin) lines.push(out("linkedin →", site.links.linkedin));
      return lines;
    },
  },
  whoami: {
    desc: "one-liner",
    run: () => [out(site.tagline)],
  },
  // --- a couple of hidden ones, for the curious ---
  ls: {
    desc: "",
    run: () => [out("about/   projects/   tools/   contact/   secrets/ (locked)")],
  },
  sudo: {
    desc: "",
    run: () => [err("nice try. you don't have permission for that. (yet)")],
  },
};

const BOOT: Out[] = [
  { type: "system", text: `${site.domain} — interactive shell` },
  { type: "system", text: "type 'help' to get started, or tap a command below." },
];

const VISIBLE_COMMANDS = ["help", "about", "projects", "contact", "whoami", "clear"] as const;

export default function Terminal({ projects }: { projects: TerminalProject[] }) {
  const reduce = useReducedMotion();

  // `projects` is built from the prop; every other command is static (see above).
  const allCommands = useMemo<Record<string, Command>>(
    () => ({
      ...commands,
      projects: {
        desc: "what I've built",
        run: () => [
          ...projects.map((p, i) => out(`${i + 1}. ${p.title}`, `/#${p.slug}`)),
          out("+ earlier work: MatchMe, Apple Rush, Terramantes"),
          out("see them →", "/#projects"),
        ],
      },
    }),
    [projects],
  );
  const idRef = useRef(0);
  const nextId = () => ++idRef.current;

  const bootLines = useMemo<Line[]>(
    () => BOOT.map((l) => ({ ...l, id: nextId() })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [lines, setLines] = useState<Line[]>(bootLines);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // keep the newest line in view
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const push = useCallback((items: Out[]) => {
    setLines((prev) => [...prev, ...items.map((i) => ({ ...i, id: nextId() }))]);
  }, []);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      // echo what was typed
      setLines((prev) => [
        ...prev,
        { id: nextId(), type: "input", text: trimmed },
      ]);
      if (!trimmed) return;

      setHistory((prev) => [...prev, trimmed]);
      setHistIndex(null);

      const name = trimmed.split(/\s+/)[0]!.toLowerCase();

      if (name === "clear") {
        setLines([]);
        return;
      }
      const cmd = allCommands[name];
      if (cmd) {
        push(cmd.run());
      } else {
        push([err(`command not found: ${name} — try 'help'`)]);
      }
    },
    [push, allCommands],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const i = histIndex === null ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(i);
      setValue(history[i] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex === null) return;
      const i = histIndex + 1;
      if (i >= history.length) {
        setHistIndex(null);
        setValue("");
      } else {
        setHistIndex(i);
        setValue(history[i] ?? "");
      }
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <LazyMotion features={domAnimation} strict>
    <div className="not-prose">
      {/* window chrome */}
      <div
        // data-theme="dark": the terminal keeps its dark look on the light page too
        data-theme="dark"
        className="overflow-hidden rounded-xl border border-line bg-surface/80 shadow-2xl shadow-shade/40 backdrop-blur on-light:bg-surface"
        onClick={focusInput}
      >
        <div className="flex items-center gap-2 border-b border-line/80 bg-surface-2/60 px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-muted">{PROMPT} </span>
        </div>

        {/* output log */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          className="h-72 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed sm:text-sm"
        >
          {lines.map((line) => {
            const content =
              line.type === "input" ? (
                <span>
                  <span className="text-accent">{PROMPT}</span>{" "}
                  <span className="text-ink">{line.text}</span>
                </span>
              ) : line.href ? (
                <a
                  href={line.href}
                  className="text-accent underline-offset-4 hover:underline"
                  {...(line.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {line.text}
                </a>
              ) : (
                <span
                  className={line.type === "error" ? "text-danger" : "text-muted"}
                >
                  {line.text}
                </span>
              );

            // Boot lines skip the fade-in so they are visible before the script loads.
            return reduce || line.type === "system" ? (
              <div key={line.id} className="whitespace-pre-wrap break-words">
                {content}
              </div>
            ) : (
              <m.div
                key={line.id}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
                className="whitespace-pre-wrap break-words"
              >
                {content}
              </m.div>
            );
          })}

          {/* live prompt */}
          <div className="flex items-center">
            <span className="shrink-0 text-accent">{PROMPT}</span>
            <span className="ml-2 flex-1">
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                aria-label="Type a command, then press Enter"
                className="w-full border-none bg-transparent text-ink caret-accent outline-none placeholder:text-muted/60"
                placeholder="type 'help'"
              />
            </span>
          </div>
        </div>
      </div>

      {/* clickable command chips — discoverability + mobile + a11y fallback */}
      <div className="mt-3 flex flex-wrap gap-2">
        {VISIBLE_COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              if (c === "clear") {
                setLines([]);
              } else {
                runCommand(c);
              }
              focusInput();
            }}
            className="rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
    </LazyMotion>
  );
}
