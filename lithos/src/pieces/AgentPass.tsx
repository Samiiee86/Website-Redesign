import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Bot, Check, Copy, TabletSmartphone, UserX } from "lucide-react";
import { AndroidLogo, AppleLogo, LinuxLogo, XcodeLogo } from "./OsLogos";
import "./rook-demo.css";
import { PROMPT, RookLogo, useCopied } from "./RookHero";

/* "Built for agents": the fold under the Agent Assurance hero, rebuilt
   from Sameer's screenshot with its copy word for word.

   - Left: label, two-line heading (both lines in black),
     the paragraph, then Copy the agent prompt (copies the Rook setup
     prompt) and "No sign-up form, no card".
   - Right: the agent pass ticket in Retro Glitch (the product look) on a
     painted scene: claimed, 100 free credits, emulator, Linux and macOS,
     and a trial ring counting down while on screen (static with reduced
     motion), over the faded sign-up form it skips. */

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

/* ---------- the agent pass, in Retro Glitch ----------
   Product look from the Retro Glitch file, with the palette the hero demo
   already uses (rook-demo.css, approved past the colour checker). */

const R = 52;
const C = 2 * Math.PI * R;

/* the trial clock as a ring on the ticket's stub */
function TrialRing({ left }: { left: number }) {
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="relative size-32">
      <svg viewBox="0 0 120 120" className="size-32 -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r={R} fill="none" stroke="var(--rg-sel)" strokeWidth="6" />
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke="var(--rg-blue)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - left / TOTAL)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="rg-mono rg-t18 tabular-nums">
          {mm}:{ss}
        </span>
        <span className="rg-t12 text-[var(--rg-muted)]">trial</span>
      </span>
    </div>
  );
}

/* the agent pass: a Retro Glitch ticket over the sign-up form it skips */
function PassVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35 });
  const still = useReducedMotion();
  const left = useClock(seen, still);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Agent assurance pass agt_cd67, claimed: 100 free credits on the emulator, Linux and macOS, with a 60 minute trial. The sign-up form is not needed."
      className="rg rg-sans relative pt-12 text-[var(--rg-ink)] sm:pl-10"
    >
      {/* the sign-up form the agent skips */}
      <div aria-hidden className="rg-r8 absolute left-0 top-0 hidden w-[280px] -rotate-6 border border-[var(--rg-border)] bg-white/80 p-5 sm:block">
        <span className="rg-t16 rg-semi text-[var(--rg-muted)]">Create account</span>
        <span className="mt-4 flex flex-col gap-3">
          <span className="rg-r6 h-9 bg-[var(--rg-tint)]" />
          <span className="rg-r6 h-9 bg-[var(--rg-tint)]" />
          <span className="rg-r6 h-9 w-1/2 bg-[var(--rg-sel)]" />
        </span>
        <span className="absolute -top-3 right-6 rotate-3">
          <span className="rg-chip rg-plain">Not needed</span>
        </span>
      </div>

      {/* the pass */}
      <div className="rg-r8 relative grid grid-cols-1 overflow-hidden border border-[var(--rg-border)] bg-white [box-shadow:var(--tm-shadow-resting-sm)] sm:grid-cols-[minmax(0,1fr)_160px]">
        <div className="flex flex-col p-6">
          <div className="flex flex-wrap items-start gap-3 sm:flex-nowrap">
            <span className="rg-r6 flex size-11 flex-none items-center justify-center border border-[var(--rg-border)] bg-[var(--rg-tint)]">
              <RookLogo s={28} />
            </span>
            <span className="flex flex-col items-start gap-1">
              <span className="rg-t16 rg-semi">Agent assurance</span>
              <span className="rg-mono rg-t12 rg-r6 border border-[var(--rg-border)] bg-[var(--rg-tint)] px-1.5 text-[var(--rg-muted)]">agt_cd67</span>
            </span>
            <span className="ml-auto">
              <span className="rg-chip rg-ok">
                <Check size={12} strokeWidth={2} aria-hidden />
                Claimed
              </span>
            </span>
          </div>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            <span className="rg-big tabular-nums">100</span>
            <span className="rg-t16 whitespace-nowrap text-[var(--rg-muted)]">free credits</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--rg-line)] pt-4">
            <span className="rg-t14 whitespace-nowrap text-[var(--rg-muted)]">Emulator, Linux, macOS</span>
            <span className="ml-auto flex items-center gap-2 text-[var(--rg-ink)]">
              <LinuxLogo title="Linux" size={16} />
              <AppleLogo title="macOS" size={16} />
              <AndroidLogo title="Android emulator" size={16} />
              <XcodeLogo title="iOS Simulator" size={16} />
              <TabletSmartphone size={16} strokeWidth={1.5} aria-label="Devices" />
            </span>
          </div>
        </div>
        {/* the stub, behind a perforated line */}
        <div className="flex items-center justify-center border-t border-dashed border-[var(--rg-border)] p-6 sm:border-l sm:border-t-0">
          <TrialRing left={left} />
        </div>
      </div>
    </div>
  );
}

export default function AgentPass() {
  const { done, copy } = useCopied();
  return (
    <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] [&_svg]:flex-none">
      <div className="flex max-w-[560px] flex-col items-start">
        <span className="flex items-center gap-2 font-mono text-b4 uppercase tracking-[1px] text-muted-foreground">
          <Bot size={16} strokeWidth={1.5} aria-hidden />
          Built for agents
        </span>
        <h2 className="mt-6 text-h2 font-medium text-foreground [text-wrap:balance]">
          <span className="block">Your agent can start testing on its own.</span>
          <span className="block">No account needed.</span>
        </h2>
        <p className="mt-6 text-b1 text-foreground">
          An AI coding agent can start a one-hour Rook CLI trial without a
          TestMu AI account. It runs <code className="font-mono">rook --free-onboarding</code>, solves a small
          challenge, signs in under its own name and tests your agent on your
          machine. Results stay local, and the trial gives you a claim link to
          keep the work before the hour ends.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button type="button" onClick={() => copy(PROMPT)} className="tm-btn tm-btn--primary">
            {done ? <Check size={20} strokeWidth={1.5} aria-hidden /> : <Copy size={20} strokeWidth={1.5} aria-hidden />}
            {done ? "Copied" : "Copy the agent prompt"}
            <span className="sr-only" aria-live="polite">{done ? "Agent prompt copied" : ""}</span>
          </button>
          <span className="flex items-center gap-2 text-b2 text-muted-foreground">
            <UserX size={20} strokeWidth={1.5} aria-hidden />
            No account, no sign-up form
          </span>
        </div>
      </div>
      {/* the screen on a painted scene (the AI test orchestration hero's
          sea cliffs, not used elsewhere on this page) */}
      <div className="relative w-full overflow-hidden p-4 sm:p-8">
        <img src="/kit/aa/scene-sea-cliffs.jpg" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="relative">
          <PassVisual />
        </div>
      </div>
    </div>
  );
}
