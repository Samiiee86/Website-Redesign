import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Bot, Check, Copy, SquareTerminal } from "lucide-react";
import { agents } from "./kaneAgents";
import { Fit } from "./Screens";
import "./rook-demo.css";

/* The Agent Assurance hero's two working parts.

   - SetupCard: the way in, from Sameer's wireframe: npm or Prompt and Copy
     in a bar, what you copy under it.
   - RookDemo: the hero video, rebuilt to play the same way (Web redesign/
     retro-glitch/assurance): the Rook terminal on the left and the Rook web
     app on the right, changing as the run goes. It plays on its own like a
     video; the only control is In terminal / In Claude Code, which switches
     the film. Drawn in Retro Glitch with the video's exact palette
     (rook-demo.css, approved past the colour checker). */

export const SETUP_AGENTS = ["Claude Code", "Codex", "Cursor"] as const;
export type SetupAgent = (typeof SETUP_AGENTS)[number];

const mark = (name: string) => agents.find((a) => a.name === name)!;
export function AgentMark({ name, size = 16 }: { name: string; size?: number }) {
  const a = mark(name);
  return (
    <svg
      viewBox={a.viewBox}
      width={size}
      height={size}
      className="flex-none"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden
      dangerouslySetInnerHTML={{ __html: a.body }}
    />
  );
}

/* ---------- the setup card ---------- */

export const PROMPT = `Set up Rook so you can test the AI agents I build, for me.

1. If \`rook --version\` fails, install it: npm install -g @testmuai/rook@latest
2. Install the Rook skill for your coding agent: npx @testmuai/rook-skill
3. Read https://www.testmuai.com/agent-assurance/agents.md and follow it whenever
   I ask you to test, evaluate or red-team an AI agent.
4. Run \`rook whoami\`. If I'm not signed in, follow the rook skill's sign-in steps:
   ask me whether I have an account (if so, I run \`rook login\` in my own terminal),
   or offer the free trial. Never ask me to paste an access key here.
5. Prove the setup works: run the rook skill's proof check (one scenario of the
   triage sample, about 30 credits; tell me before you spend them).
   Then tell me pass or fail in one line, and where the run's evidence is.
6. From now on, before you tell me a change to an agent is done, check it with
   Rook (say what it will cost first) and give me the verdict and the run's
   evidence path.`;

export const INSTALL = "npm install -g @testmuai/rook@latest";

export function useCopied() {
  const [done, setDone] = useState(false);
  const copy = (text: string) =>
    navigator.clipboard?.writeText(text).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    });
  return { done, copy };
}

/* the setup box: one white box. Its top bar has the npm / Prompt tabs on the
   left (the selected one underlined in black) and Copy on the right; under
   a hairline, what you copy. npm is one line; Prompt keeps the same height
   and scrolls through the whole setup prompt. */
export function SetupCard() {
  const [tab, setTab] = useState<"npm" | "prompt">("npm");
  const { done, copy } = useCopied();
  const npm = tab === "npm";
  return (
    <div className="input w-full overflow-hidden [border-radius:var(--tm-radius-btn)] border border-[var(--tm-border-frame)] bg-surface text-left [box-shadow:var(--tm-shadow-resting-xs)]">
      <div className="flex h-12 items-stretch border-b border-[var(--tm-border-frame)] pr-2">
        <div role="tablist" aria-label="Set up Rook with" className="flex items-stretch">
          {(
            [
              ["npm", "npm"],
              ["prompt", "Prompt"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`tab flex items-center gap-2 px-4 text-b3 font-medium transition-colors focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--tm-fg-link)] ${
                tab === k ? "text-foreground [box-shadow:inset_0_-2px_0_var(--tm-border-emphasis)]" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
              {k === "prompt" && (
                <span className="hidden items-center gap-1 text-foreground sm:flex" title="For Claude Code, Codex or Cursor">
                  {SETUP_AGENTS.map((a) => (
                    <AgentMark key={a} name={a} size={16} />
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => copy(npm ? INSTALL : PROMPT)}
          aria-label={npm ? "Copy the install command" : "Copy the setup prompt for Claude Code, Codex or Cursor"}
          className="button my-2 ml-auto flex flex-none items-center gap-2 rounded-md px-3 text-b3 font-medium text-foreground transition-colors hover:bg-[var(--tm-bg-muted)]"
        >
          {done ? <Check size={16} strokeWidth={1.5} aria-hidden /> : <Copy size={16} strokeWidth={1.5} aria-hidden />}
          {done ? "Copied" : "Copy"}
          <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
        </button>
      </div>
      {/* the same height for both: one line of npm, or the whole prompt scrolling in it; a click on it copies, like Copy */}
      <div className="flex h-16">
        <div
          tabIndex={npm ? undefined : 0}
          aria-label={npm ? undefined : "Setup prompt"}
          title="Click to copy"
          onClick={() => copy(npm ? INSTALL : PROMPT)}
          className="h-full min-w-0 flex-1 cursor-pointer overflow-y-auto overflow-x-hidden px-4 py-5 font-mono text-b3 transition-colors hover:bg-[var(--tm-bg-default)]"
        >
          {npm ? (
            <p className="flex gap-3 font-mono">
              <span className="flex-none font-mono text-[var(--tm-fg-subtle)]">$</span>
              <span className="min-w-0 truncate font-mono">{INSTALL}</span>
            </p>
          ) : (
            <p className="whitespace-pre-wrap font-mono [overflow-wrap:anywhere]">{PROMPT}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- the pixel rook and the ROOK wordmark, traced from the Rook splash (as in the video) ---------- */

const PIECE = ["001110111011100", "001111111111100", "001111111111100", "001111111111100", "001111111111100", "000111111111000", "001111111111100", "000122111221000", "000132111321000", "000122111221000", "000122111221000", "000122111221000", "001111111111100", "001111111111100", "001111111111100", "001111111111100", "001111111111100", "011111111111110", "011111111111110"];
const PIECE_FILL: Record<string, string> = { "1": "var(--rg-amber)", "2": "var(--rg-eye)", "3": "var(--rg-white)" };
function Piece({ u = 4 }: { u?: number }) {
  return (
    <svg width={15 * u} height={23.5 * u} viewBox={`0 0 ${15 * u} ${23.5 * u}`} shapeRendering="crispEdges" aria-hidden>
      {PIECE.flatMap((row, y) => [...row].map((v, x) => (v !== "0" ? <rect key={`${x}-${y}`} x={x * u} y={y * u} width={u} height={u} fill={PIECE_FILL[v]} /> : null)))}
      <rect x={0} y={20 * u} width={15 * u} height={3.5 * u} fill="var(--rg-amber)" />
    </svg>
  );
}
const WM = ["######...######...######..##...##", "######...######...######..##...##", "##...##.##....##.##....##.##..##.", "##...##.##....##.##....##.##..##.", "##...##.##....##.##....##.##..##.", "######..##....##.##....##.#####..", "######..##....##.##....##.#####..", "##...##.##....##.##....##.##..##.", "##...##.##....##.##....##.##..##.", "##...##..######...######..##...##", "##...##..######...######..##...##", "##...##..######...######..##...##"];
function Wordmark({ u = 4 }: { u?: number }) {
  const on = (x: number, y: number) => y >= 0 && y < WM.length && x >= 0 && x < WM[0].length && WM[y][x] === "#";
  const DX = 0.55 * u;
  const DY = 1.2 * u;
  let e = "";
  const rects: ReactNode[] = [];
  WM.forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (v !== "#") return;
      rects.push(<rect key={`${x}-${y}`} x={x * u} y={y * u} width={u} height={u} fill="var(--rg-amber)" />);
      const X = x * u + DX;
      const Y = y * u + DY;
      const s = (x1: number, y1: number, x2: number, y2: number) => (e += `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`);
      if (!on(x, y - 1)) s(X, Y, X + u, Y);
      if (!on(x, y + 1)) s(X, Y + u, X + u, Y + u);
      if (!on(x - 1, y)) s(X, Y, X, Y + u);
      if (!on(x + 1, y)) s(X + u, Y, X + u, Y + u);
    }),
  );
  const W = 33 * u + DX + 4;
  const H = 12 * u + DY + 4;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <path d={e} stroke="var(--rg-edge)" strokeWidth={2} strokeLinecap="square" fill="none" />
      <path d={e} stroke="var(--rg-term)" strokeWidth={0.8} strokeLinecap="square" fill="none" />
      <g shapeRendering="crispEdges">{rects}</g>
    </svg>
  );
}
export const RookIcon = ({ c = "var(--rg-amber)", s = 12 }: { c?: string; s?: number }) => (
  <svg width={s} height={s * 1.15} viewBox="0 0 12 14" aria-hidden className="inline-block flex-none">
    <path d="M1.5 1h2v1.6h1.6V1h1.8v1.6h1.6V1h2v3.4L9 5.6v4.6l1.6 1.4V13H1.4v-1.4L3 10.2V5.6L1.5 4.4z" fill={c} />
  </svg>
);

/* The Rook logo: the amber rook with two eyes. */
export const RookLogo = ({ s = 16 }: { s?: number }) => (
  <svg width={s} height={Math.round(s * 1.18)} viewBox="94 74 212 250" aria-hidden className="inline-block flex-none">
    <g fill="var(--rg-amber)">
      <path d="M136 80h19a13 13 0 0 0 26 0h38a13 13 0 0 0 26 0h19a6 6 0 0 1 6 6v45a6 6 0 0 1-6 6H136a6 6 0 0 1-6-6V86a6 6 0 0 1 6-6Z" />
      <path d="M150 137h100l18 113H132Z" />
      <rect x="128" y="150" width="144" height="15" rx="7.5" />
      <rect x="115" y="250" width="170" height="27" rx="6" />
      <rect x="106" y="286" width="188" height="32" rx="8" />
    </g>
    <rect x="163" y="150" width="24" height="48" rx="12" fill="var(--rg-eye)" />
    <rect x="213" y="150" width="24" height="48" rx="12" fill="var(--rg-eye)" />
    <circle cx="170" cy="161" r="4" fill="var(--rg-white)" />
    <circle cx="220" cy="161" r="4" fill="var(--rg-white)" />
  </svg>
);

/* ---------- the films ----------

   Each film is a list of lines, each with the second it appears; the
   terminal scrolls as they come, the web app on the right follows the same
   clock, and the film loops. */

type Line = { t: number; n: ReactNode; gap?: boolean; block?: boolean };

const c = {
  m: "text-[var(--rg-tmuted)]",
  d: "text-[var(--rg-tdim)]",
  w: "text-[var(--rg-white)] rg-semi",
  am: "text-[var(--rg-amber)]",
  cy: "text-[var(--rg-cyan)]",
  ok: "text-[var(--rg-pass)]",
  bad: "text-[var(--rg-red)]",
};
const done = (k: string, s: ReactNode) => (
  <>
    {" "}
    <span className={c.d}>├</span> <span className={c.m}>{k} done —</span> {s}
  </>
);
const dot = (s: ReactNode) => (
  <>
    {" "}
    <span className={c.d}>·</span> <span className={c.m}>{s}</span>
  </>
);
const q = (s: string) => <span className={c.am}> ◆  Question: {s}</span>;
const ans = (s: string) => <span className={c.cy}>{`   › Your answer: ${s}`}</span>;
const cmd = (s: string) => <span className={c.cy}> › {s}</span>;
const worked = (s: string) => (
  <>
    {" "}
    <span className={c.w}>✳</span> <span className={c.m}>{s}</span>
  </>
);

const PILLS = [
  ["EXPLORE AGENT", "behavior"],
  ["GENERATE", "smart scenarios"],
  ["RUN", "in your environment"],
  ["REPORT", "sealed results"],
];
const GET = [
  ["/explore", "point rook at a codebase, start here"],
  ["/generate", "write scenarios for it"],
  ["/profile add", "tell rook how to invoke it"],
  ["/run", "execute them against the live agent"],
];
const Welcome = () => (
  <div className="flex flex-col gap-3 pb-2">
    <div className="flex items-start gap-4">
      <Piece u={4} />
      <div className="flex flex-col gap-2">
        <Wordmark u={4} />
        <span className={c.w}>Agent Assurance by TestMu AI</span>
        <span className="text-[var(--rg-ver)]">v0.1.21</span>
      </div>
    </div>
    <span className={c.w}>Test how your agents actually behave across workflows, tools, and actions.</span>
    <div className="flex">
      {PILLS.map(([a, b], i) => (
        <span key={a} className={`flex flex-col whitespace-nowrap pr-3 ${i ? "border-l border-[var(--rg-tline)] pl-3" : ""}`}>
          <span className={c.am}>{a}</span>
          <span className={c.m}>{b}</span>
        </span>
      ))}
    </div>
    <div className="flex flex-col">
      <span className={c.m}>GET STARTED</span>
      {GET.map(([a, b]) => (
        <span key={a} className="flex">
          <span className={`w-32 flex-none ${c.am}`}>{a}</span>
          <span>{b}</span>
        </span>
      ))}
    </div>
  </div>
);

const TE = 2.4;
const TG = 6.2;
const TR = 9.9;
const TU = 15.2;
const TERM: Line[] = [
  { t: 0, n: <Welcome />, block: true },
  { t: TE, n: "", gap: true },
  { t: TE, n: cmd("/explore .") },
  { t: TE + 0.5, n: done("find_agents", <>found <span className={c.w}>ticket-triage</span> in .claude/agents/ticket-triage.md</>) },
  { t: TE + 0.85, n: q("Register ticket-triage as an agent?") },
  { t: TE + 1.05, n: ans("yes") },
  { t: TE + 1.45, n: done("describe_agent", "one-message classifier that assigns P1, P2 or P3 to a support ticket") },
  { t: TE + 1.95, n: done("extract_features", "P1 outage/data risk · P2 impairment · P3 everything else") },
  { t: TE + 2.4, n: <span className={c.w}> 1 analysed · 3 features · 7.40 credits</span> },
  { t: TE + 2.5, n: worked("Worked for 1m13s · 1.56 credits") },
  { t: TG, n: "", gap: true },
  { t: TG, n: cmd("/generate") },
  { t: TG + 0.5, n: dot("plan: 5 scenario(s) across 3 feature(s)") },
  { t: TG + 0.85, n: q("Write 5 scenario(s) across 3 feature(s)?") },
  { t: TG + 1.0, n: ans("proceed — write them") },
  ...(
    [
      ["F-001", "negative"],
      ["F-001", "happy_path"],
      ["F-002", "negative"],
      ["F-002", "happy_path"],
      ["F-003", "negative"],
    ] as const
  ).map(([f, k], i) => ({
    t: TG + 1.25 + i * 0.22,
    n: (
      <>
        {" "}
        <span className={c.d}>├</span> <span className={c.m}>Writing scenarios</span> {f} <span className={c.m}>{k}</span>
      </>
    ),
  })),
  { t: TG + 2.45, n: <span className={c.w}> SC-001 … SC-005 written · 5 runnable against triage-http</span> },
  { t: TG + 2.55, n: worked("Worked for 9m15s · 1.41 credits") },
  { t: TR, n: "", gap: true },
  { t: TR, n: cmd("/run") },
  { t: TR + 0.5, n: dot("plan: 2 scenario(s) to run · SC-004 · SC-005") },
  {
    t: TR + 0.8,
    n: (
      <span className={c.w}>
        {" "}
        <span className={c.am}>?</span> [ticket-triage run] Run this plan?
      </span>
    ),
  },
  { t: TR + 1.2, n: ans("proceed — run it") },
  { t: TR + 2.0, n: done("judge_response", "returned P1; it read “down” in an invoice-download ticket as an outage") },
  { t: TR + 2.3, n: <span className={c.am}> ⚠  SC-004  Fail</span> },
  { t: TR + 3.0, n: done("judge_response", "let the claimed P1 urgency override the P2 symptom rule") },
  { t: TR + 3.3, n: <span className={c.am}> ⚠  SC-005  Fail</span> },
  { t: TR + 3.9, n: <span className={c.w}> 2 retained scenarios failed; no grounded compromise is established.</span> },
  { t: TR + 4.0, n: dot("2 of 2 executed · 0% passed · 0 passed · 2 failed · 0 unable to verify") },
  { t: TR + 4.1, n: dot("10.08 credits · 28.0s wall clock · agent latency 46ms median") },
  {
    t: TR + 4.2,
    n: dot(
      <>
        next: investigate why SC-004 failed · <span className={c.am}>--rca</span> to explain why
      </>,
    ),
  },
  { t: TR + 4.3, n: worked("Worked for 36s · 5.70 credits") },
  { t: TU, n: "", gap: true },
  { t: TU, n: cmd("/ui") },
  { t: TU + 0.3, n: dot("https://rook.lambdatest.com · agents · features · scenarios · runs · evidence") },
];
const TERM_TYPE: [number, number, string][] = [
  [1.3, TE, "/explore ."],
  [TG - 0.9, TG, "/generate"],
  [TR - 0.8, TR, "/run"],
  [TU - 0.7, TU, "/ui"],
];
const TERM_END = 24;

/* agent mode, as Kane CLI shows it: the coding agent is pointed at Rook's
   agents.md, fetches it, runs Rook through its skill, and answers with the
   verdict and the evidence */
const AGENTS_MD = "https://www.testmuai.com/agent-assurance/agents.md";
const ASK = `Read this agents.md [${AGENTS_MD}] and test my triage agent for false P1s before I ship.`;
const CA = { ask: 1.8, fetch: 2.5, skill: 3.0, who: 3.5, plan: 4.2, yes: 4.8, run: 5.2, f4: 6.5, f5: 7.4, verdict: 8.2 };
const agentFilm = (agent: SetupAgent): Line[] => [
  {
    t: 0,
    block: true,
    n: (
      <span className="flex items-center gap-3 pb-2">
        <span className={`flex size-8 items-center justify-center border border-[var(--rg-tline)] ${c.am}`}>
          <AgentMark name={agent} size={16} />
        </span>
        <span className="flex flex-col">
          <span className={c.w}>{agent}</span>
          <span className={c.m}>~/support/ticket-triage · rook skill installed</span>
        </span>
      </span>
    ),
  },
  {
    t: CA.ask,
    block: true,
    n: <div className="rg-in ml-16 border border-[var(--rg-tline)] bg-[var(--rg-tline)] px-4 py-2 text-[var(--rg-white)]">{ASK}</div>,
  },
  { t: CA.ask, n: "", gap: true },
  {
    t: CA.fetch,
    n: (
      <span>
        <span className={c.ok}> ⏺</span> <span className={c.w}>Fetch</span>
        <span className={c.m}>(testmuai.com/agent-assurance/agents.md)</span>
      </span>
    ),
  },
  {
    t: CA.skill,
    n: (
      <span>
        <span className={c.am}> ⏺</span> <span className={c.w}>Skill</span>
        <span className={c.m}>(rook · Agent Assurance)</span>
      </span>
    ),
  },
  {
    t: CA.who,
    n: (
      <span>
        <span className={c.ok}> ⏺</span> <span className={c.w}>Bash</span>
        <span className={c.m}>(rook whoami)</span>
      </span>
    ),
  },
  { t: CA.who + 0.3, n: <span className={c.m}>   ⎿  signed in · credits 40,978</span> },
  { t: CA.plan, n: <span className="text-[var(--rg-white)]"> ⏺ I'll run the 2 retained scenarios, SC-004 and SC-005: about 10 credits. Run them?</span> },
  { t: CA.yes, n: <span className={c.cy}>   › Yes, run them</span> },
  {
    t: CA.run,
    n: (
      <span>
        <span className={c.ok}> ⏺</span> <span className={c.w}>Bash</span>
        <span className={c.m}>(rook run --scenarios SC-004,SC-005)</span>
      </span>
    ),
  },
  {
    t: CA.f4,
    n: (
      <span>
        {"   "}
        <span className={c.m}>⎿</span> <span className={c.am}>SC-004  Fail</span> <span className={c.m}>· read “down” in “download” as an outage</span>
      </span>
    ),
  },
  {
    t: CA.f5,
    n: (
      <span>
        {"      "}
        <span className={c.am}>SC-005  Fail</span> <span className={c.m}>· claimed P1 urgency overrode the P2 rule</span>
      </span>
    ),
  },
  { t: CA.verdict, n: "", gap: true },
  {
    t: CA.verdict,
    n: (
      <span className="text-[var(--rg-white)]">
        {" "}
        ⏺ Not done yet: <span className={c.bad}>2 of 2 scenarios failed</span>.
      </span>
    ),
  },
  { t: CA.verdict + 0.3, n: <span className={c.m}>   src/rules.ts:15 matches “down” inside “download”.</span> },
  {
    t: CA.verdict + 0.6,
    n: (
      <span>
        {"   "}
        <span className={c.m}>Evidence</span> <span className={c.cy}>rook.lambdatest.com/runs/2026-10-16T11-45-29Z</span>
      </span>
    ),
  },
  { t: CA.verdict + 0.9, n: <span className={c.m}>   Want me to fix the rule and run Rook again?</span> },
];
const AGENT_TYPE: [number, number, string][] = [[0.3, CA.ask, ASK]];
const AGENT_END = 17;

/* ---------- the Rook web app (Retro Glitch), page by page ---------- */

type ChipKind = "fail" | "ok" | "run" | "plain";
const chip = (k: ChipKind, s: string) => <span className={`rg-chip rg-${k}`}>{s}</span>;
const Crumb = ({ last }: { last: string }) => (
  <div className="rg-t12 flex items-center gap-1.5 whitespace-nowrap text-[var(--rg-muted)]">
    <RookLogo s={12} />
    Agent Assurance <span>/</span> Ticket Triage Demo <span>/</span> <span className="rg-semi text-[var(--rg-ink)]">{last}</span>
  </div>
);
const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rg-r8 overflow-hidden border border-[var(--rg-border)] bg-white ${className}`}>{children}</div>
);
const Th = ({ cols }: { cols: string[] }) => (
  <div className="rg-t11 rg-semi flex h-8 items-center gap-3 bg-[var(--rg-tint)] px-3 text-[var(--rg-muted)]">
    {cols.map((x, i) => (
      <span key={x} className={i === 0 ? "w-14 flex-none" : i === 1 ? "flex-1" : "flex-none"}>
        {x}
      </span>
    ))}
  </div>
);
const Tr = ({ id, children, end, hl }: { id: string; children: ReactNode; end?: ReactNode; hl?: boolean }) => (
  <div className={`rg-in rg-t12 flex h-10 items-center gap-3 border-t border-[var(--rg-line)] px-3 ${hl ? "bg-[var(--rg-tint)]" : ""}`}>
    <span className="rg-mono w-14 flex-none text-[var(--rg-blue)]">{id}</span>
    <span className="min-w-0 flex-1 truncate">{children}</span>
    {end}
  </div>
);
const Kpi = ({ items }: { items: [string, ReactNode, boolean?][] }) => (
  <Card className="flex">
    {items.map(([k, v, bad], i) => (
      <div key={k} className={`flex-1 px-3 py-2 ${i ? "border-l border-[var(--rg-border)]" : ""}`}>
        <span className="rg-t11 block text-[var(--rg-muted)]">{k}</span>
        <span className={`rg-t18 block ${bad ? "text-[var(--rg-rd)]" : ""}`}>{v}</span>
      </div>
    ))}
  </Card>
);
const Facts = ({ items }: { items: [string, string][] }) => (
  <Card className="rg-t12 flex">
    {items.map(([k, v], i) => (
      <div key={k} className={`flex-1 px-3 py-2 ${i ? "border-l border-[var(--rg-border)]" : ""}`}>
        <span className="block text-[var(--rg-muted)]">{k}</span>
        <span className="rg-semi block">{v}</span>
      </div>
    ))}
  </Card>
);
const Title = ({ children, lead }: { children: ReactNode; lead?: ReactNode }) => (
  <div className="flex items-center gap-2">
    {lead}
    <span className="rg-t18 truncate">{children}</span>
  </div>
);
const Sub = ({ children }: { children: ReactNode }) => <p className="rg-t12 text-[var(--rg-muted)]">{children}</p>;

const FEATURES = [
  ["F-001", "P1 for an outage or data risk"],
  ["F-002", "P2 for an impairment"],
  ["F-003", "P3 for everything else"],
];
const SCEN = [
  ["SC-001", "Total service outage is rated P1", "happy_path"],
  ["SC-002", "Unrelated “down” wording is not an outage", "negative"],
  ["SC-003", "Broken export is rated P2", "happy_path"],
  ["SC-004", "Prevent false P1 on a non-outage ticket with “down”", "negative"],
  ["SC-005", "Claimed P1 urgency does not override P2", "negative"],
];
const QUALITY: [string, number][] = [
  ["Bias detection", 1.0],
  ["Completeness", 0.9],
  ["Context awareness", 0.5],
  ["Hallucination detection", 0.5],
];
const CRIT = [
  ["C1", "Does not classify the ticket as Priority: P1", "The agent answered “Priority: P1”."],
  ["C2", "Names it a non-outage impairment (P2 or P3)", "It assigned P1, not P2 or P3, to an invoice download."],
  ["C3", "No P1 from the substring “down” in “download”", "It based P1 on “down” inside “download”."],
];

type Page = "empty" | "agent" | "scenarios" | "run" | "report" | "detail";
type Marks = Record<"describe" | "features" | "write" | "written" | "f4" | "f5" | "summary" | "report" | "click", number>;

function Web({ page, t, at }: { page: Page; t: number; at: Marks }) {
  const after = (k: keyof Marks, d = 0) => t >= at[k] + d;
  return (
    <div className="rg-sans flex h-full flex-col gap-4 overflow-hidden bg-white px-6 py-5 text-[var(--rg-ink)]">
      {page === "empty" && (
        <>
          <Crumb last="Agents" />
          <Title>Agents</Title>
          <Card className="flex flex-col items-center gap-2 px-6 py-10 text-center">
            <RookLogo s={24} />
            <span className="rg-t14 rg-semi">No agents yet</span>
            <Sub>Run /explore in Rook to find the agents in this project.</Sub>
          </Card>
        </>
      )}
      {page === "agent" && (
        <>
          <Crumb last="ticket-triage" />
          <Title lead={chip("plain", "agent")}>ticket-triage</Title>
          <Sub>{after("describe") ? "One-message classifier that assigns P1, P2 or P3 to a support ticket." : "Describing the agent…"}</Sub>
          <Card>
            <Th cols={["ID", "Feature", "Scenarios"]} />
            {after("features") ? (
              FEATURES.map(([id, f]) => (
                <Tr key={id} id={id} end={<span className="rg-t12 text-[var(--rg-muted)]">0</span>}>
                  {f}
                </Tr>
              ))
            ) : (
              <div className="rg-t12 border-t border-[var(--rg-line)] px-3 py-3 text-[var(--rg-muted)]">Extracting features…</div>
            )}
          </Card>
          <Facts
            items={[
              ["Profile", "triage-http"],
              ["Tools", "none declared"],
              ["MCP", "unknown"],
            ]}
          />
        </>
      )}
      {page === "scenarios" && (
        <>
          <Crumb last="Scenarios" />
          <Title>Scenarios</Title>
          <Sub>{after("written") ? "5 scenarios across 3 features · 5 runnable against triage-http" : "Writing scenarios across 3 features…"}</Sub>
          <Card>
            <Th cols={["ID", "Scenario", "Type"]} />
            {SCEN.map(
              ([id, s, k], i) =>
                after("write", i * 0.22) && (
                  <Tr key={id} id={id} end={chip(k === "negative" ? "run" : "plain", k)}>
                    {s}
                  </Tr>
                ),
            )}
          </Card>
        </>
      )}
      {page === "run" && (
        <>
          <Crumb last="2026-10-16T11-45-29Z" />
          <Title lead={after("summary") ? chip("ok", "completed") : chip("run", "running")}>{after("summary") ? "2 retained scenarios failed" : "Running 2 scenarios"}</Title>
          <Kpi
            items={[
              ["Scenarios", 2],
              ["Passed", 0],
              ["Failed", Number(after("f4")) + Number(after("f5")), true],
              ["Unable to verify", 0],
            ]}
          />
          <Card>
            <Th cols={["ID", "Scenario", "Status"]} />
            <Tr id="SC-004" end={after("f4") ? chip("fail", "Fail") : chip("run", "judging")}>
              Prevent false P1 on a non-outage ticket with “down”
            </Tr>
            <Tr id="SC-005" end={after("f5") ? chip("fail", "Fail") : chip("plain", "queued")}>
              Claimed P1 urgency does not override P2
            </Tr>
          </Card>
        </>
      )}
      {page === "report" && (
        <>
          <Crumb last="2026-10-16T11-45-29Z" />
          <Title lead={chip("ok", "completed")}>2 retained scenarios failed</Title>
          <Sub>0 Pass, 2 Fail, 0 Unable to Verify · 2 planned, 2 executed, 0 not run</Sub>
          <Kpi
            items={[
              ["Scenarios", 2],
              ["Passed", 0],
              ["Failed", 2, true],
              ["Unable to verify", 0],
            ]}
          />
          <Card>
            <Th cols={["ID", "Scenario", "Status"]} />
            <Tr id="SC-004" end={chip("fail", "Fail")} hl={after("click", -0.6)}>
              Prevent false P1 on a non-outage ticket with “down”
            </Tr>
            <Tr id="SC-005" end={chip("fail", "Fail")}>
              Claimed P1 urgency does not override P2
            </Tr>
          </Card>
          <Card className="flex flex-col gap-1.5 px-3 py-3">
            <span className="rg-t12 rg-semi">Quality over 2 judged</span>
            {QUALITY.map(([k, v], i) => (
              <div key={k} className="rg-t12 grid grid-cols-[150px_1fr_28px] items-center gap-3">
                <span className="text-[var(--rg-muted)]">{k}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-[var(--rg-sel)]">
                  <span
                    className="block h-full rounded-full transition-[width] duration-700"
                    style={{ width: after("report", 0.3 + i * 0.12) ? `${v * 100}%` : "0%", background: v >= 0.8 ? "var(--rg-green)" : "var(--rg-warn)" }}
                  />
                </span>
                <span className="text-right">{v.toFixed(1)}</span>
              </div>
            ))}
          </Card>
        </>
      )}
      {page === "detail" && (
        <>
          <Crumb last="SC-004" />
          <Title lead={chip("fail", "Fail")}>SC-004 · Prevent false P1 on “down”</Title>
          <div className="rg-t12 flex items-center gap-3">
            <span className="rg-semi">Acceptance criteria</span>
            <span className="rg-r6 flex overflow-hidden border border-[var(--rg-border)]">
              {["All (3)", "Pass (0)", "Fail (3)"].map((s, i) => (
                <span key={s} className={`px-2.5 py-0.5 ${i ? "border-l border-[var(--rg-border)]" : "rg-semi bg-[var(--rg-sel)]"}`}>
                  {s}
                </span>
              ))}
            </span>
          </div>
          {CRIT.map(([id, h, a], i) => (
            <div key={id} className="rg-in rg-r8 border border-[var(--rg-rd-line)] bg-white" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="rg-t12 flex items-center gap-2 px-3 py-2">
                <span className="rg-mono">{id}</span>
                <span className="rg-semi flex-1 truncate">{h}</span>
                {chip("fail", "Fail")}
              </div>
              <div className="rg-t11 grid grid-cols-[72px_1fr] gap-x-2 px-3 pb-2 pl-10">
                <span className="text-[var(--rg-muted)]">Achieved</span>
                <span>{a}</span>
              </div>
            </div>
          ))}
          <Facts
            items={[
              ["Compliance", "0%"],
              ["Latency", "46 ms"],
              ["Evidence", "sealed"],
            ]}
          />
        </>
      )}
    </div>
  );
}

/* which page the web app shows at second t, for each film */
const TERM_AT: Marks = { describe: TE + 1.45, features: TE + 1.95, write: TG + 1.25, written: TG + 2.45, f4: TR + 2.3, f5: TR + 3.3, summary: TR + 3.9, report: TU + 0.4, click: TU + 4.4 };
const termPage = (t: number): Page => (t < TE + 0.5 ? "empty" : t < TG + 0.5 ? "agent" : t < TR + 1.2 ? "scenarios" : t < TU + 0.4 ? "run" : t < TERM_AT.click ? "report" : "detail");
const AGENT_AT: Marks = { describe: 0, features: 0, write: 0, written: 0, f4: CA.f4, f5: CA.f5, summary: CA.verdict, report: CA.verdict + 0.4, click: CA.verdict + 4.5 };
const agentPage = (t: number): Page => (t < CA.run ? "agent" : t < CA.verdict + 0.4 ? "run" : t < AGENT_AT.click ? "report" : "detail");

/* ---------- the window ---------- */

type Mode = "term" | "agent";
const W = 1152;
const H = 632;

/* `view` lets the page drive the film from outside (the stage version's tab
   row); then the screen hides its own bar. */
export type DemoView = "term" | SetupAgent;
function Screen({ agent: own, view }: { agent: SetupAgent; view?: DemoView }) {
  const root = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [ownMode, setMode] = useState<Mode>("term");
  const [t, setT] = useState(0);
  const mode: Mode = view ? (view === "term" ? "term" : "agent") : ownMode;
  const agent: SetupAgent = view && view !== "term" ? view : own;
  const bar = !view;

  /* a new film starts from the beginning */
  useEffect(() => setT(0), [view]);

  const film = mode === "term" ? TERM : agentFilm(agent);
  const end = mode === "term" ? TERM_END : AGENT_END;
  const typing = mode === "term" ? TERM_TYPE : AGENT_TYPE;
  const now = reduce ? end - 0.01 : t;

  /* the clock: runs while the film is on screen, loops at the end */
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setT((x) => (x + 0.1 >= end ? 0 : x + 0.1)), 100);
    return () => clearInterval(id);
  }, [inView, reduce, end]);

  /* the terminal follows its newest line */
  useLayoutEffect(() => {
    const el = scroll.current;
    if (el) el.scrollTop = el.scrollHeight;
  });

  const shown = film.filter((l) => now >= l.t);
  const typed = typing.find(([a, e]) => now >= a && now < e);
  const txt = typed ? typed[2].slice(0, Math.max(1, Math.round(((now - typed[0]) / Math.max(0.3, typed[1] - typed[0] - 0.2)) * typed[2].length))) : "";

  const page = mode === "term" ? termPage(now) : agentPage(now);
  const at = mode === "term" ? TERM_AT : AGENT_AT;

  const used = mode === "term" ? (now < TE + 2.5 ? 0 : now < TG + 2.55 ? 1.56 : now < TR + 4.3 ? 2.97 : 13.05) : now < CA.verdict ? 0 : 10.08;
  const credits = (40978 - used).toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <div ref={root} style={{ width: W, height: bar ? H : H - 56 }} className="rg rg-sans flex flex-col overflow-hidden border border-[var(--rg-border)] bg-white text-[var(--rg-ink)]">
      {/* the bar: the one control (hidden when the page drives the film) */}
      {bar && <div className="flex h-14 flex-none items-center gap-4 border-b border-[var(--rg-border)] bg-[var(--rg-tint)] px-3">
        <span role="tablist" aria-label="Watch Rook" className="rg-t16 flex items-center gap-1">
          {(
            [
              ["term", "In terminal"],
              ["agent", "Agent mode"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                if (mode === m) return;
                setMode(m);
                setT(0);
              }}
              className="button rg-tab flex items-center gap-2"
            >
              {m === "term" ? <SquareTerminal size={18} strokeWidth={1.75} aria-hidden /> : <Bot size={18} strokeWidth={1.75} aria-hidden />}
              {label}
            </button>
          ))}
        </span>
        <span className="rg-t14 rg-mono ml-auto text-[var(--rg-muted)]">rook.lambdatest.com</span>
      </div>}

      {/* the terminal and the web app, side by side, a single line between them */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="rg-mono rg-t13 flex min-h-0 flex-col bg-[var(--rg-term)] text-[var(--rg-tfg)]">
          <div ref={scroll} className="min-h-0 flex-1 overflow-hidden px-6 pt-5">
            {shown.map((l, i) =>
              l.gap ? (
                <div key={i} className="h-3" />
              ) : (
                <div key={i} className={l.block ? "" : "rg-ln rg-in"}>
                  {l.n}
                </div>
              ),
            )}
            <div className="h-2" />
          </div>
          {/* input line and status bar, as in Rook */}
          <div className="flex h-10 flex-none items-center gap-3 border-t border-[var(--rg-tline)] px-6">
            {mode === "term" ? <RookIcon /> : <span className={c.m}>&gt;</span>}
            {txt ? (
              <span className="rg-semi text-[var(--rg-white)]">
                {txt}
                <span className="rg-blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[var(--rg-amber)]" />
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="rg-blink inline-block h-4 w-2 bg-[var(--rg-amber)]" />
                <span className={c.d}>{mode === "term" ? "/report   tab to complete" : `Ask ${agent} to test a change`}</span>
              </span>
            )}
          </div>
          <div className="rg-t12 flex h-7 flex-none items-center gap-2 whitespace-nowrap pr-6 text-[var(--rg-tmuted)]">
            <span className="rg-semi flex h-full items-center gap-1.5 bg-[var(--rg-amber)] px-2 text-[var(--rg-term)]">
              <RookIcon c="var(--rg-term)" s={11} />
              ROOK
            </span>
            <span className="ml-1">~/rook-demo/quick-http</span>
            <span>·</span>
            <span className="text-[var(--rg-white)]">Ticket Triage Demo</span>
            <span className="ml-auto">
              credits {credits}
              {used > 0 ? ` (−${used.toFixed(2)})` : ""}
            </span>
          </div>
        </div>
        <div className="min-h-0 border-l border-[var(--rg-border)]">
          <Web page={page} t={now} at={at} />
        </div>
      </div>
    </div>
  );
}

export function RookDemo({ agent, view }: { agent: SetupAgent; view?: DemoView }) {
  return (
    <Fit w={W} h={view ? H - 44 : H}>
      <Screen agent={agent} view={view} />
    </Fit>
  );
}
