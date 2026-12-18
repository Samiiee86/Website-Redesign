import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Apple, Bot, Check, Copy, Lock, Smartphone, UserX } from "lucide-react";
import "./rook-demo.css";
import { PROMPT, useCopied } from "./RookHero";

/* "Built for agents": the fold under the Agent Assurance hero, rebuilt
   from Sameer's screenshot with its copy word for word.

   - Left: label, two-line heading (the second line in the accent blue),
     the paragraph, then Copy the agent prompt (copies the Rook setup
     prompt) and "No sign-up form, no card".
   - Right: the TestMu Embody sandbox screen in Retro Glitch (the product
     look): started by an agent with no sign-up or card, the time and
     credits left (counting down while on screen), and the environments,
     with real phones locked behind an account. Static with reduced motion. */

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

/* ---------- the TestMu Embody sandbox screen, in Retro Glitch ----------
   Product look from the Retro Glitch file, with the palette the hero demo
   already uses (rook-demo.css, approved past the colour checker). */

type Kind = "ok" | "run" | "plain";
const Chip = ({ k, children }: { k: Kind; children: ReactNode }) => <span className={`rg-chip rg-${k}`}>{children}</span>;
const RgCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rg-r8 overflow-hidden border border-[var(--rg-border)] bg-white ${className}`}>{children}</div>
);
const I = { size: 16, strokeWidth: 1.875, "aria-hidden": true } as const;

const ENVS: { name: string; spec: string; icon: ReactNode; state: "boot" | "ready" | "locked" }[] = [
  { name: "Android emulator", spec: "Pixel 8 · Android 15", icon: <Android />, state: "boot" },
  { name: "Linux", spec: "Ubuntu 24.04 · Chrome", icon: <Linux />, state: "ready" },
  { name: "macOS", spec: "iOS Simulator · iPhone 16", icon: <Apple {...I} />, state: "ready" },
  { name: "Real phones", spec: "Needs an account", icon: <Smartphone {...I} />, state: "locked" },
];

function Meter({ label, value, part }: { label: string; value: ReactNode; part: number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2 px-4 py-3">
      <span className="rg-t11 text-[var(--rg-muted)]">{label}</span>
      <span className="rg-t18 flex flex-wrap items-baseline gap-x-1 tabular-nums">{value}</span>
      <span className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--rg-sel)]">
        <span className="block h-full rounded-full bg-[var(--rg-green)] transition-[width] duration-1000 ease-linear" style={{ width: `${part * 100}%` }} />
      </span>
    </div>
  );
}

function PassVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35 });
  const still = useReducedMotion();
  const left = useClock(seen, still);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const spent = TOTAL - 1 - left;
  const credits = Math.max(0, 100 - spent * 0.05);
  const booted = still || spent >= 2;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="TestMu Embody sandbox started by an agent: no sign-up form, no card, 60 minutes and 100 credits on the Android emulator, Linux and macOS with the iOS Simulator. Real phones need an account."
      className="rg rg-sans rg-r8 w-full overflow-hidden border border-[var(--rg-border)] bg-white text-[var(--rg-ink)] [box-shadow:var(--tm-shadow-resting-sm)]"
    >
      {/* app bar */}
      <div className="flex h-12 items-center gap-3 border-b border-[var(--rg-border)] bg-[var(--rg-tint)] px-4">
        <span className="rg-t12 flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-[var(--rg-muted)]">
          <Bot size={14} strokeWidth={1.875} className="flex-none text-[var(--rg-orange)]" aria-hidden />
          TestMu Embody <span>/</span> <span className="hidden sm:inline">Sandboxes</span> <span className="hidden sm:inline">/</span>
          <span className="rg-mono rg-semi truncate text-[var(--rg-ink)]">agt_cd67</span>
        </span>
        <span className="ml-auto">
          <Chip k="plain">Free trial</Chip>
        </span>
      </div>

      <div className="flex flex-col gap-4 bg-white p-4 sm:p-5">
        {/* title */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="rg-t18">Agent sandbox</span>
          {booted ? <Chip k="ok">Running</Chip> : <Chip k="run">Starting</Chip>}
          <span className="rg-t12 ml-auto hidden text-[var(--rg-muted)] sm:inline">Started by an agent, no human</span>
        </div>

        {/* how it got in */}
        <RgCard className="rg-t12 grid grid-cols-1 sm:grid-cols-3">
          {[
            ["Started by", <span className="rg-mono">agt_cd67</span>],
            ["Sign-up form", <span className="flex items-center gap-1"><UserX size={14} strokeWidth={1.875} className="text-[var(--rg-muted)]" aria-hidden />Skipped</span>],
            ["Card", <span className="flex items-center gap-1"><Check size={14} strokeWidth={1.875} className="text-[var(--rg-green-t)]" aria-hidden />Not needed</span>],
          ].map(([k, v], i) => (
            <div key={k as string} className={`flex min-w-0 items-center justify-between gap-3 px-4 py-3 sm:block ${i ? "border-t border-[var(--rg-border)] sm:border-l sm:border-t-0" : ""}`}>
              <span className="block text-[var(--rg-muted)]">{k}</span>
              <span className="rg-semi block truncate">{v}</span>
            </div>
          ))}
        </RgCard>

        {/* what it has left */}
        <RgCard className="flex">
          <Meter label="Time left" value={<>{mm}:{ss} <span className="rg-t12 font-normal text-[var(--rg-muted)]">of 60 min</span></>} part={left / TOTAL} />
          <div className="border-l border-[var(--rg-border)]" />
          <Meter label="Credits left" value={<>{credits.toFixed(0)} <span className="rg-t12 font-normal text-[var(--rg-muted)]">of 100</span></>} part={credits / 100} />
        </RgCard>

        {/* where it can run */}
        <RgCard>
          <div className="rg-t11 rg-semi flex h-8 items-center bg-[var(--rg-tint)] px-4 text-[var(--rg-muted)]">
            <span className="flex-1">Environment</span>
            <span>Status</span>
          </div>
          {ENVS.map((e) => {
            const locked = e.state === "locked";
            return (
              <div key={e.name} className={`rg-t12 flex h-12 items-center gap-3 border-t border-[var(--rg-line)] px-4 ${locked ? "bg-[var(--rg-tint)]" : ""}`}>
                <span className={`flex-none ${locked ? "text-[var(--rg-muted)]" : "text-[var(--rg-ink)]"}`}>{e.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className={`rg-semi block ${locked ? "text-[var(--rg-muted)]" : ""}`}>{e.name}</span>
                  <span className="rg-t11 hidden truncate text-[var(--rg-muted)] sm:block">{e.spec}</span>
                </span>
                {locked ? (
                  <Chip k="plain">
                    <Lock size={10} strokeWidth={2} aria-hidden />
                    Account
                  </Chip>
                ) : e.state === "boot" ? (
                  booted ? <Chip k="ok">Running</Chip> : <Chip k="run">Booting</Chip>
                ) : (
                  <Chip k="plain">Ready</Chip>
                )}
              </div>
            );
          })}
        </RgCard>
      </div>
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
      {/* the screen on a painted scene (the AI test orchestration hero's
          sea cliffs, not used elsewhere on this page) */}
      <div className="relative w-full overflow-hidden p-4 sm:p-10">
        <img src="/kit/aa/scene-sea-cliffs.jpg" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="relative">
          <PassVisual />
        </div>
      </div>
    </div>
  );
}
