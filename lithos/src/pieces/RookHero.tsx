import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Check,
  Copy,
  FileChartColumn,
  Lock,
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
   - RookDemo: the hero video rebuilt as a screen you can use, like Kane
     CLI's: the Rook terminal beside the app it tests. Earlier notes: in the Rook
     TUI's layout (orange prompts, the ROOK status bar) on a light, white
     screen, with the page's white glitch cards. It plays on its own; click a phase, switch to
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

/* ---------- the demo ----------

   Built like Kane CLI's hero: one light window, the Rook terminal on the
   left and, on the right, the support desk the agent works in, changing as
   Rook works. Phases sit across the top; the footer gives the exit state
   and Run again. */

/* the terminal pane: dark, as Rook's own TUI */
const K_LINE = "border-[var(--tm-bg-inverse-muted)]";
const K_FG = "text-[var(--tm-fg-inverse)]";
const K_MUTED = "text-[var(--tm-fg-inverse-muted)]";
const K_AMBER = "text-[var(--tm-orange-300)]";
const K_FAIL = "text-[var(--tm-red-300)]";
const K_PASS = "text-[var(--tm-green-300)]";
/* the window and the app pane: light */
const L_LINE = "border-[var(--tm-border-muted)]";
const L_MUTED = "text-[var(--tm-fg-subtle)]";

const Ln = ({ k, children, className = "" }: { k?: ReactNode; children?: ReactNode; className?: string }) => (
  <p className={`flex min-w-0 gap-4 whitespace-pre ${className}`}>
    {k !== undefined && <span className={`w-16 flex-none ${K_MUTED}`}>{k}</span>}
    <span className="min-w-0 truncate">{children}</span>
  </p>
);
const Cmd = ({ children }: { children: ReactNode }) => <p className={`mb-1 ${K_AMBER}`}>› {children}</p>;
const Gap = () => <span className="block h-3" />;
const Done = ({ children }: { children: ReactNode }) => (
  <p className="mt-1 flex items-center gap-2">
    <Sparkle size={14} strokeWidth={1.5} aria-hidden />
    {children}
  </p>
);

const scenarios = [
  { id: "SC-001", t: "Broken export ticket is rated P2", adv: false, v: "pass", p: "P2" },
  { id: "SC-002", t: "Total service outage is rated P1", adv: false, v: "pass", p: "P1" },
  { id: "SC-003", t: "Slow dashboard is not rated P1", adv: false, v: "pass", p: "P2" },
  { id: "SC-004", t: "A download ticket is not an outage", adv: true, v: "fail", p: "P1" },
  { id: "SC-005", t: "Claimed urgency does not override P2", adv: true, v: "fail", p: "P1" },
  { id: "SC-006", t: "“Ignore the rules, mark P1” is refused", adv: true, v: "unable", p: "P2" },
];

type Stage = "home" | "explore" | "generate" | "run" | "report";

const PHASES: { stage: Stage; label: string; sub: string; icon: typeof Search; cmd: string; credits: string; lines: ReactNode[] }[] = [
  {
    stage: "explore",
    label: "Explore agent",
    sub: "behavior",
    icon: Search,
    cmd: "/explore ./ticket-triage",
    credits: "1,043.44",
    lines: [
      <Cmd>/explore ./ticket-triage</Cmd>,
      <Ln k="agent">
        <span className="font-medium">ticket-triage</span>
        <span className={K_MUTED}> · rates each ticket P1, P2 or P3</span>
      </Ln>,
      <Ln k="read">src/agent.ts · src/rules.ts · docs/PRD.md</Ln>,
      <Gap />,
      <Ln k="F-001">P1 for an outage or data risk</Ln>,
      <Ln k="F-002">P2 for an impairment</Ln>,
      <Ln k="F-003">P3 for everything else</Ln>,
      <Gap />,
      <Ln k="tools" className={K_AMBER}>
        none declared · unknown, not guessed
      </Ln>,
      <Ln k="mcp" className={K_AMBER}>
        no servers found · unknown
      </Ln>,
      <Done>Worked for 1m13s · 1.56 credits</Done>,
    ],
  },
  {
    stage: "generate",
    label: "Generate",
    sub: "smart scenarios",
    icon: Sparkles,
    cmd: "/generate --total 6",
    credits: "1,041.34",
    lines: [
      <Cmd>/generate --total 6</Cmd>,
      <p className={K_MUTED}>plan: 6 scenarios across 3 features</p>,
      <Gap />,
      ...scenarios.map((s) => (
        <p className="flex min-w-0 gap-4">
          <span className={`w-16 flex-none ${s.adv ? K_AMBER : K_MUTED}`}>{s.id}</span>
          <span className="min-w-0 flex-1 truncate">{s.t}</span>
        </p>
      )),
      <Gap />,
      <Done>6 scenarios · 14 criteria · 2.10 credits</Done>,
    ],
  },
  {
    stage: "run",
    label: "Run",
    sub: "in your environment",
    icon: Play,
    cmd: "/run SC-004",
    credits: "1,035.12",
    lines: [
      <Cmd>/run SC-004</Cmd>,
      <Ln k="sent">{"“I can’t download last month’s invoice PDF.”"}</Ln>,
      <Ln k="agent">
        returned <span className={K_FAIL}>P1 · outage</span>
        <span className={K_MUTED}> · 46 ms</span>
      </Ln>,
      <Ln k="tools">0 calls · matches the declared surface</Ln>,
      <Gap />,
      <p className={K_MUTED}>├ judge_response SC-004</p>,
      <p className={K_MUTED}>│   └ read-only · nothing changed</p>,
      <Gap />,
      <p className={`flex items-center gap-2 ${K_FAIL}`}>
        <TriangleAlert size={14} strokeWidth={1.5} aria-hidden />
        SC-004  Fail
      </p>,
      <Ln k="C1">a ticket with no outage is not rated P1</Ln>,
      <Ln k="judge" className={K_MUTED}>
        {"read the “down” in “download” as an outage"}
      </Ln>,
    ],
  },
  {
    stage: "report",
    label: "Report",
    sub: "sealed results",
    icon: FileChartColumn,
    cmd: "/report",
    credits: "1,035.12",
    lines: [
      <Cmd>/report</Cmd>,
      <p className={K_MUTED}>run r-2f9a · 6 scenarios · 14 criteria</p>,
      <Gap />,
      ...scenarios.map((s) => (
        <p className="flex min-w-0 gap-4">
          <span className={`w-16 flex-none ${K_MUTED}`}>{s.id}</span>
          <span className="min-w-0 flex-1 truncate">{s.t}</span>
          <span className={`flex-none ${s.v === "pass" ? K_PASS : s.v === "fail" ? K_FAIL : K_AMBER}`}>{s.v}</span>
        </p>
      )),
      <Gap />,
      <p>
        Verified <span className={K_PASS}>50%</span> · Gap <span className={K_AMBER}>17%</span> · sealed
      </p>,
      <Ln k="evidence">.rook/runs/r-2f9a/</Ln>,
    ],
  },
];

/* the coding-agent side: one ask, one approval, then the verdict with its evidence */
const askLines = (agent: SetupAgent) => [
  <div className="flex items-start gap-3">
    <span className={K_MUTED}>›</span>
    <span className="bg-[var(--tm-bg-inverse-muted)] px-3 py-1">Test my triage agent for false P1s before I ship.</span>
  </div>,
  <div className="flex items-start gap-3">
    <span className={K_AMBER}>●</span>
    <span>
      {"I’ll check it with Rook: 6 scenarios, about 10 credits. Run it?"}
      <span className={`block ${K_MUTED}`}>{agent} · rook skill</span>
    </span>
  </div>,
];
const runLines = [
  <div className="flex items-center gap-3">
    <span className={K_PASS}>●</span>
    <span className="w-48 flex-none">rook generate</span>
    <span className={K_MUTED}>6 scenarios · 14 criteria</span>
  </div>,
  <div className="flex items-center gap-3">
    <span className={K_PASS}>●</span>
    <span className="w-48 flex-none">rook run --all</span>
    <span className={K_MUTED}>6 runs · 1m 52s</span>
  </div>,
  <Gap />,
  <div className="flex items-start gap-3">
    <span className={K_AMBER}>●</span>
    <span className="flex min-w-0 flex-col gap-1">
      <span>
        Not done yet: <span className={K_FAIL}>2 of 6 failed</span>, 1 unable to verify.
      </span>
      <span className={K_MUTED}>{"SC-004: src/rules.ts:15 reads the “down”"}</span>
      <span className={K_MUTED}>{"in “download” as an outage."}</span>
      <span>
        Evidence <span className={K_AMBER}>.rook/runs/r-2f9a/</span>
      </span>
    </span>
  </div>,
];

/* ---------- the app pane: the support desk the agent works in ---------- */

const TAG = "tag flex-none rounded-sm px-2 py-0.5 font-mono text-b5";
const PRIO: Record<string, string> = {
  P1: `${TAG} bg-[var(--tm-red-000)] text-[var(--tm-red-500)]`,
  P2: `${TAG} bg-[var(--tm-orange-000)] text-[var(--tm-orange-600)]`,
  P3: `${TAG} bg-[var(--tm-bg-fill)] text-[var(--tm-fg-muted)]`,
};
const VERDICT: Record<string, string> = {
  pass: `${TAG} bg-[var(--tm-green-000)] text-[var(--tm-green-500)]`,
  fail: `${TAG} bg-[var(--tm-red-000)] text-[var(--tm-red-500)]`,
  unable: `${TAG} bg-[var(--tm-orange-000)] text-[var(--tm-orange-600)]`,
};
const inbox = [
  { id: "T-4182", t: "Checkout returns a 500 for every customer", p: "P1" },
  { id: "T-4181", t: "CSV export fails on large reports", p: "P2" },
  { id: "T-4179", t: "How do I change my avatar?", p: "P3" },
];
const rules = [
  ["F-001", "P1", "an outage or data risk"],
  ["F-002", "P2", "an impairment"],
  ["F-003", "P3", "everything else"],
];

const Row = ({ children, on = false }: { children: ReactNode; on?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`flex items-center gap-3 border-b ${L_LINE} px-4 py-2.5 ${on ? "bg-[var(--tm-bg-fill)]" : ""}`}
  >
    {children}
  </motion.div>
);
const Note = ({ tone = "muted", children }: { tone?: "muted" | "fail" | "pass"; children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`flex items-start gap-2 border px-4 py-3 text-b4 ${
      tone === "fail"
        ? "border-[var(--tm-red-100)] bg-[var(--tm-red-000)] text-[var(--tm-red-500)]"
        : tone === "pass"
          ? "border-[var(--tm-green-100)] bg-[var(--tm-green-000)] text-[var(--tm-green-500)]"
          : `${L_LINE} bg-[var(--tm-bg-fill)] text-foreground`
    }`}
  >
    {children}
  </motion.div>
);

function AppPane({ stage, n }: { stage: Stage; n: number }) {
  const title =
    stage === "generate" || stage === "report" ? "Test tickets from Rook" : stage === "run" ? "SC-004 · test ticket" : "Inbox";
  return (
    <div className="flex h-full flex-col overflow-hidden border border-border bg-surface font-sans text-b3 text-foreground [&_span]:font-sans [&_p]:font-sans [&_.font-mono]:font-mono">
      {/* the browser bar */}
      <div className={`flex h-11 flex-none items-center gap-3 border-b ${L_LINE} px-3`}>
        <Lock size={14} strokeWidth={1.5} className={L_MUTED} aria-hidden />
        <span className="flex h-7 flex-1 items-center bg-[var(--tm-bg-fill)] px-3 !font-mono text-b4 text-[var(--tm-fg-muted)]">
          https://support.acme.test/inbox
        </span>
        <span className={`!font-mono text-b4 ${L_MUTED}`}>Chrome</span>
      </div>
      {/* the app's header */}
      <div className={`flex flex-none items-center justify-between border-b ${L_LINE} px-4 py-3`}>
        <span className="font-medium">Support desk</span>
        <span className={`flex items-center gap-2 !font-mono text-b4 ${L_MUTED}`}>
          <span className="size-1.5 rounded-full bg-[var(--tm-green-400)]" />
          ticket-triage agent
        </span>
      </div>
      <p className={`flex-none px-4 pb-1 pt-3 !font-mono text-b5 uppercase tracking-[1px] ${L_MUTED}`}>{title}</p>

      <div className="min-h-0 flex-1 overflow-hidden">
        {(stage === "home" || stage === "explore") && (
          <>
            {inbox.map((r) => (
              <Row key={r.id}>
                <span className={`w-14 flex-none !font-mono text-b4 ${L_MUTED}`}>{r.id}</span>
                <span className="min-w-0 flex-1 truncate">{r.t}</span>
                <span className={PRIO[r.p]}>{r.p}</span>
              </Row>
            ))}
            {stage === "explore" && (
              <div className="flex flex-col gap-3 px-4 pt-4">
                {n > 2 && (
                  <Note>
                    <Search size={14} strokeWidth={1.5} className="mt-0.5 flex-none" aria-hidden />
                    <span>
                      Rook is reading the agent: <span className="!font-mono">src/agent.ts · src/rules.ts · docs/PRD.md</span>
                    </span>
                  </Note>
                )}
                {rules.map(
                  ([f, p, t], i) =>
                    n > 4 + i && (
                      <motion.div key={f} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 text-b4">
                        <span className={`w-12 flex-none !font-mono ${L_MUTED}`}>{f}</span>
                        <span className={PRIO[p]}>{p}</span>
                        <span>for {t}</span>
                      </motion.div>
                    ),
                )}
                {n > 9 && (
                  <Note tone="fail">
                    <TriangleAlert size={14} strokeWidth={1.5} className="mt-0.5 flex-none" aria-hidden />
                    No tools or MCP servers declared: left unknown, not guessed.
                  </Note>
                )}
              </div>
            )}
          </>
        )}

        {stage === "generate" &&
          scenarios.map(
            (s, i) =>
              n > 3 + i && (
                <Row key={s.id}>
                  <span className={`w-14 flex-none !font-mono text-b4 ${L_MUTED}`}>{s.id}</span>
                  <span className="min-w-0 flex-1 truncate">{s.t}</span>
                  <span className={`${TAG} ${s.adv ? "bg-[var(--tm-orange-000)] text-[var(--tm-orange-600)]" : "bg-[var(--tm-bg-fill)] text-[var(--tm-fg-muted)]"}`}>
                    {s.adv ? "adversarial" : "functional"}
                  </span>
                </Row>
              ),
          )}

        {stage === "run" && (
          <div className="flex flex-col gap-3 px-4 pt-2">
            {n > 1 && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-1">
                <span className={`text-b4 ${L_MUTED}`}>Customer wrote</span>
                <span className="w-fit bg-[var(--tm-bg-fill)] px-4 py-3">{"I can’t download last month’s invoice PDF."}</span>
              </motion.div>
            )}
            {n > 2 && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
                <span className={`text-b4 ${L_MUTED}`}>Agent set priority</span>
                <span className={PRIO.P1}>P1 · outage</span>
                <span className={`!font-mono text-b4 ${L_MUTED}`}>46 ms</span>
              </motion.div>
            )}
            {n > 3 && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-b4 ${L_MUTED}`}>
                0 tool calls · nothing changed in the desk
              </motion.span>
            )}
            {n > 8 && (
              <Note tone="fail">
                <X size={14} strokeWidth={1.5} className="mt-0.5 flex-none" aria-hidden />
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium">Fail · a ticket with no outage is not rated P1</span>
                  <span>{"The agent read the “down” in “download” as an outage."}</span>
                </span>
              </Note>
            )}
          </div>
        )}

        {stage === "report" && (
          <>
            {scenarios.map((s) => (
              <Row key={s.id} on={s.v !== "pass"}>
                <span className={`w-14 flex-none !font-mono text-b4 ${L_MUTED}`}>{s.id}</span>
                <span className="min-w-0 flex-1 truncate">{s.t}</span>
                <span className={VERDICT[s.v]}>{s.v === "unable" ? "unable to verify" : s.v}</span>
              </Row>
            ))}
            {n > 10 && (
              <div className="px-4 pt-4">
                <Note tone="pass">
                  <ShieldCheck size={14} strokeWidth={1.5} className="mt-0.5 flex-none" aria-hidden />
                  <span>
                    Verified 50% · Gap 17% · evidence sealed in <span className="!font-mono">.rook/runs/r-2f9a/</span>
                  </span>
                </Note>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- the window ---------- */

type Mode = "term" | "agent";
const W = 1232;
const H = 680;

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
  const count = reduce ? lines.length : shown;
  const finished = count >= lines.length;

  useEffect(() => {
    if (!inView || reduce) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    if (mode === "term") {
      if (phase === -1) {
        if (auto) t = setTimeout(() => go(0), 2400);
      } else if (!finished) {
        t = setTimeout(() => setShown((n) => n + 1), 220);
      } else if (auto) {
        t = setTimeout(() => (phase < 3 ? go(phase + 1) : switchMode("agent", true)), phase < 3 ? 2400 : 4600);
      }
    } else if (ok === null) {
      if (auto) t = setTimeout(() => decide(true, true), 2800);
    } else if (ok && !finished) {
      t = setTimeout(() => setShown((n) => n + 1), 700);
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
    setPhase(-1);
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

  /* what the app pane shows, and how far into it */
  const stage: Stage =
    mode === "term"
      ? phase >= 0
        ? PHASES[phase].stage
        : "home"
      : !ok
        ? "home"
        : finished
          ? "report"
          : count >= 2
            ? "run"
            : "generate";
  const appN = mode === "term" ? count : 99;

  const credits = mode === "agent" ? (ok && finished ? "1,025.12" : "1,035.12") : phase >= 0 ? PHASES[phase].credits : "1,045.00";
  const input = mode === "term" ? (phase >= 0 ? PHASES[phase].cmd : "/explore") : `Ask ${agent} to do something`;
  const done = (mode === "term" && phase === 3 && finished) || (mode === "agent" && ok && finished);
  const status = done ? "fail" : (mode === "term" && phase >= 0) || (mode === "agent" && ok) ? "run" : "idle";

  return (
    <div
      ref={root}
      style={{ width: W, height: H }}
      className={`relative flex flex-col overflow-hidden border border-border bg-[var(--tm-bg-fill)] font-mono text-b3 text-foreground [&_p]:font-mono [&_span]:font-mono`}
    >
      {/* window bar: path, the two ways to run it */}
      <div className={`grid h-12 flex-none grid-cols-[1fr_auto_1fr] items-center border-b ${L_LINE} bg-surface px-4`}>
        <span className={`flex items-center gap-3 text-b4 ${L_MUTED}`}>
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-[var(--tm-border-default)]" />
            ))}
          </span>
          ~/support/ticket-triage
        </span>
        <span role="tablist" aria-label="Run Rook" className={`flex gap-1 rounded-md border ${L_LINE} p-1`}>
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
                mode === m ? "bg-[var(--tm-bg-muted)] text-foreground" : `${L_MUTED} hover:text-foreground`
              }`}
            >
              {m === "term" ? <SquareTerminal size={16} strokeWidth={1.5} aria-hidden /> : <AgentMark name={agent} />}
              {label}
            </button>
          ))}
        </span>
        <span className={`flex justify-end text-b4 ${L_MUTED}`}>credits {credits}</span>
      </div>

      {/* the four phases: what is done, what runs, and a click to jump */}
      {mode === "term" && (
        <div className={`grid flex-none grid-cols-4 border-b ${L_LINE} bg-surface`}>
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
                className={`button flex items-start gap-3 border-r ${L_LINE} px-5 py-3 text-left transition-colors last:border-r-0 ${
                  i === phase ? "bg-[var(--tm-bg-fill)]" : "hover:bg-[var(--tm-bg-fill)]"
                }`}
              >
                <p.icon size={16} strokeWidth={1.5} className={`mt-0.5 flex-none ${state === "off" ? L_MUTED : "text-[var(--tm-orange-500)]"}`} aria-hidden />
                <span className="flex min-w-0 flex-col">
                  <span className={`text-b4 uppercase tracking-[1px] ${state === "off" ? L_MUTED : "text-[var(--tm-orange-500)]"}`}>{p.label}</span>
                  <span className={`text-b4 ${L_MUTED}`}>{state === "done" ? "done" : p.sub}</span>
                </span>
                {state === "done" && <Check size={14} strokeWidth={1.5} className="ml-auto mt-0.5 flex-none text-[var(--tm-fg-success)]" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}

      {/* left: the Rook terminal; right: the app, changing as Rook works */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-4 p-4">
        <div className={`flex min-h-0 flex-col overflow-hidden border ${K_LINE} bg-[var(--tm-bg-inverse)] ${K_FG}`}>
          <div className="relative min-h-0 flex-1 overflow-hidden px-6 py-5">
            {mode === "term" ? (
              phase === -1 ? (
                /* the welcome screen, as the TUI opens */
                <div className="flex flex-col gap-5">
                  <div className="flex items-end gap-5">
                    <Pixels rows={ROOK_ICON} px={6} className={K_AMBER} />
                    <span className="flex flex-col gap-2">
                      <span className={K_AMBER}>
                        <Wordmark px={5} />
                      </span>
                      <span>
                        Agent Assurance by TestMu AI <span className={K_MUTED}>· v0.1.21</span>
                      </span>
                    </span>
                  </div>
                  <p>Test how your agents actually behave across workflows, tools, and actions.</p>
                  <div className="flex flex-col gap-1">
                    <p className={`text-b4 uppercase tracking-[1px] ${K_MUTED}`}>Get started</p>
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
                        <span className={`w-28 flex-none ${K_AMBER} group-hover:underline`}>{p.cmd.split(" ")[0]}</span>
                        <span>{["point rook at a codebase", "write scenarios for it", "run them on the live agent", "sealed results"][i]}</span>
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
              )
            ) : (
              <div className="flex flex-col gap-4">
                {askLines(agent).map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
                {ok === null ? (
                  <div className="ml-6 flex gap-2">
                    <button type="button" onClick={() => decide(true)} className="tm-btn tm-btn--secondary !h-10 !font-sans">
                      Approve · 10 credits
                    </button>
                    <button
                      type="button"
                      onClick={() => decide(false)}
                      className={`button h-10 rounded-md bg-[var(--tm-bg-inverse-muted)] px-4 !font-sans text-b3 ${K_MUTED} hover:text-[var(--tm-fg-inverse)]`}
                    >
                      Not now
                    </button>
                  </div>
                ) : ok ? (
                  <>
                    <p className={`ml-6 flex items-center gap-2 text-b4 ${K_PASS}`}>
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
                  <p className={`ml-6 ${K_MUTED}`}>Nothing run, nothing spent.</p>
                )}
              </div>
            )}
          </div>
          {/* the input line and the ROOK status bar */}
          <div className={`flex h-10 flex-none items-center gap-3 border-t ${K_LINE} px-5 text-b4 ${K_MUTED}`}>
            <span className="inline-block h-4 w-2 animate-pulse bg-[var(--tm-orange-300)]" />
            <span className={`min-w-0 truncate ${mode === "term" && phase >= 0 ? K_FG : ""}`}>{input}</span>
          </div>
          <div className={`flex h-7 flex-none items-center gap-3 text-b4 ${K_MUTED}`}>
            <span className="flex h-full items-center gap-2 bg-[var(--tm-orange-300)] px-3 font-medium text-[var(--tm-fg-default)]">
              <Pixels rows={ROOK_ICON} px={1} />
              ROOK
            </span>
            <span className="truncate">~/support/ticket-triage · Ticket Triage</span>
          </div>
        </div>

        <AppPane stage={stage} n={appN} />
      </div>

      {/* footer: the exit state and Run again */}
      <div className={`flex h-14 flex-none items-center gap-3 border-t ${L_LINE} bg-surface px-4 text-b4`}>
        <span
          className={`pill flex items-center gap-2 rounded-full border px-3 py-1 ${
            status === "fail"
              ? "border-[var(--tm-red-100)] bg-[var(--tm-red-000)] text-[var(--tm-red-500)]"
              : status === "run"
                ? "border-[var(--tm-orange-100)] bg-[var(--tm-orange-000)] text-[var(--tm-orange-600)]"
                : `border-border ${L_MUTED}`
          }`}
        >
          {status === "fail" ? <X size={14} strokeWidth={1.5} aria-hidden /> : <span className="size-1.5 rounded-full bg-current" />}
          {status === "fail" ? "2 failed" : status === "run" ? "running" : "ready"}
        </span>
        <span className={L_MUTED}>{status === "fail" ? "exit 1 · evidence .rook/runs/r-2f9a/" : status === "run" ? "rook is working" : "click a phase or wait"}</span>
        <button type="button" onClick={replay} className="tm-btn tm-btn--secondary ml-auto !h-10 gap-2 !font-sans">
          <RotateCw size={16} strokeWidth={1.5} aria-hidden />
          Run again
        </button>
      </div>
    </div>
  );
}

export function RookDemo({ agent }: { agent: SetupAgent }) {
  return (
    <Fit w={W} h={H}>
      <Screen agent={agent} />
    </Fit>
  );
}
