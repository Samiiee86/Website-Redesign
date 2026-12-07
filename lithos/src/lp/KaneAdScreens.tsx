import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDashed,
  CornerDownRight,
  ExternalLink,
  Folder,
  Footprints,
  GitBranch,
  Link2,
  ListChecks,
  Mic,
  MousePointerClick,
  Paperclip,
  Pencil,
  Play,
  RefreshCw,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  Wand2,
  Watch,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import "./retro-glitch.css";

/* KaneAI product screens for the /lp/kane-ai ad page, drawn in the Retro
   Glitch design system (the real KaneAI app: Figma jxunc0ljQa3mKVki8K5kj9
   and the Auteur 2.0 frames). Palette, font and type come from
   retro-glitch.css (.rg scope); no TestMu tokens inside the screens.
   No app sidebar or top bar, as Sameer asked. Frames copied:
   - omni box ("What is your objective today?")
   - Authoring Steps with the Google Chrome panel
   - Test Manager > Bulk automate (node 6638:79516)
   Each screen is drawn at a fixed size and scaled by Fit. */

export const SHOT = { w: 840, h: 593 };
export const WIDE = { w: 840, h: 432 };

const ICON = "/kit/atp/icons";
const FG = "text-[var(--rg-fg)]";
const SUB = "text-[var(--rg-fg-muted)]";
const ICO = "text-[var(--rg-fg-subtle)]";
const LINE = "border-[var(--rg-border)]";
const GREEN = "text-[var(--rg-green-fg)]";
const BLUE = "text-[var(--rg-blue)]";
const RED = "text-[var(--rg-red)]";
const SW = 1.875; /* Retro Glitch 1.25 stroke on a 16 icon, on Lucide's 24 box */

const Img = ({ n, s = 16 }: { n: string; s?: number }) => (
  <img src={`${ICON}/${n}`} alt="" width={s} height={s} className="!static flex-none !shadow-none ![animation:none]" style={{ width: s, height: s }} />
);

function Frame({ children }: { children: ReactNode }) {
  return <div className="rg relative h-full overflow-hidden">{children}</div>;
}

/* Retro Glitch Button: secondary (grey) or primary (green), medium 32 or small 28 */
function Btn({ children, tone, small }: { children: ReactNode; tone?: "primary"; small?: boolean }) {
  const c =
    tone === "primary"
      ? "border-[var(--rg-green)] bg-[var(--rg-green)] text-white"
      : `${LINE} bg-[var(--rg-bg-muted)] ${FG}`;
  return (
    <span
      className={`button rg-sb flex flex-none items-center gap-2 whitespace-nowrap rounded-md border ${c} ${
        small ? "rg-sm h-7 px-2" : "rg-md h-8 px-3"
      }`}
    >
      {children}
    </span>
  );
}

/* Retro Glitch Label: small pill, 12/18 semibold */
function Label({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" | "error" | "default" | "done" }) {
  const c = {
    info: "border-[var(--rg-blue)] text-[var(--rg-blue)]",
    success: "border-transparent bg-[var(--rg-green-muted)] text-[var(--rg-green-fg)]",
    error: "border-transparent bg-[var(--rg-red-muted)] text-[var(--rg-red)]",
    default: `${LINE} bg-[var(--rg-bg-muted)] ${FG}`,
    done: "border-transparent bg-[var(--rg-purple-muted)] text-[var(--rg-purple)]",
  }[tone];
  return <span className={`pill rg-sm rg-sb inline-flex h-5 flex-none items-center gap-1 whitespace-nowrap rounded-full border px-2 ${c}`}>{children}</span>;
}

/* a KaneAI step card: chevron, green link icon (or blue AI wand), words */
function Step({ n, children, ai, right }: { n?: number; children: ReactNode; ai?: boolean; right?: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      {n !== undefined && <span className={`rg-sm w-4 flex-none pt-3 text-right ${SUB}`}>{n}</span>}
      <div className={`rg-md flex min-w-0 flex-1 items-center gap-2 rounded-md border bg-[var(--rg-bg)] px-3 py-2 ${LINE}`}>
        <ChevronRight size={16} strokeWidth={SW} className={ICO} aria-hidden />
        {ai ? <Wand2 size={16} strokeWidth={SW} className={BLUE} aria-hidden /> : <Link2 size={16} strokeWidth={SW} className={GREEN} aria-hidden />}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {right}
      </div>
    </div>
  );
}

/* a KaneAI-generated step: the Retro Glitch AI gradient outline */
function Active({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className={`rg-sm w-4 flex-none pt-3 text-right ${SUB}`}>{n}</span>
      <div className="rg-ai flex min-w-0 flex-1 flex-col gap-2 rounded-md p-3">{children}</div>
    </div>
  );
}

/* ---------- 1. co-pilot: the omni box ---------- */

export function CopilotScreen() {
  return (
    <Frame>
      <span className={`rg-sm absolute right-6 top-5 flex items-center gap-2 ${SUB}`}>
        <Folder size={16} strokeWidth={SW} className={ICO} aria-hidden /> Default / Untitled
      </span>
      <div className="flex h-full flex-col items-center justify-center px-20">
        <Img n="kaneai.svg" s={48} />
        <p className="rg-t1 rg-sb mt-4">What is your objective today?</p>
        <div className={`rg-shadow mt-8 w-full rounded-xl border bg-[var(--rg-bg)] ${LINE}`}>
          <p className={`rg-lg px-5 pb-8 pt-5 ${SUB}`}>
            <span className="mr-0.5 inline-block h-5 w-px translate-y-1 bg-[var(--rg-fg)]" />
            Describe the feature or attach Jira links, PDFs, images, videos, audios or documents to generate test scenarios
          </p>
          <div className="flex items-center gap-2 px-4 pb-4">
            <span className={`pill flex items-center gap-1 rounded-full border p-1 pr-2 ${LINE}`}>
              <span className="rg-ai-fill rg-md rg-sb flex items-center gap-2 rounded-full px-3 py-1">
                <Sparkles size={16} strokeWidth={SW} aria-hidden /> Generate scenarios
              </span>
              <MousePointerClick size={16} strokeWidth={SW} className={ICO} aria-hidden />
            </span>
            <span className={`ml-auto flex items-center gap-4 ${ICO}`}>
              <Paperclip size={16} strokeWidth={SW} aria-hidden />
              <ListChecks size={16} strokeWidth={SW} aria-hidden />
              <Mic size={16} strokeWidth={SW} aria-hidden />
            </span>
            <span className="button ml-2 flex size-10 items-center justify-center rounded-full bg-[var(--rg-inverse)] text-white">
              <Rocket size={16} strokeWidth={SW} aria-hidden />
            </span>
          </div>
        </div>
        <div className={`pill rg-shadow rg-lg mt-6 flex items-center rounded-full border bg-[var(--rg-bg)] ${LINE}`}>
          <span className="flex items-center gap-2 px-6 py-2">
            <Img n="chrome.png" s={16} /> Quick Browser Test
          </span>
          <span className="h-5 w-px bg-[var(--rg-border)]" />
          <span className="flex items-center gap-2 px-6 py-2">
            <Smartphone size={16} strokeWidth={SW} className={GREEN} aria-hidden /> Quick App Test
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 2. authoring: Authoring Steps with the browser ---------- */

const PRODUCTS: [string, string, typeof Watch][] = [
  ["Trail runner", "$129", Footprints],
  ["Field watch", "$89", Watch],
  ["Canvas tote", "$24", ShoppingBag],
  ["Road runner", "$119", Footprints],
  ["Steel watch", "$149", Watch],
  ["Weekend bag", "$69", ShoppingBag],
];

export function AuthorScreen() {
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className={`flex h-14 flex-none items-center gap-3 border-b bg-[var(--rg-green-muted)] px-6 ${LINE}`}>
          <Pencil size={16} strokeWidth={SW} className={GREEN} aria-hidden />
          <span className={`rg-lg rg-sb ${GREEN}`}>Authoring Steps</span>
          <span className="rg-md ml-auto flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Check size={16} strokeWidth={SW} aria-hidden /> Authored <b className="rg-sb">4</b>
            </span>
            <span className={SUB}>|</span>
            <span>
              Queued <b className="rg-sb">1</b>
            </span>
          </span>
          <Btn tone="primary">
            <Square size={16} strokeWidth={SW} aria-hidden /> Finish test
          </Btn>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[380px_minmax(0,1fr)]">
          <div className="flex flex-col gap-2 p-6 pr-5">
            <p className={`rg-md flex items-center gap-2 ${GREEN}`}>
              <ChevronRight size={16} strokeWidth={SW} aria-hidden /> Test plan approved
              <span className="h-px flex-1 bg-[var(--rg-green-fg)]" />
            </p>
            <Step n={1}>Go to staging.acme.com</Step>
            <Step n={2}>Click on login</Step>
            <Step n={3}>Enter username as testemail123@test.com</Step>
            <Active n={4}>
              <p className="rg-md flex items-start gap-2">
                <Wand2 size={16} strokeWidth={SW} className={`mt-0.5 flex-none ${BLUE}`} aria-hidden />
                Select any watch and any bag from the product listings
              </p>
              <Step>Open the watches category</Step>
              <Step>Add the first watch to the cart</Step>
              <p className={`rg-sm flex items-center gap-2 pl-1 italic ${SUB}`}>
                <Sparkles size={16} strokeWidth={SW} className={BLUE} aria-hidden /> Analyzing…
              </p>
            </Active>
            <div className={`rg-shadow mt-auto rounded-xl border bg-[var(--rg-bg)] p-3 ${LINE}`}>
              <p className={`rg-md ${SUB}`}>
                <span className="mr-0.5 inline-block h-4 w-px translate-y-0.5 bg-[var(--rg-fg)]" />
                Add a step or an objective or press <span className={`rg-sm rounded-sm border bg-[var(--rg-bg-muted)] px-1 ${LINE}`}>/</span> for more
                actions
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Btn small>
                  <MousePointerClick size={16} strokeWidth={SW} className={ICO} aria-hidden /> Manual Interaction{" "}
                  <ChevronDown size={16} strokeWidth={SW} className={ICO} aria-hidden />
                </Btn>
                <Btn small>
                  <ListChecks size={16} strokeWidth={SW} className={ICO} aria-hidden /> Strict <ChevronDown size={16} strokeWidth={SW} className={ICO} aria-hidden />
                </Btn>
                <span className="button ml-auto flex size-8 items-center justify-center rounded-full bg-[var(--rg-inverse)] text-white">
                  <ArrowUp size={16} strokeWidth={SW} aria-hidden />
                </span>
              </div>
            </div>
          </div>
          <div className="min-w-0 py-6 pr-6">
            <div className={`flex h-full flex-col overflow-hidden rounded-lg border ${LINE}`}>
              <p className={`rg-md rg-sb flex h-10 flex-none items-center border-b bg-[var(--rg-bg-muted)] px-4 ${LINE}`}>Google Chrome</p>
              <div className={`flex h-9 flex-none items-end gap-2 bg-[var(--rg-bg-pressed)] px-3`}>
                <span className="rg-sm flex h-7 items-center gap-2 rounded-t-lg bg-[var(--rg-bg)] px-3">
                  <Img n="chrome.png" s={12} /> Acme shop <X size={12} strokeWidth={SW} className={ICO} aria-hidden />
                </span>
              </div>
              <div className={`flex h-10 flex-none items-center gap-2 border-b px-3 ${LINE}`}>
                <span className={`rg-sm flex h-7 flex-1 items-center rounded-full border-2 border-[var(--rg-blue)] px-3 ${SUB}`}>staging.acme.com/shop</span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-4 p-5">
                <div className="rg-sm flex items-center gap-5">
                  <span className="rg-lg rg-sb">acme</span>
                  <span>Shoes</span>
                  <span className="rg-sb border-b-2 border-[var(--rg-fg)]">Watches</span>
                  <span>Bags</span>
                  <span className={`ml-auto flex items-center gap-1 ${SUB}`}>
                    <ShoppingBag size={16} strokeWidth={SW} aria-hidden /> Cart (1)
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {PRODUCTS.map(([n, p, I], i) => (
                    <div key={n} className="flex flex-col gap-1">
                      <span
                        className={`flex aspect-[4/3] items-center justify-center rounded-md bg-[var(--rg-bg-muted)] ${
                          i === 1 ? "border-2 border-[var(--rg-blue)] bg-[var(--rg-blue-muted)]" : `border ${LINE}`
                        }`}
                      >
                        <I size={32} strokeWidth={1.25} className={i === 1 ? BLUE : ICO} aria-hidden />
                      </span>
                      <span className="rg-sm rg-sb mt-1">{n}</span>
                      <span className={`rg-sm ${SUB}`}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 3. test case management: Bulk automate ---------- */

export function CasesScreen() {
  const cases = [
    "Verify the sign-up flow with valid user details and confirm account activation.",
    "Evaluate the registration process by inputting correct information and checking for successful sign-up.",
    "Assess the user onboarding experience by submitting valid credentials and validating account creation.",
    "Verify the sign-up flow blocks an email that is already registered.",
    "Evaluate the password rules shown during registration.",
  ];
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col px-10 pt-6">
          <p className={`rg-md flex items-center gap-1 ${BLUE}`}>
            <ArrowLeft size={16} strokeWidth={SW} aria-hidden /> Onboarding <ExternalLink size={12} strokeWidth={SW} aria-hidden />
          </p>
          <p className="rg-t2 rg-sb mt-2">Bulk automate</p>
          <p className={`rg-md ${SUB}`}>Accelerate testing by seamlessly automating multiple test cases at once with KaneAI.</p>
          <div className={`mt-4 flex items-center gap-3 border-t pt-4 ${LINE}`}>
            <span className="check flex size-4 flex-none items-center justify-center rounded-sm bg-[var(--rg-blue)] text-white">
              <span className="h-0.5 w-2 bg-current" />
            </span>
            <span className={`input rg-md flex h-8 flex-1 items-center gap-2 rounded-md border bg-[var(--rg-bg)] px-2 ${LINE} ${SUB}`}>
              <Search size={16} strokeWidth={SW} className={ICO} aria-hidden /> Search test cases
            </span>
            {["Status", "Priority", "Tags"].map((f) => (
              <Btn key={f}>
                {f} <ChevronDown size={16} strokeWidth={SW} className={ICO} aria-hidden />
              </Btn>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {cases.map((c, i) => {
              const on = i < 3;
              return (
                <div key={c} className="flex items-center gap-3">
                  <span
                    className={`check flex size-4 flex-none items-center justify-center rounded-sm border ${
                      on ? "border-[var(--rg-blue)] bg-[var(--rg-blue)] text-white" : `${LINE} bg-[var(--rg-bg)]`
                    }`}
                  >
                    {on && <Check size={12} strokeWidth={2.5} aria-hidden />}
                  </span>
                  <div className={`flex min-w-0 flex-1 items-center gap-3 rounded-md border bg-[var(--rg-bg)] px-4 py-2 ${LINE}`}>
                    <div className="min-w-0 flex-1">
                      <p className={`rg-md rg-sb flex items-center gap-2 ${on ? "" : "text-[var(--rg-fg-disabled)]"}`}>
                        <CircleDashed size={16} strokeWidth={SW} className={`flex-none ${on ? BLUE : ICO}`} aria-hidden />
                        <span className="truncate">{c}</span>
                      </p>
                      <p className={`rg-sm mt-1 flex items-center gap-2 pl-6 ${SUB}`}>
                        <span className="rg-mono">TC-11{i + 1}</span> <span>·</span>
                        <span className="flex items-center gap-1">
                          <span className="h-0.5 w-3 bg-[var(--rg-yellow)]" /> Medium
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Folder size={12} strokeWidth={SW} className={ICO} aria-hidden /> Untitled / signup
                        </span>
                        <span>·</span>
                        <Img n="avatar.png" s={16} /> Updated a month ago by yuvrajs
                      </p>
                    </div>
                    {on && (
                      <span className={`rg-md flex flex-none items-center gap-1 ${GREEN}`}>
                        <CheckCircle2 size={16} strokeWidth={SW} aria-hidden /> Automation ready
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={`flex h-16 flex-none items-center gap-2 border-t bg-[var(--rg-bg)] px-10 ${LINE}`}>
          <RefreshCw size={16} strokeWidth={SW} className={ICO} aria-hidden />
          <span className="rg-md">Generating automation plans (12%)</span>
          <span className="ml-auto">
            <Btn>
              <span className="size-3 rounded-full border-2 border-[var(--rg-red)]" />
              <span className={RED}>Stop generation</span>
            </Btn>
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- the six capability tabs: a test in the KaneAI editor ---------- */

function TabShell({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className={`flex h-14 flex-none items-center gap-3 border-b bg-[var(--rg-bg-muted)] px-6 ${LINE}`}>
          <span className="rg-lg rg-sb min-w-0 truncate">{title}</span>
          <Label tone="default">Draft</Label>
          <span className="ml-auto flex items-center gap-2">{right ?? <Btn tone="primary">Save</Btn>}</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2 px-6 py-5">{children}</div>
      </div>
    </Frame>
  );
}

const Var = ({ children }: { children: ReactNode }) => <span className={`rg-mono rounded-sm bg-[var(--rg-blue-muted)] px-1 ${BLUE}`}>{children}</span>;
const Tools = () => (
  <span className={`flex items-center gap-2 ${ICO}`}>
    <Pencil size={16} strokeWidth={SW} aria-hidden />
    <Trash2 size={16} strokeWidth={SW} className={RED} aria-hidden />
  </span>
);
const Pass = () => <Img n="st_pass.png" s={16} />;

/* sophisticated testing: an if / else block */
export function ConditionScreen() {
  return (
    <TabShell title="Sign in and open the dashboard">
      <Step n={1} right={<Tools />}>Go to staging.acme.com</Step>
      <Step n={2} ai right={<Tools />}>Click on menu button</Step>
      <Active n={3}>
        <p className="rg-md rg-sb flex items-center gap-2">
          <GitBranch size={16} strokeWidth={SW} className={GREEN} aria-hidden /> If <Var>login_button_visibility</Var> == <Var>true</Var>
        </p>
        <p className={`rg-sm flex items-center gap-1 pl-1 ${SUB}`}>
          <CornerDownRight size={16} strokeWidth={SW} aria-hidden /> Then
        </p>
        <div className="flex flex-col gap-2 pl-5">
          <Step ai right={<Tools />}>Click on login button</Step>
          <Step ai right={<Tools />}>Enter password Test@124</Step>
        </div>
        <p className={`rg-sm flex items-center gap-1 rounded-md bg-[var(--rg-bg-muted)] px-2 py-1 ${SUB}`}>
          <CornerDownRight size={16} strokeWidth={SW} aria-hidden /> Else <span className={`ml-auto ${BLUE}`}>Show steps</span>
        </p>
      </Active>
    </TabShell>
  );
}

/* API testing: an API step between UI steps */
export function ApiScreen() {
  return (
    <TabShell title="Place an order and check the API">
      <Step n={1}>Add running shoes to the cart and check out</Step>
      <div className="flex items-start gap-3">
        <span className={`rg-sm w-4 flex-none pt-3 text-right ${SUB}`}>2</span>
        <div className={`flex min-w-0 flex-1 flex-col overflow-hidden rounded-md border ${LINE}`}>
          <div className={`flex items-center gap-2 border-b bg-[var(--rg-bg-muted)] px-3 py-2 ${LINE}`}>
            <Label tone="success">GET</Label>
            <span className="rg-mono rg-sm min-w-0 flex-1 truncate">https://api.acme.com/orders/{"{order_id}"}</span>
            <Label tone="success">200 OK · 142 ms</Label>
          </div>
          {[
            ["status", "200"],
            ["body.status", "\"paid\""],
            ["body.total", "129.00"],
          ].map(([a, b]) => (
            <p key={a} className="rg-sm flex items-center gap-2 px-3 py-2 pl-10">
              <span className="rg-mono">{a}</span>
              <span className={SUB}>equals</span>
              <span className="rg-mono">{b}</span>
              <span className="ml-auto">
                <Pass />
              </span>
            </p>
          ))}
        </div>
      </div>
      <Step n={3}>Check the order page shows "Paid"</Step>
    </TabShell>
  );
}

/* Jira: KaneAI tagged on a ticket */
export function JiraScreen() {
  return (
    <TabShell title="SHOP-1423 · Pay with a saved card" right={<Label>In review</Label>}>
      <p className="rg-lg rg-sb">Pay with a saved card at checkout</p>
      <p className={`rg-md ${SUB}`}>Returning users can pick a saved card, skip the card form and see the order number after paying.</p>
      <div className={`flex items-center gap-3 rounded-md border p-3 ${LINE}`}>
        <span className="rg-sm rg-sb flex size-8 flex-none items-center justify-center rounded-full border border-[var(--rg-border)] bg-[var(--rg-blue-muted)] text-[var(--rg-blue)]">PB</span>
        <p className="rg-md">
          <span className={`rg-sb ${BLUE}`}>@kane</span> Build and run tests from this ticket.
          <span className={`rg-sm ml-2 ${SUB}`}>Phoenix Baker · 5 seconds ago</span>
        </p>
      </div>
      <div className={`flex items-start gap-3 rounded-md border bg-[var(--rg-bg-muted)] p-3 ${LINE}`}>
        <Img n="kaneai.svg" s={32} />
        <div className="rg-md">
          <p className="rg-sb">8 test cases created and run</p>
          <p className="mt-2 flex items-center gap-2">
            <Label tone="success">7 passed</Label>
            <Label tone="error">1 failed</Label>
            <span className={`rg-sm ${SUB}`}>Bug SHOP-1431 filed with video and logs</span>
          </p>
        </div>
      </div>
    </TabShell>
  );
}

/* single click test execution: run a suite */
export function RunScreen() {
  const rows: [string, string][] = [
    ["chrome.png", "Chrome 128 · Windows 11"],
    ["edge.png", "Edge 127 · Windows 11"],
    ["firefox.png", "Firefox 129 · macOS Sonoma"],
  ];
  return (
    <TabShell
      title="Checkout regression · 24 tests"
      right={
        <Btn tone="primary">
          <Play size={16} strokeWidth={SW} aria-hidden /> Run now
        </Btn>
      }
    >
      <p className="rg-md rg-sb">Run on</p>
      {rows.map(([i, t]) => (
        <div key={t} className={`rg-md flex items-center gap-3 rounded-md border px-3 py-2 ${LINE}`}>
          <span className="check flex size-4 items-center justify-center rounded-sm bg-[var(--rg-blue)] text-white">
            <Check size={12} strokeWidth={2.5} aria-hidden />
          </span>
          <Img n={i} s={16} /> {t}
        </div>
      ))}
      <div className={`rg-md flex items-center gap-3 rounded-md border px-3 py-2 ${LINE}`}>
        Schedule
        <span className="ml-auto">
          <Btn small>
            Every weekday at 09:00 <ChevronDown size={16} strokeWidth={SW} className={ICO} aria-hidden />
          </Btn>
        </span>
      </div>
      <p className={`rg-sm mt-auto flex items-center gap-2 ${SUB}`}>
        <Zap size={16} strokeWidth={SW} className="text-[var(--rg-orange)]" aria-hidden /> Runs on HyperExecute with 24 parallel sessions
      </p>
    </TabShell>
  );
}

/* smart versioning: additions, edits, deletions */
export function VersionScreen() {
  return (
    <TabShell
      title="Check out with a saved card"
      right={
        <span className="rg-sm flex items-center gap-3">
          <span className={GREEN}>+ Additions 1</span>
          <span className={SUB}>|</span>
          <span>Edited 1</span>
          <span className={SUB}>|</span>
          <span className={RED}>Deleted 1</span>
          <Btn tone="primary">Save as v4</Btn>
        </span>
      }
    >
      <Step n={1}>Go to staging.acme.com</Step>
      <Step n={2}>Add running shoes to the cart</Step>
      <div className="flex items-start gap-3">
        <span className={`rg-sm w-4 flex-none pt-3 text-right ${SUB}`}>3</span>
        <div className={`rg-md flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[var(--rg-red-border)] bg-[var(--rg-red-muted)] px-3 py-2 line-through ${RED}`}>
          − Pay with a new card
        </div>
      </div>
      <div className="flex items-start gap-3">
        <span className={`rg-sm w-4 flex-none pt-3 text-right ${SUB}`}>3</span>
        <div className="rg-md flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[var(--rg-green-border)] bg-[var(--rg-green-muted)] px-3 py-2">
          <span className={GREEN}>+</span> Pay with the saved test card ending 4242
        </div>
      </div>
      <Step n={4}>Check the order number shows</Step>
      <p className={`rg-sm mt-auto flex items-center gap-2 ${SUB}`}>
        <GitBranch size={16} strokeWidth={SW} className={ICO} aria-hidden /> v3 · yesterday by yuvrajs
        <span className={`ml-2 ${BLUE}`}>View history</span>
      </p>
    </TabShell>
  );
}

/* auto healing: a broken locator fixed at runtime */
export function HealScreen() {
  return (
    <TabShell title="Check out with a saved card" right={<Label tone="success">Passed · 1 step healed</Label>}>
      <Step n={1} right={<Pass />}>Go to staging.acme.com</Step>
      <Step n={2} right={<Pass />}>Add running shoes to the cart</Step>
      <Active n={3}>
        <p className="rg-md flex items-center gap-2">
          <Link2 size={16} strokeWidth={SW} className={GREEN} aria-hidden /> Click on Pay now
          <span className="ml-auto flex items-center gap-2">
            <span className="rg-ai-fill pill rg-sm rg-sb inline-flex h-5 items-center gap-1 rounded-full px-2">
              <Wrench size={12} strokeWidth={SW} className={BLUE} aria-hidden /> Auto healed
            </span>
            <Pass />
          </span>
        </p>
        <p className="rg-sm flex items-center gap-2 pl-6">
          <span className={SUB}>Not found</span>
          <span className={`rg-mono line-through ${RED}`}>#pay-btn</span>
          <span className={SUB}>→ used</span>
          <span className={`rg-mono rounded-sm bg-[var(--rg-green-muted)] px-1 ${GREEN}`}>button[data-test="pay"]</span>
        </p>
      </Active>
      <Step n={4} right={<Pass />}>Check the order number shows</Step>
    </TabShell>
  );
}
