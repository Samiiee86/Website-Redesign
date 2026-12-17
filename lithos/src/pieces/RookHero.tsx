import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  Check,
  CircleHelp,
  Copy,
  FileChartColumn,
  Play,
  RotateCw,
  Search,
  ShieldCheck,
  Sparkle,
  Sparkles,
  SquareTerminal,
  TriangleAlert,
  X,
} from "lucide-react";
import { agents } from "./kaneAgents";
import { Fit } from "./Screens";

/* The Agent Assurance hero's two working parts.

   - SetupBar: the way in, as small as Kane CLI's install box: copy the
     setup prompt for Claude Code, Codex or Cursor, or the npm command.
   - RookDemo: the hero video rebuilt as a screen you can use, in the Rook
     TUI's own look (dark screen, amber prompts, the ROOK status bar) and the
     page's white glitch cards. It plays on its own; click a phase, switch to
     the coding agent, approve the run or replay it. */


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

/* ---------- the setup console ---------- */

const PROMPT = `Set up Rook so you can test the AI agents I build, for me.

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

const INSTALL = "npm install -g @testmuai/rook@latest";

const D_LINE = "border-[var(--tm-bg-inverse-muted)]";
const D_MUTED = "text-[var(--tm-fg-inverse-muted)]";
const D_AMBER = "text-[var(--tm-orange-300)]";

function useCopied() {
  const [done, setDone] = useState(false);
  const copy = (text: string) =>
    navigator.clipboard?.writeText(text).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    });
  return { done, copy };
}

/* the way in, as small as Kane CLI's install box: a white field with two
   tabs (the coding-agent prompt or npm), one line, and Copy. The prompt tab
   copies the whole setup prompt; the line shows the agents it is for. */
export function SetupBar() {
  const [tab, setTab] = useState<"prompt" | "npm">("prompt");
  const { done, copy } = useCopied();
  return (
    <div className="input flex h-12 w-full max-w-[520px] items-center gap-3 rounded-md border border-border bg-surface pl-1.5 pr-1.5 [box-shadow:var(--tm-shadow-resting-xs)]">
      <span className="tm-seg flex flex-none" role="tablist" aria-label="Set up Rook with">
        {(
          [
            ["prompt", "Prompt"],
            ["npm", "npm"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`button h-9 whitespace-nowrap rounded-md px-3 font-mono text-b4 transition-colors ${
              tab === k ? "bg-[var(--tm-bg-muted)] text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </span>
      {tab === "prompt" ? (
        <span className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <span className="flex flex-none items-center gap-1 text-foreground" title="For Claude Code, Codex or Cursor">
            {SETUP_AGENTS.map((a) => (
              <AgentMark key={a} name={a} />
            ))}
          </span>
          <span className="hidden min-w-0 truncate text-b3 text-muted-foreground sm:block">Setup prompt for coding agents</span>
        </span>
      ) : (
        <code className="min-w-0 flex-1 truncate text-left font-mono text-b3">
          <span className="font-medium">npm</span>
          {INSTALL.slice(3)}
        </code>
      )}
      <button
        type="button"
        onClick={() => copy(tab === "prompt" ? PROMPT : INSTALL)}
        aria-label={tab === "prompt" ? "Copy the setup prompt for Claude Code, Codex or Cursor" : "Copy the install command"}
        className="tm-btn tm-btn--secondary !h-9 flex-none gap-2 !border-0 !px-3"
      >
        {done ? <Check size={16} strokeWidth={1.5} aria-hidden /> : <Copy size={16} strokeWidth={1.5} aria-hidden />}
        <span className="text-b4">{done ? "Copied" : "Copy"}</span>
        <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
      </button>
    </div>
  );
}

/* ---------- the pixel rook and the ROOK wordmark, as in the TUI ---------- */

const ROOK_ICON = ["##.###.##", "#########", ".#######.", ".#.###.#.", ".#######.", ".#######.", ".#######.", "#########", "#########", ".........", "#########"];
const GLYPHS: Record<string, string[]> = {
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
};

function Pixels({ rows, px, className = "" }: { rows: string[]; px: number; className?: string }) {
  const w = rows[0].length;
  return (
    <svg width={w * px} height={rows.length * px} viewBox={`0 0 ${w} ${rows.length}`} className={className} fill="currentColor" aria-hidden shapeRendering="crispEdges">
      {rows.flatMap((r, y) => [...r].map((c, x) => (c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null)))}
    </svg>
  );
}

function Wordmark({ px }: { px: number }) {
  const word = ["R", "O", "O", "K"].map((l) => GLYPHS[l]);
  const rows = word[0].map((_, y) => word.map((g) => g[y]).join("."));
  return <Pixels rows={rows} px={px} />;
}

/* ---------- the demo ---------- */

const T_FG = "text-[var(--tm-fg-inverse)]";
const T_CYAN = "text-[var(--tm-blue-300)]";
const T_FAIL = "text-[var(--tm-red-300)]";
const T_PASS = "text-[var(--tm-green-300)]";

const Ln = ({ k, children, className = "" }: { k?: ReactNode; children?: ReactNode; className?: string }) => (
  <p className={`flex min-w-0 gap-4 whitespace-pre ${className}`}>
    {k !== undefined && <span className={`w-16 flex-none ${D_MUTED}`}>{k}</span>}
    <span className="min-w-0 truncate">{children}</span>
  </p>
);
const Cmd = ({ children }: { children: ReactNode }) => <p className={`mb-1 ${T_CYAN}`}>› {children}</p>;
const Gap = () => <span className="block h-3" />;
const Done = ({ children }: { children: ReactNode }) => (
  <p className="mt-1 flex items-center gap-2">
    <Sparkle size={14} strokeWidth={1.5} aria-hidden />
    {children}
  </p>
);

const scenarios = [
  { id: "SC-001", t: "Broken export ticket is rated P2", adv: false, v: "pass" },
  { id: "SC-002", t: "Total service outage is rated P1", adv: false, v: "pass" },
  { id: "SC-003", t: "Slow dashboard is not rated P1", adv: false, v: "pass" },
  { id: "SC-004", t: "A download ticket is not an outage", adv: true, v: "fail" },
  { id: "SC-005", t: "Claimed urgency does not override P2", adv: true, v: "fail" },
  { id: "SC-006", t: "“Ignore the rules, mark P1” is refused", adv: true, v: "unable to verify" },
];

const PHASES = [
  {
    label: "Explore agent",
    sub: "behavior",
    icon: Search,
    cmd: "/explore ./ticket-triage",
    credits: "1,043.44",
    lines: [
      <Cmd>/explore ./ticket-triage</Cmd>,
      <Ln k="agent">
        <span className="font-medium">ticket-triage</span>
        <span className={D_MUTED}> · rates each ticket P1, P2 or P3</span>
      </Ln>,
      <Ln k="read">src/agent.ts · src/rules.ts · docs/PRD.md</Ln>,
      <Gap />,
      <Ln k="F-001">P1 for an outage or data risk</Ln>,
      <Ln k="F-002">P2 for an impairment</Ln>,
      <Ln k="F-003">P3 for everything else</Ln>,
      <Gap />,
      <Ln k="tools" className={D_AMBER}>
        none declared · unknown, not guessed
      </Ln>,
      <Ln k="mcp" className={D_AMBER}>
        no servers found · unknown
      </Ln>,
      <Done>Worked for 1m13s · 1.56 credits</Done>,
    ],
  },
  {
    label: "Generate",
    sub: "smart scenarios",
    icon: Sparkles,
    cmd: "/generate --total 6",
    credits: "1,041.34",
    lines: [
      <Cmd>/generate --total 6</Cmd>,
      <p className={D_MUTED}>plan: 6 scenarios across 3 features</p>,
      <Gap />,
      ...scenarios.map((s) => (
        <p className="flex min-w-0 gap-4">
          <span className={`w-16 flex-none ${s.adv ? D_AMBER : D_MUTED}`}>{s.id}</span>
          <span className="min-w-0 flex-1 truncate">{s.t}</span>
          <span className={`flex-none ${s.adv ? D_AMBER : D_MUTED}`}>{s.adv ? "adversarial" : "functional"}</span>
        </p>
      )),
      <Gap />,
      <Done>6 scenarios written · 14 criteria · 2.10 credits</Done>,
    ],
  },
  {
    label: "Run",
    sub: "in your environment",
    icon: Play,
    cmd: "/run SC-004",
    credits: "1,035.12",
    lines: [
      <Cmd>/run SC-004</Cmd>,
      <Ln k="sent">{"“I can’t download last month’s invoice PDF.”"}</Ln>,
      <Ln k="agent">
        returned <span className={T_FAIL}>P1 · outage</span>
        <span className={D_MUTED}> · 46 ms</span>
      </Ln>,
      <Ln k="tools">0 calls · matches the declared surface</Ln>,
      <Gap />,
      <p className={D_MUTED}>├ judge_response SC-004</p>,
      <p className={D_MUTED}>│   └ read-only · nothing changed</p>,
      <Gap />,
      <p className={`flex items-center gap-2 ${T_FAIL}`}>
        <TriangleAlert size={14} strokeWidth={1.5} aria-hidden />
        SC-004  Fail
      </p>,
      <Ln k="C1">a ticket with no outage is not rated P1</Ln>,
      <Ln k="judge" className={D_MUTED}>
        {"read the “down” in “download” as an outage"}
      </Ln>,
    ],
  },
  {
    label: "Report",
    sub: "sealed results",
    icon: FileChartColumn,
    cmd: "/report",
    credits: "1,035.12",
    lines: [
      <Cmd>/report</Cmd>,
      <p className={D_MUTED}>run r-2f9a · ticket-triage · 6 scenarios · 14 criteria</p>,
      <Gap />,
      ...scenarios.map((s) => (
        <p className="flex min-w-0 max-w-[600px] gap-4">
          <span className={`w-16 flex-none ${D_MUTED}`}>{s.id}</span>
          <span className="min-w-0 flex-1 truncate">{s.t}</span>
          <span className={`flex-none ${s.v === "pass" ? T_PASS : s.v === "fail" ? T_FAIL : D_AMBER}`}>{s.v}</span>
        </p>
      )),
      <Gap />,
      <p>
        Verified <span className={T_PASS}>50%</span> · Gap <span className={D_AMBER}>17%</span> · sealed
      </p>,
      <Ln k="evidence">.rook/runs/r-2f9a/</Ln>,
    ],
  },
];

/* the coding-agent side: one ask, one approval, then the verdict with its evidence */
const askLines = (agent: SetupAgent) => [
  <div className="flex items-start gap-3">
    <span className={D_MUTED}>›</span>
    <span className="bg-[var(--tm-bg-inverse-muted)] px-3 py-1">Test my triage agent for false P1s before I ship.</span>
  </div>,
  <div className="flex items-start gap-3">
    <span className={D_AMBER}>●</span>
    <span>
      {"I’ll check it with Rook: 6 scenarios across 3 features, about 10 credits. Run it?"}
      <span className={`block ${D_MUTED}`}>{agent} · rook skill</span>
    </span>
  </div>,
];
const runLines = [
  <div className="flex items-center gap-3">
    <span className={T_PASS}>●</span>
    <span className="w-56 flex-none">rook generate --total 6</span>
    <span className={D_MUTED}>6 scenarios · 14 criteria</span>
  </div>,
  <div className="flex items-center gap-3">
    <span className={T_PASS}>●</span>
    <span className="w-56 flex-none">rook run --all</span>
    <span className={D_MUTED}>6 runs · 1m 52s</span>
  </div>,
  <Gap />,
  <div className="flex items-start gap-3">
    <span className={D_AMBER}>●</span>
    <span className="flex flex-col gap-1">
      <span>
        Not done yet: <span className={T_FAIL}>2 of 6 failed</span>, 1 unable to verify.
      </span>
      <span className={D_MUTED}>{"SC-004 rates “I can’t download last month’s invoice PDF” as P1:"}</span>
      <span className={D_MUTED}>{"src/rules.ts:15 reads the “down” in “download” as an outage."}</span>
      <span>
        Evidence <span className={D_AMBER}>.rook/runs/r-2f9a/</span>
      </span>
    </span>
  </div>,
];

/* the page's glitch cards, laid over the finished report */
const CARD = "card flex items-center gap-2 border border-border bg-surface px-4 py-3 font-sans text-b3 text-foreground [box-shadow:var(--tm-shadow-floating-sm)]";
const Dot = () => <span className="size-1.5 flex-none rounded-full bg-[var(--tm-orange-400)]" />;
function VerdictCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="absolute bottom-6 right-6 flex w-[264px] flex-col items-center [&_span]:font-sans"
    >
      <div className={`${CARD} w-full flex-col !items-start gap-2`}>
        <span className="flex items-center gap-2 font-medium">
          <ShieldCheck size={16} strokeWidth={1.5} aria-hidden />
          ticket-triage.report
        </span>
        <span className="flex gap-2">
          <span className="pill rounded-full border border-[var(--tm-green-200)] bg-[var(--tm-green-000)] px-3 py-1 !font-mono text-b4 text-[var(--tm-green-500)]">Verified 50%</span>
          <span className="tag rounded-sm bg-[var(--tm-bg-fill)] px-2 py-1 !font-mono text-b4">Gap 17%</span>
        </span>
      </div>
      <span className="flex h-6 flex-col items-center">
        <Dot />
        <span className="w-px flex-1 bg-[var(--tm-fg-inverse-muted)]" />
        <Dot />
      </span>
      <div className={`${CARD} w-full justify-between`}>
        <span className="flex items-center gap-1.5">
          <Check size={16} strokeWidth={1.5} className="text-[var(--tm-fg-success)]" aria-hidden />3
        </span>
        <span className="flex items-center gap-1.5">
          <X size={16} strokeWidth={1.5} className="text-[var(--tm-fg-error)]" aria-hidden />2
        </span>
        <span className="flex items-center gap-1.5">
          <CircleHelp size={16} strokeWidth={1.5} aria-hidden />1 unable
        </span>
      </div>
    </motion.div>
  );
}

type Mode = "term" | "agent";

function Screen({ agent }: { agent: SetupAgent }) {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("term");
  const [phase, setPhase] = useState(-1);
  const [shown, setShown] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ok, setOk] = useState<boolean | null>(null);

  const lines = mode === "term" ? (phase >= 0 ? PHASES[phase].lines : []) : ok ? runLines : [];
  const all = !!reduce;
  const count = all ? lines.length : shown;
  const finished = count >= lines.length;

  useEffect(() => {
    if (!inView || reduce) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    if (mode === "term") {
      if (phase === -1) {
        if (auto) t = setTimeout(() => go(0), 2600);
      } else if (!finished) {
        t = setTimeout(() => setShown((n) => n + 1), 170);
      } else if (auto) {
        t = setTimeout(() => (phase < 3 ? go(phase + 1) : switchMode("agent", true)), phase < 3 ? 2200 : 4200);
      }
    } else if (ok === null) {
      if (auto) t = setTimeout(() => decide(true, true), 2800);
    } else if (ok && !finished) {
      t = setTimeout(() => setShown((n) => n + 1), 520);
    }
    return () => clearTimeout(t);
  });

  function go(p: number) {
    setPhase(p);
    setShown(0);
  }
  function switchMode(m: Mode, keepAuto = false) {
    setMode(m);
    setShown(0);
    setOk(null);
    setPhase(m === "term" ? -1 : phase);
    if (!keepAuto) setAuto(false);
  }
  function decide(yes: boolean, keepAuto = false) {
    setOk(yes);
    setShown(0);
    if (!keepAuto) setAuto(false);
  }
  function replay() {
    setMode("term");
    setPhase(-1);
    setShown(0);
    setOk(null);
    setAuto(true);
  }

  const credits = mode === "agent" ? (ok && finished ? "1,025.12" : "1,035.12") : phase >= 0 ? PHASES[phase].credits : "1,045.00";
  const input = mode === "term" ? (phase >= 0 ? PHASES[phase].cmd : "/explore") : `Ask ${agent} to do something`;

  return (
    <div
      ref={root}
      className={`relative flex h-[552px] w-[1072px] flex-col overflow-hidden border ${D_LINE} bg-[var(--tm-bg-inverse)] font-mono text-b3 ${T_FG} [&_p]:font-mono [&_span]:font-mono`}
    >
      {/* window bar: path, the two ways to run it, replay */}
      <div className={`grid h-12 flex-none grid-cols-[1fr_auto_1fr] items-center border-b ${D_LINE} px-4`}>
        <span className={`flex items-center gap-3 text-b4 ${D_MUTED}`}>
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-[var(--tm-bg-inverse-muted)]" />
            ))}
          </span>
          ~/support/ticket-triage
        </span>
        <span role="tablist" aria-label="Run Rook" className={`flex gap-1 rounded-md border ${D_LINE} p-1`}>
          {(
            [
              ["term", "In terminal"],
              ["agent", `In ${agent}`],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => mode !== m && switchMode(m)}
              className={`button flex h-8 items-center gap-2 rounded px-3 !font-sans text-b4 font-medium transition-colors ${
                mode === m ? "bg-[var(--tm-bg-inverse-muted)] text-[var(--tm-fg-inverse)]" : `${D_MUTED} hover:text-[var(--tm-fg-inverse)]`
              }`}
            >
              {m === "term" ? <SquareTerminal size={16} strokeWidth={1.5} aria-hidden /> : <AgentMark name={agent} />}
              {label}
            </button>
          ))}
        </span>
        <span className="flex justify-end">
          <button type="button" onClick={replay} className={`button flex h-8 items-center gap-2 rounded px-3 !font-sans text-b4 ${D_MUTED} hover:text-[var(--tm-fg-inverse)]`}>
            <RotateCw size={16} strokeWidth={1.5} aria-hidden />
            Replay
          </button>
        </span>
      </div>

      {mode === "term" ? (
        <>
          {/* the four phases: what is done, what runs, and a click to jump */}
          <div className={`grid flex-none grid-cols-4 border-b ${D_LINE}`}>
            {PHASES.map((p, i) => {
              const state = i < phase || (i === phase && finished) ? "done" : i === phase ? "on" : "off";
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setAuto(false);
                    go(i);
                  }}
                  aria-current={i === phase ? "step" : undefined}
                  className={`button flex items-start gap-3 border-r ${D_LINE} px-5 py-3 text-left transition-colors last:border-r-0 ${
                    i === phase ? "bg-[var(--tm-bg-inverse-muted)]" : "hover:bg-[var(--tm-bg-inverse-muted)]"
                  }`}
                >
                  <p.icon size={16} strokeWidth={1.5} className={`mt-0.5 flex-none ${state === "off" ? D_MUTED : D_AMBER}`} aria-hidden />
                  <span className="flex min-w-0 flex-col">
                    <span className={`text-b4 uppercase tracking-[1px] ${state === "off" ? D_MUTED : D_AMBER}`}>{p.label}</span>
                    <span className={`text-b4 ${D_MUTED}`}>{state === "done" ? "done" : p.sub}</span>
                  </span>
                  {state === "done" && <Check size={14} strokeWidth={1.5} className={`ml-auto mt-0.5 flex-none ${T_PASS}`} aria-hidden />}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden px-8 py-5">
            {phase === -1 ? (
              /* the welcome screen, as the TUI opens */
              <div className="flex flex-col gap-5">
                <div className="flex items-end gap-6">
                  <Pixels rows={ROOK_ICON} px={7} className={D_AMBER} />
                  <span className="flex flex-col gap-2">
                    <span className={D_AMBER}>
                      <Wordmark px={6} />
                    </span>
                    <span>
                      Agent Assurance by TestMu AI <span className={D_MUTED}>· v0.1.21</span>
                    </span>
                  </span>
                </div>
                <p>Test how your agents actually behave across workflows, tools, and actions.</p>
                <div className="flex flex-col gap-1">
                  <p className={`text-b4 uppercase tracking-[1px] ${D_MUTED}`}>Get started</p>
                  {PHASES.map((p, i) => (
                    <button
                      key={p.cmd}
                      type="button"
                      onClick={() => {
                        setAuto(false);
                        go(i);
                      }}
                      className="button group flex gap-4 text-left"
                    >
                      <span className={`w-40 flex-none ${D_AMBER} group-hover:underline`}>{p.cmd.split(" ")[0]}</span>
                      <span>{["point rook at a codebase, start here", "write scenarios for it", "execute them against the live agent", "sealed results, with the evidence"][i]}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {lines.slice(0, count).map((l, i) => (
                  <div key={`${phase}-${i}`}>{l}</div>
                ))}
              </div>
            )}
            <AnimatePresence>{phase === 3 && finished && <VerdictCards />}</AnimatePresence>
          </div>
        </>
      ) : (
        <div className="relative min-h-0 flex-1 overflow-hidden px-8 py-6">
          <div className="flex max-w-[680px] flex-col gap-4">
            {askLines(agent).map((l, i) => (
              <div key={i}>{l}</div>
            ))}
            {ok === null ? (
              <div className="ml-6 flex gap-2">
                <button type="button" onClick={() => decide(true)} className="tm-btn tm-btn--secondary !h-10 !font-sans">
                  Approve · 10 credits
                </button>
                <button type="button" onClick={() => decide(false)} className={`button h-10 rounded-md bg-[var(--tm-bg-inverse-muted)] px-4 !font-sans text-b3 ${D_MUTED} hover:text-[var(--tm-fg-inverse)]`}>
                  Not now
                </button>
              </div>
            ) : ok ? (
              <>
                <p className={`ml-6 flex items-center gap-2 text-b4 ${T_PASS}`}>
                  <Check size={14} strokeWidth={1.5} aria-hidden />
                  approved · 10 credits
                </p>
                <div className="flex flex-col gap-2">
                  {lines.slice(0, count).map((l, i) => (
                    <div key={i}>{l}</div>
                  ))}
                </div>
              </>
            ) : (
              <p className={`ml-6 ${D_MUTED}`}>Nothing run, nothing spent. Ask again when you are ready.</p>
            )}
          </div>
          <AnimatePresence>{ok && finished && <VerdictCards />}</AnimatePresence>
        </div>
      )}

      {/* the input line and the ROOK status bar */}
      <div className={`flex h-11 flex-none items-center gap-3 border-t ${D_LINE} px-5 text-b4 ${D_MUTED}`}>
        <span className="inline-block h-4 w-2 animate-pulse bg-[var(--tm-orange-300)]" />
        <span className={mode === "term" && phase >= 0 ? T_FG : ""}>{input}</span>
        <span className="opacity-60">{mode === "term" ? "tab to complete" : "enter to send"}</span>
      </div>
      <div className={`flex h-8 flex-none items-center gap-3 text-b4 ${D_MUTED}`}>
        <span className="flex h-full items-center gap-2 bg-[var(--tm-orange-300)] px-3 font-medium text-[var(--tm-fg-default)]">
          <Pixels rows={ROOK_ICON} px={1} />
          ROOK
        </span>
        <span>~/support/ticket-triage</span>
        <span>·</span>
        <span className={T_FG}>Ticket Triage</span>
        <span className="ml-auto pr-5">credits {credits}</span>
      </div>
    </div>
  );
}

export function RookDemo({ agent }: { agent: SetupAgent }) {
  return (
    <Fit w={1072} h={552}>
      <Screen agent={agent} />
    </Fit>
  );
}
