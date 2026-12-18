import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Apple, Bot, Check, Copy, Lock, Smartphone, UserX } from "lucide-react";
import { PROMPT, useCopied } from "./RookHero";

/* "Built for agents": the fold under the Agent Assurance hero, rebuilt
   from Sameer's screenshot with its copy word for word.

   - Left: label, two-line heading (the second line in the accent blue),
     the paragraph, then Copy the agent prompt (copies the Rook setup
     prompt) and "No sign-up form, no card".
   - Right: a live agent session. What the agent did on its own (found
     Embody, skipped sign-up, started the sandbox), the time and credits it
     has left (counting down while on screen), and where it can run, with
     real phones locked behind an account. Static with reduced motion. */

const Linux = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
    <path d="M12 2.5c-2.6 0-4 2.1-4 4.8 0 1.6-.6 2.6-1.6 4.1C5.3 13 4.5 14.6 4.5 16.6c0 3 3.3 4.9 7.5 4.9s7.5-1.9 7.5-4.9c0-2-.8-3.6-1.9-5.2-1-1.5-1.6-2.5-1.6-4.1 0-2.7-1.4-4.8-4-4.8Z" />
    <ellipse cx="12" cy="15.6" rx="3.1" ry="4" />
    <circle cx="10.6" cy="7.2" r=".6" fill="currentColor" />
    <circle cx="13.4" cy="7.2" r=".6" fill="currentColor" />
    <path d="M10.8 9.2 12 10.2l1.2-1Z" fill="currentColor" />
  </svg>
);

const Android = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <path d="M3.5 17.5a8.5 8.5 0 0 1 17 0Z" fill="currentColor" />
    <path d="m6.5 9.5-2-3M17.5 9.5l2-3" />
    <circle cx="8.6" cy="13.8" r=".9" fill="var(--tm-bg-surface)" stroke="none" />
    <circle cx="15.4" cy="13.8" r=".9" fill="var(--tm-bg-surface)" stroke="none" />
  </svg>
);

const TOTAL = 60 * 60;
const EASE = [0.16, 1, 0.3, 1] as const;

/* the sandbox clock: counts down while on screen; credits drain with it */
function useClock(seen: boolean, still: boolean | null) {
  const [left, setLeft] = useState(TOTAL - 1);
  useEffect(() => {
    if (!seen || still) return;
    const id = setInterval(() => setLeft((s) => (s <= TOTAL - 600 ? TOTAL - 1 : s - 1)), 1000);
    return () => clearInterval(id);
  }, [seen, still]);
  return left;
}

const STEPS = [
  { title: "Found TestMu Embody", meta: "agents.md" },
  { title: "Skipped the sign-up form", meta: "no account, no card" },
  { title: "Started a capped sandbox", meta: "60 min · 100 credits" },
];

const ENVS: { name: string; icon: ReactNode; live: boolean }[] = [
  { name: "Android emulator", icon: <Android />, live: true },
  { name: "Linux", icon: <Linux />, live: true },
  { name: "macOS, iOS Simulator", icon: <Apple size={16} strokeWidth={1.5} aria-hidden />, live: true },
  { name: "Real phones", icon: <Smartphone size={16} strokeWidth={1.5} aria-hidden />, live: false },
];

function Meter({ label, value, unit, part }: { label: string; value: string; unit: string; part: number }) {
  return (
    <div className="flex flex-col gap-3 bg-surface p-5">
      <span className="font-mono text-b4 uppercase tracking-[1px] text-muted-foreground">{label}</span>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-medium tabular-nums text-foreground [font-size:var(--tm-h3-size)] [letter-spacing:var(--tm-h3-tracking)] [line-height:var(--tm-h3-line)]">{value}</span>
        <span className="whitespace-nowrap text-b3 text-muted-foreground">{unit}</span>
      </span>
      <span className="mt-auto h-1 w-full overflow-hidden rounded-full bg-[var(--tm-bg-muted)]">
        <span className="block h-full rounded-full bg-[var(--tm-fg-link)] transition-[width] duration-1000 ease-linear" style={{ width: `${part * 100}%` }} />
      </span>
    </div>
  );
}

function PassVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35 });
  const once = useInView(ref, { amount: 0.35, once: true });
  const still = useReducedMotion();
  const left = useClock(seen, still);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const credits = Math.max(0, 100 - (TOTAL - 1 - left) * 0.05);
  const show = (i: number) =>
    still
      ? { initial: false as const }
      : { initial: { opacity: 0, y: 8 }, animate: once ? { opacity: 1, y: 0 } : undefined, transition: { delay: 0.15 + i * 0.35, duration: 0.45, ease: EASE } };

  return (
    <div ref={ref} className="w-full border border-[var(--tm-border-frame)] bg-surface [box-shadow:var(--tm-shadow-resting-sm)]">
      {/* who: the agent, on its own */}
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--tm-border-frame)] px-5 py-4">
        <span className="flex size-10 flex-none items-center justify-center rounded-full bg-[var(--tm-bg-accent-muted)] text-[var(--tm-fg-link)]">
          <Bot size={20} strokeWidth={1.5} aria-hidden />
        </span>
        <span className="flex flex-col">
          <span className="text-b2 font-medium text-foreground">Agent session</span>
          <span className="font-mono text-b4 text-muted-foreground">agt_cd67</span>
        </span>
        <span className="pill ml-auto flex items-center gap-2 rounded-full border border-[var(--tm-border-frame)] px-3 py-1 text-b4 font-medium text-foreground">
          <UserX size={16} strokeWidth={1.5} aria-hidden />
          No human needed
        </span>
      </div>

      {/* what it did */}
      <ol className="flex flex-col gap-4 px-5 py-5">
        {STEPS.map((st, i) => (
          <motion.li key={st.title} {...show(i)} className="flex items-center gap-3">
            <span className="flex size-6 flex-none items-center justify-center rounded-full bg-[var(--tm-green-000)] text-[var(--tm-fg-success)]">
              <Check size={16} strokeWidth={1.5} aria-hidden />
            </span>
            <span className="text-b3 text-foreground">{st.title}</span>
            <span className="ml-auto hidden whitespace-nowrap font-mono text-b4 text-muted-foreground sm:block">{st.meta}</span>
          </motion.li>
        ))}
      </ol>

      {/* what it has left */}
      <motion.div {...show(3)} className="grid grid-cols-2 gap-px border-y border-[var(--tm-border-frame)] bg-[var(--tm-border-frame)]">
        <Meter label="Time left" value={`${mm}:${ss}`} unit="of 60 min" part={left / TOTAL} />
        <Meter label="Credits" value={credits.toFixed(0)} unit="of 100" part={credits / 100} />
      </motion.div>

      {/* where it can run */}
      <motion.ul {...show(4)} className="grid grid-cols-1 gap-px sm:grid-cols-2 bg-[var(--tm-border-frame)]">
        {ENVS.map((e) => (
          <li key={e.name} className={`flex items-center gap-3 bg-surface px-5 py-4 ${e.live ? "text-foreground" : "text-[var(--tm-fg-subtle)]"}`}>
            {e.icon}
            <span className="min-w-0 truncate text-b3">{e.name}</span>
            {e.live ? (
              <span className="ml-auto flex flex-none items-center gap-1 text-b4 text-[var(--tm-fg-success)]">
                <span className="size-1.5 rounded-full bg-[var(--tm-fg-success)]" />
                Ready
              </span>
            ) : (
              <span className="ml-auto flex flex-none items-center gap-1 text-b4">
                <Lock size={16} strokeWidth={1.5} aria-hidden />
                Account
              </span>
            )}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export default function AgentPass() {
  const { done, copy } = useCopied();
  return (
    <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] [&_svg]:flex-none">
      <div className="flex max-w-[560px] flex-col items-start">
        <span className="flex items-center gap-2 font-mono text-b4 uppercase tracking-[1px] text-muted-foreground">
          <Bot size={16} strokeWidth={1.5} aria-hidden />
          Built for agents
        </span>
        <h2 className="mt-6 text-h2 font-medium text-foreground [text-wrap:balance]">
          <span className="block">Your agent can try it on its own.</span>
          <span className="block text-[var(--tm-fg-link)]">Humanless.</span>
        </h2>
        <p className="mt-6 text-b1 text-foreground">
          An agent can find TestMu Embody, start a capped sandbox and get to
          work without a sign-up form. With no account, a free trial gives the
          agent 60 minutes and 100 credits on the Android emulator, Linux and
          macOS with the iOS Simulator. Real phones need an account, and the
          free plan adds 500 credits once.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button type="button" onClick={() => copy(PROMPT)} className="tm-btn tm-btn--primary">
            {done ? <Check size={20} strokeWidth={1.5} aria-hidden /> : <Copy size={20} strokeWidth={1.5} aria-hidden />}
            {done ? "Copied" : "Copy the agent prompt"}
            <span className="sr-only" aria-live="polite">{done ? "Agent prompt copied" : ""}</span>
          </button>
          <span className="flex items-center gap-2 text-b2 text-muted-foreground">
            <UserX size={20} strokeWidth={1.5} aria-hidden />
            No sign-up form, no card
          </span>
        </div>
      </div>
      <div className="w-full">
        <PassVisual />
      </div>
    </div>
  );
}
