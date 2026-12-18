import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Apple, Bot, Check, Copy, MonitorSmartphone, Smartphone, UserX } from "lucide-react";
import { PROMPT, useCopied } from "./RookHero";

/* "Built for agents": the fold under the Agent Assurance hero, rebuilt
   from Sameer's screenshot with its copy word for word.

   - Left: label, two-line heading (the second line in the accent blue),
     the paragraph, then Copy the agent prompt (copies the Rook setup
     prompt) and "No sign-up form, no card".
   - Right: an agent pass ticket over a faded sign-up form stamped
     "Not needed". The trial ring counts down from 59:59 while it is on
     screen (static with reduced motion). */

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
const R = 56;
const C = 2 * Math.PI * R;

function TrialRing() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [left, setLeft] = useState(TOTAL - 1);
  useEffect(() => {
    if (!seen || still) return;
    const id = setInterval(() => setLeft((s) => (s <= 1 ? TOTAL - 1 : s - 1)), 1000);
    return () => clearInterval(id);
  }, [seen, still]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div ref={ref} className="relative size-32" role="img" aria-label={`Trial time left ${mm} minutes ${ss} seconds`}>
      <svg viewBox="0 0 128 128" className="size-32 -rotate-90" aria-hidden>
        <circle cx="64" cy="64" r={R} fill="none" stroke="var(--tm-border-muted)" strokeWidth="5" />
        <circle
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke="var(--tm-fg-link)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - left / TOTAL)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-h5 font-medium tabular-nums text-foreground">
          {mm}:{ss}
        </span>
        <span className="text-b4 text-muted-foreground">trial</span>
      </span>
    </div>
  );
}

function PassVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[600px] pt-12 sm:pl-12">
      {/* the sign-up form the agent skips */}
      <div
        aria-hidden
        className="absolute left-0 top-0 hidden w-[300px] -rotate-6 border border-[var(--tm-border-frame)] bg-surface p-6 opacity-60 sm:block"
      >
        <span className="text-h5 font-medium text-[var(--tm-fg-subtle)]">Create account</span>
        <span className="mt-4 flex flex-col gap-3">
          <span className="h-10 rounded-md bg-[var(--tm-bg-fill)]" />
          <span className="h-10 rounded-md bg-[var(--tm-bg-fill)]" />
          <span className="h-10 rounded-md bg-[var(--tm-bg-fill)]" />
          <span className="h-10 w-1/2 rounded-md bg-[var(--tm-bg-muted)]" />
        </span>
        <span className="pill absolute -top-4 right-6 rotate-3 rounded-full border border-[var(--tm-border-frame)] bg-surface px-3 py-1 text-b4 font-medium text-[var(--tm-fg-subtle)]">
          Not needed
        </span>
      </div>

      {/* the agent pass */}
      <div className="relative grid grid-cols-1 border border-[var(--tm-border-frame)] bg-surface [box-shadow:var(--tm-shadow-resting-sm)] sm:grid-cols-[minmax(0,1fr)_160px]">
        <div className="flex flex-col p-6">
          <div className="flex flex-wrap items-start gap-3">
            <span className="flex size-12 flex-none items-center justify-center rounded-md bg-[var(--tm-bg-inverse)] text-[var(--tm-fg-inverse)]">
              <Bot size={20} strokeWidth={1.5} aria-hidden />
            </span>
            <span className="flex flex-col items-start gap-1">
              <span className="whitespace-nowrap text-b2 font-medium text-foreground">Agent pass</span>
              <span className="tag rounded-sm bg-[var(--tm-bg-muted)] px-2 font-mono text-b4 text-muted-foreground">agt_cd67</span>
            </span>
            <span className="pill ml-auto flex items-center gap-1 rounded-full bg-[var(--tm-green-000)] px-3 py-1 text-b4 font-medium text-[var(--tm-fg-success)]">
              <Check size={16} strokeWidth={1.5} aria-hidden />
              Claimed
            </span>
          </div>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="font-medium text-foreground [font-size:var(--tm-h1-size)] [letter-spacing:var(--tm-h1-tracking)] [line-height:var(--tm-h1-line)]">100</span>
            <span className="text-b2 text-muted-foreground">free credits</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--tm-border-frame)] pt-4">
            <span className="whitespace-nowrap text-b3 text-muted-foreground">Emulator, Linux, macOS</span>
            <span className="ml-auto flex items-center gap-2 text-foreground" title="Linux, macOS, Android emulator, iOS Simulator">
              <Linux />
              <Apple size={16} strokeWidth={1.5} aria-hidden />
              <Android />
              <MonitorSmartphone size={16} strokeWidth={1.5} aria-hidden />
              <Smartphone size={16} strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        </div>
        {/* the stub, behind a perforated line */}
        <div className="relative flex items-center justify-center border-t border-dashed border-[var(--tm-border-default)] p-6 sm:border-l sm:border-t-0">
          <span className="absolute -top-3 left-1/2 hidden size-6 -translate-x-1/2 rounded-full border border-[var(--tm-border-frame)] bg-background sm:left-[-12px] sm:block sm:translate-x-0" />
          <span className="absolute -bottom-3 left-[-12px] hidden size-6 rounded-full border border-[var(--tm-border-frame)] bg-background sm:block" />
          <TrialRing />
        </div>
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
      <div className="w-full">
        <PassVisual />
      </div>
    </div>
  );
}
