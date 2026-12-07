import type { ReactNode } from "react";
import {
  Accessibility,
  ArrowLeft,
  ArrowUp,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDashed,
  CircleHelp,
  CornerDownRight,
  ExternalLink,
  FileCheck,
  FlaskConical,
  Folder,
  GitBranch,
  Home,
  KeyRound,
  Link2,
  ListChecks,
  Megaphone,
  Mic,
  MousePointerClick,
  Paperclip,
  Pencil,
  Play,
  RefreshCw,
  Rocket,
  ScanEye,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  Wand2,
  Wrench,
  X,
  Zap,
} from "lucide-react";

/* KaneAI product screens for the /lp/kane-ai ad page, in the Retro Glitch
   product look (the KaneAI app as drawn in the Auteur 2.0 Figma file):
   the 56px icon rail with the orange Buy button, the top bar with Upgrade
   Now, white step cards with green link icons, blue outline tags, green
   "Automation ready" and green primary buttons. Frames copied:
   - omni box ("What is your objective today?")
   - Authoring Steps with the Google Chrome panel
   - Test Manager > Bulk automate (node 6638:79516)
   The product palette sits on the TestMu ramps, as in pieces/Screens.tsx.
   Each screen is drawn at a fixed size and scaled by Fit. */

export const SHOT = { w: 960, h: 678 };
export const WIDE = { w: 960, h: 494 };

const ICON = "/kit/atp/icons";
const SUB = "text-[var(--tm-gray-500)]";
const ICO = "text-[var(--tm-gray-400)]";
const HAIR = "border-[var(--tm-gray-200)]";
const MONO = "font-mono [&_*]:font-mono";
const GREEN = "text-[var(--tm-green-500)]";
const BLUE = "text-[var(--tm-blue-500)]";

const Img = ({ n, s = 16 }: { n: string; s?: number }) => (
  <img src={`${ICON}/${n}`} alt="" width={s} height={s} className="!static flex-none !shadow-none ![animation:none]" style={{ width: s, height: s }} />
);

/* ---------- the KaneAI shell ---------- */

const RAIL = [Home, Bot, Rocket, FileCheck, RefreshCw, ScanEye, Smartphone, Zap, Sparkles, FlaskConical, Accessibility, Settings];

function Shell({ crumbs, short, children }: { crumbs: ReactNode; short?: boolean; children: ReactNode }) {
  return (
    <div className="flex h-full bg-surface text-foreground">
      <aside className={`flex w-14 flex-none flex-col items-center border-r ${HAIR}`}>
        <span className="mt-3 flex size-7 items-center justify-center">
          <Img n="kaneai.svg" s={24} />
        </span>
        <span className="mt-4 flex flex-col items-center gap-4">
          {(short ? RAIL.slice(0, 8) : RAIL).map((I, i) => (
            <I key={i} size={16} strokeWidth={1.5} className={ICO} aria-hidden />
          ))}
        </span>
        <span className={`mt-auto flex w-full flex-col items-center gap-4 border-t pt-4 ${HAIR}`}>
          {!short && <CircleHelp size={16} strokeWidth={1.5} className={ICO} aria-hidden />}
          {!short && <KeyRound size={16} strokeWidth={1.5} className={ICO} aria-hidden />}
          <ShieldCheck size={16} strokeWidth={1.5} className={ICO} aria-hidden />
          <span className="flex h-11 w-full flex-col items-center justify-center bg-[var(--tm-hero-arrow)] text-b5 font-medium text-[var(--tm-fg-inverse)]">
            <ArrowUp size={12} strokeWidth={2} aria-hidden />
            Buy
          </span>
        </span>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={`flex h-12 flex-none items-center gap-2 border-b px-5 text-b3 ${HAIR}`}>
          {crumbs}
          <span className="ml-auto flex items-center gap-2">
            <span className={`button flex size-7 items-center justify-center rounded-md border ${HAIR}`}>
              <Megaphone size={14} strokeWidth={1.5} className={ICO} aria-hidden />
            </span>
            <span className="flex size-7 items-center justify-center rounded-full bg-[var(--tm-blue-000)] text-b5 font-medium text-[var(--tm-blue-700)]">YS</span>
            <span className="button flex h-7 items-center gap-1.5 rounded-md bg-[var(--tm-orange-600)] px-3 text-b4 font-medium text-[var(--tm-fg-inverse)]">
              <Rocket size={12} strokeWidth={1.5} aria-hidden /> Upgrade Now <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
            </span>
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

const Kane = () => <span className="font-medium">KaneAI</span>;

function Btn({ children, tone }: { children: ReactNode; tone?: "go" | "dark" }) {
  const c =
    tone === "go"
      ? "border-transparent bg-[var(--tm-green-500)] text-[var(--tm-fg-inverse)]"
      : tone === "dark"
        ? "border-transparent bg-[var(--tm-gray-900)] text-[var(--tm-fg-inverse)]"
        : `${HAIR} bg-[var(--tm-gray-000)] text-foreground`;
  return <span className={`button flex h-8 flex-none items-center gap-1.5 whitespace-nowrap rounded-md border px-3 text-b4 font-medium ${c}`}>{children}</span>;
}

const Tag = ({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "plain" }) => {
  const c = {
    blue: "border border-[var(--tm-blue-500)] text-[var(--tm-blue-500)]",
    green: "bg-[var(--tm-green-000)] text-[var(--tm-green-600)]",
    plain: `border ${HAIR} text-foreground`,
  }[tone];
  return <span className={`pill inline-flex h-5 flex-none items-center gap-1 whitespace-nowrap rounded-full px-2 text-b5 font-medium ${c}`}>{children}</span>;
};

/* a KaneAI step card: chevron, green link icon, words */
function Step({ n, children, ai, active, right }: { n?: number; children: ReactNode; ai?: boolean; active?: boolean; right?: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      {n !== undefined && <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>{n}</span>}
      <div
        className={`flex min-w-0 flex-1 items-center gap-2 rounded-md border bg-surface px-3 py-2.5 text-b3 font-medium ${
          active ? "border-2 border-[var(--tm-blue-500)]" : HAIR
        }`}
      >
        <ChevronRight size={14} strokeWidth={1.5} className={ICO} aria-hidden />
        {ai ? <Wand2 size={14} strokeWidth={1.5} className={BLUE} aria-hidden /> : <Link2 size={14} strokeWidth={1.5} className={GREEN} aria-hidden />}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {right}
      </div>
    </div>
  );
}

/* ---------- 1. co-pilot: the omni box ---------- */

export function CopilotScreen() {
  return (
    <Shell crumbs={<Kane />}>
      <span className={`absolute right-5 top-3 flex items-center gap-1.5 text-b4 ${SUB}`}>
        <Folder size={12} strokeWidth={1.5} aria-hidden /> Default / Untitled
      </span>
      <div className="flex h-full flex-col items-center justify-center px-16">
        <Img n="kaneai.svg" s={44} />
        <p className="mt-5 text-[32px] font-medium leading-[40px] tracking-[-1px]">What is your objective today?</p>
        <div className={`mt-8 w-full rounded-lg border bg-surface [box-shadow:var(--tm-shadow-floating-md)] ${HAIR}`}>
          <p className={`px-5 pb-8 pt-5 text-b3 ${SUB}`}>
            <span className="mr-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />
            Describe the feature or attach Jira links, PDFs, images, videos, audios or documents to generate test scenarios
          </p>
          <div className="flex items-center gap-2 px-4 pb-4">
            <span className={`pill flex items-center gap-1 rounded-full border p-1 pr-2 ${HAIR}`}>
              <span className="flex items-center gap-1.5 rounded-full bg-[var(--tm-blue-000)] px-2.5 py-1 text-b4 font-medium text-[var(--tm-blue-600)]">
                <Sparkles size={12} strokeWidth={1.5} aria-hidden /> Generate scenarios
              </span>
              <MousePointerClick size={14} strokeWidth={1.5} className={SUB} aria-hidden />
            </span>
            <span className={`ml-auto flex items-center gap-4 ${SUB}`}>
              <Paperclip size={16} strokeWidth={1.5} aria-hidden />
              <ListChecks size={16} strokeWidth={1.5} aria-hidden />
              <Mic size={16} strokeWidth={1.5} aria-hidden />
            </span>
            <span className="button ml-2 flex size-9 items-center justify-center rounded-full bg-[var(--tm-gray-900)] text-[var(--tm-fg-inverse)]">
              <Rocket size={16} strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        </div>
        <div className={`pill mt-6 flex items-center rounded-full border bg-surface text-b3 [box-shadow:var(--tm-shadow-floating-sm)] ${HAIR}`}>
          <span className="flex items-center gap-2 px-6 py-2.5">
            <Img n="chrome.png" s={16} /> Quick Browser Test
          </span>
          <span className={`h-5 w-px bg-[var(--tm-gray-200)]`} />
          <span className="flex items-center gap-2 px-6 py-2.5">
            <Smartphone size={16} strokeWidth={1.5} className={GREEN} aria-hidden /> Quick App Test
          </span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 2. authoring: Authoring Steps with the browser ---------- */

export function AuthorScreen() {
  const products = [
    ["Trail runner", "$129"],
    ["Field watch", "$89"],
    ["Canvas hat", "$24"],
    ["Road runner", "$119"],
    ["Steel watch", "$149"],
    ["Wool cap", "$19"],
  ];
  return (
    <Shell crumbs={<Kane />}>
      <div className="flex h-full flex-col">
        <div className={`flex h-12 flex-none items-center gap-3 border-b bg-[var(--tm-green-000)] px-5 ${HAIR}`}>
          <Pencil size={14} strokeWidth={1.5} className={GREEN} aria-hidden />
          <span className={`text-b3 font-medium ${GREEN}`}>Authoring Steps</span>
          <span className="ml-auto flex items-center gap-3 text-b4">
            <span className="flex items-center gap-1">
              <Check size={12} strokeWidth={2} aria-hidden /> Authored <b className="font-medium">4</b>
            </span>
            <span className={SUB}>|</span>
            <span>
              Queued <b className="font-medium">1</b>
            </span>
          </span>
          <Btn tone="go">
            <Square size={10} strokeWidth={2} aria-hidden /> Finish test
          </Btn>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[400px_minmax(0,1fr)]">
          <div className="flex flex-col gap-2.5 p-5">
            <p className={`flex items-center gap-2 text-b4 font-medium ${GREEN}`}>
              <ChevronRight size={12} strokeWidth={1.5} aria-hidden /> Test plan approved
              <span className="h-px flex-1 bg-[var(--tm-green-300)]" />
            </p>
            <Step n={1}>Go to staging.acme.com</Step>
            <Step n={2}>Click on login</Step>
            <Step n={3}>Enter username as testemail123@test.com</Step>
            <div className="flex items-start gap-3">
              <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>4</span>
              <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-md border-2 border-[var(--tm-blue-500)] p-3">
                <p className="flex items-start gap-2 text-b3">
                  <Wand2 size={14} strokeWidth={1.5} className={`mt-0.5 flex-none ${BLUE}`} aria-hidden />
                  Select any watch and any hat from the product listings
                </p>
                <Step>Open the watches category</Step>
                <Step>Add the first watch to the cart</Step>
                <p className={`flex items-center gap-2 pl-1 text-b4 italic ${SUB}`}>
                  <Sparkles size={14} strokeWidth={1.5} className="text-[var(--tm-blue-400)]" aria-hidden /> Analyzing…
                </p>
              </div>
            </div>
            <div className={`mt-auto rounded-lg border p-3 [box-shadow:var(--tm-shadow-floating-sm)] ${HAIR}`}>
              <p className={`text-b4 ${SUB}`}>
                <span className="mr-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-foreground" />
                Add a step or an objective or press <span className={`rounded-sm border px-1 ${HAIR}`}>/</span> for more actions
              </p>
              <div className="mt-3 flex items-center gap-2 text-b5 font-medium">
                <span className="flex h-7 items-center gap-1.5 rounded-md bg-[var(--tm-gray-000)] px-2">
                  <MousePointerClick size={12} strokeWidth={1.5} aria-hidden /> Manual Interaction <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
                </span>
                <span className={`flex h-7 items-center gap-1.5 rounded-md border px-2 ${HAIR}`}>
                  <ListChecks size={12} strokeWidth={1.5} aria-hidden /> Strict <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
                </span>
                <span className="button ml-auto flex size-7 items-center justify-center rounded-full bg-[var(--tm-gray-900)] text-[var(--tm-fg-inverse)]">
                  <ArrowUp size={14} strokeWidth={1.5} aria-hidden />
                </span>
              </div>
            </div>
          </div>
          <div className="min-w-0 py-5 pr-5">
            <div className={`flex h-full flex-col overflow-hidden rounded-lg border ${HAIR}`}>
              <p className={`flex h-9 flex-none items-center border-b px-3 text-b3 ${HAIR}`}>Google Chrome</p>
              <div className="flex h-8 flex-none items-end gap-2 bg-[var(--tm-blue-000)] px-3">
                <span className="flex h-6 items-center gap-1.5 rounded-t-md bg-surface px-3 text-b5">
                  <Img n="chrome.png" s={10} /> Acme shop <X size={10} strokeWidth={1.5} aria-hidden />
                </span>
              </div>
              <div className={`flex h-8 flex-none items-center gap-2 border-b px-3 ${HAIR}`}>
                <span className={`flex h-6 flex-1 items-center rounded-full border-2 border-[var(--tm-blue-400)] px-3 text-b5 ${SUB}`}>staging.acme.com/shop</span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
                <div className="flex items-center gap-4 text-b5">
                  <span className="text-b4 font-medium">acme</span>
                  <span className="font-medium">Shoes</span>
                  <span className="border-b border-foreground font-medium">Watches</span>
                  <span>Hats</span>
                  <span className={`ml-auto ${SUB}`}>Cart (1)</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {products.map(([n, p], i) => (
                    <div key={n} className="flex flex-col gap-1">
                      <span className={`aspect-[4/3] ${i === 1 ? "outline outline-2 outline-[var(--tm-blue-500)]" : ""} bg-[var(--tm-gray-100)]`} />
                      <span className="text-b5 font-medium">{n}</span>
                      <span className={`text-b5 ${SUB}`}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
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
    <Shell
      crumbs={
        <span className={`flex items-center gap-2 ${SUB}`}>
          Test Manager <span>/</span> Onboarding <span>/</span> <span className="font-medium text-foreground">Bulk automate</span>
        </span>
      }
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col px-8 pt-5">
          <p className={`flex items-center gap-1.5 text-b4 ${SUB}`}>
            <ArrowLeft size={12} strokeWidth={1.5} aria-hidden /> Onboarding <ExternalLink size={12} strokeWidth={1.5} aria-hidden />
          </p>
          <p className="mt-2 text-[18px] font-medium leading-[28px]">Bulk automate</p>
          <p className={`mt-1 text-b4 ${SUB}`}>Accelerate testing by seamlessly automating multiple test cases at once with KaneAI.</p>
          <div className={`mt-4 flex items-center gap-2 border-t pt-4 ${HAIR}`}>
            <span className="check flex size-4 flex-none items-center justify-center rounded-sm bg-[var(--tm-gray-400)] text-[var(--tm-fg-inverse)]">
              <span className="h-0.5 w-2 bg-current" />
            </span>
            <span className={`input flex h-8 flex-1 items-center gap-2 rounded-md border px-3 text-b4 ${HAIR} ${SUB}`}>
              <Search size={12} strokeWidth={1.5} aria-hidden /> Search test cases
            </span>
            {["Status", "Priority", "Tags"].map((f) => (
              <span key={f} className={`select flex h-8 items-center gap-1.5 rounded-md border px-3 text-b4 font-medium ${HAIR}`}>
                {f} <ChevronDown size={12} strokeWidth={1.5} className={SUB} aria-hidden />
              </span>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {cases.map((c, i) => {
              const on = i < 3;
              return (
                <div key={c} className="flex items-center gap-3">
                  <span
                    className={`check flex size-4 flex-none items-center justify-center rounded-sm ${
                      on ? "bg-[var(--tm-blue-500)] text-[var(--tm-fg-inverse)]" : "bg-[var(--tm-gray-100)]"
                    }`}
                  >
                    {on && <Check size={10} strokeWidth={2.5} aria-hidden />}
                  </span>
                  <div className={`flex min-w-0 flex-1 items-center gap-3 rounded-md border px-4 py-2.5 ${HAIR}`}>
                    <div className="min-w-0 flex-1">
                      <p className={`flex items-center gap-2 truncate text-b4 font-medium ${on ? "" : SUB}`}>
                        <CircleDashed size={14} strokeWidth={1.5} className={`flex-none ${SUB}`} aria-hidden />
                        <span className="truncate">{c}</span>
                      </p>
                      <p className={`mt-1 flex items-center gap-2 pl-6 text-b5 ${SUB}`}>
                        TC-11{i + 1} <span>·</span>
                        <span className="flex items-center gap-1">
                          <span className="h-0.5 w-2.5 bg-[var(--tm-orange-400)]" /> Medium
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Folder size={10} strokeWidth={1.5} className={BLUE} aria-hidden /> Untitled / signup
                        </span>
                        <span>·</span>
                        <Img n="avatar.png" s={12} /> Updated a month ago by yuvrajs
                      </p>
                    </div>
                    {on && (
                      <span className={`flex flex-none items-center gap-1.5 text-b4 ${GREEN}`}>
                        <CheckCircle2 size={14} strokeWidth={1.5} aria-hidden /> Automation ready
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={`flex h-14 flex-none items-center gap-2 border-t px-8 ${HAIR}`}>
          <RefreshCw size={14} strokeWidth={1.5} className={BLUE} aria-hidden />
          <span className="text-b4">Generating automation plans (12%)</span>
          <span className="ml-auto">
            <Btn>
              <span className="size-2.5 rounded-full border-2 border-[var(--tm-red-500)]" /> Stop generation
            </Btn>
          </span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- the six capability tabs: a step list inside the shell ---------- */

function TabShell({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <Shell
      short
      crumbs={
        <span className="flex items-center gap-2">
          <Kane /> <ChevronRight size={12} strokeWidth={1.5} className={SUB} aria-hidden /> <span>{title}</span>
        </span>
      }
    >
      <div className="flex h-full flex-col">
        <div className={`flex h-11 flex-none items-center gap-3 border-b bg-[var(--tm-gray-000)] px-5 text-b4 ${HAIR}`}>
          <span className={`flex items-center gap-1.5 ${SUB}`}>
            <CircleDashed size={12} strokeWidth={1.5} aria-hidden /> Draft
          </span>
          <span className="ml-auto flex items-center gap-2">{right ?? <Btn tone="go">Save</Btn>}</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-6 py-5">{children}</div>
      </div>
    </Shell>
  );
}

const Var = ({ children }: { children: ReactNode }) => <span className={`font-normal ${BLUE} ${MONO}`}>{children}</span>;
const Icons = () => (
  <span className={`flex items-center gap-2 ${ICO}`}>
    <Pencil size={12} strokeWidth={1.5} aria-hidden />
    <Trash2 size={12} strokeWidth={1.5} className="text-[var(--tm-red-500)]" aria-hidden />
  </span>
);

/* sophisticated testing: an if / else block */
export function ConditionScreen() {
  return (
    <TabShell title="Sign in and open the dashboard">
      <Step n={1} right={<Icons />}>Go to staging.acme.com</Step>
      <Step n={2} ai right={<Icons />}>Click on menu button</Step>
      <div className="flex items-start gap-3">
        <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>3</span>
        <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-md border-2 border-[var(--tm-blue-500)] p-3">
          <p className="flex items-center gap-2 text-b3 font-medium">
            <GitBranch size={14} strokeWidth={1.5} className={GREEN} aria-hidden /> If <Var>login_button_visibility</Var> == <Var>true</Var>
          </p>
          <p className={`flex items-center gap-1.5 pl-1 text-b4 ${SUB}`}>
            <CornerDownRight size={12} strokeWidth={1.5} aria-hidden /> Then
          </p>
          <div className="flex flex-col gap-2 pl-5">
            <Step ai right={<Icons />}>Click on login button</Step>
            <Step ai right={<Icons />}>Enter password Test@124</Step>
          </div>
          <p className={`flex items-center gap-1.5 rounded-md bg-[var(--tm-gray-000)] px-2 py-1.5 text-b4 ${SUB}`}>
            <CornerDownRight size={12} strokeWidth={1.5} aria-hidden /> Else <span className="ml-auto">Show steps</span>
          </p>
        </div>
      </div>
    </TabShell>
  );
}

/* API testing: an API step between UI steps */
export function ApiScreen() {
  return (
    <TabShell title="Place an order and check the API">
      <Step n={1}>Add running shoes to the cart and check out</Step>
      <div className="flex items-start gap-3">
        <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>2</span>
        <div className={`flex min-w-0 flex-1 flex-col rounded-md border ${HAIR}`}>
          <div className={`flex items-center gap-2 border-b px-3 py-2.5 text-b3 font-medium ${HAIR}`}>
            <Tag tone="green">GET</Tag>
            <span className={`min-w-0 flex-1 truncate text-b4 font-normal ${MONO}`}>https://api.acme.com/orders/{"{order_id}"}</span>
            <Tag tone="green">200 OK · 142 ms</Tag>
          </div>
          {[
            ["status", "200"],
            ["body.status", "\"paid\""],
            ["body.total", "129.00"],
          ].map(([a, b]) => (
            <p key={a} className="flex items-center gap-2 px-3 py-1.5 pl-9 text-b4">
              <span className={MONO}>{a}</span>
              <span className={SUB}>equals</span>
              <span className={MONO}>{b}</span>
              <CheckCircle2 size={14} strokeWidth={1.5} className={`ml-auto ${GREEN}`} aria-hidden />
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
    <TabShell title="SHOP-1423 · Pay with a saved card" right={<Tag>In review</Tag>}>
      <p className="text-b2 font-medium">Pay with a saved card at checkout</p>
      <p className={`text-b4 ${SUB}`}>Returning users can pick a saved card, skip the card form and see the order number after paying.</p>
      <div className={`flex items-center gap-3 rounded-md border p-3 ${HAIR}`}>
        <span className="flex size-8 flex-none items-center justify-center rounded-full bg-[var(--tm-blue-000)] text-b5 font-medium text-[var(--tm-blue-700)]">PB</span>
        <p className="text-b3">
          <span className={`font-medium ${BLUE}`}>@kane</span> Build and run tests from this ticket.
          <span className={`ml-2 text-b5 ${SUB}`}>Phoenix Baker · 5 seconds ago</span>
        </p>
      </div>
      <div className={`flex items-start gap-3 rounded-md border bg-[var(--tm-gray-000)] p-3 ${HAIR}`}>
        <Img n="kaneai.svg" s={28} />
        <div className="text-b3">
          <p className="font-medium">8 test cases created and run</p>
          <p className="mt-2 flex items-center gap-2">
            <Tag tone="green">7 passed</Tag>
            <span className="pill inline-flex h-5 items-center rounded-full bg-[var(--tm-red-000)] px-2 text-b5 font-medium text-[var(--tm-red-600)]">1 failed</span>
            <span className={`text-b4 ${SUB}`}>Bug SHOP-1431 filed with video and logs</span>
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
        <Btn tone="go">
          <Play size={12} strokeWidth={1.5} aria-hidden /> Run now
        </Btn>
      }
    >
      <p className="text-b3 font-medium">Run on</p>
      {rows.map(([i, t]) => (
        <div key={t} className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-b3 ${HAIR}`}>
          <span className="check flex size-4 items-center justify-center rounded-sm bg-[var(--tm-blue-500)] text-[var(--tm-fg-inverse)]">
            <Check size={10} strokeWidth={2.5} aria-hidden />
          </span>
          <Img n={i} s={16} /> {t}
        </div>
      ))}
      <div className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-b3 ${HAIR}`}>
        Schedule
        <span className={`select ml-auto flex h-7 items-center gap-1.5 rounded-md border px-2.5 text-b4 font-medium ${HAIR}`}>
          Every weekday at 09:00 <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
        </span>
      </div>
      <p className={`mt-auto flex items-center gap-2 text-b4 ${SUB}`}>
        <Zap size={14} strokeWidth={1.5} className="text-[var(--tm-orange-500)]" aria-hidden /> Runs on HyperExecute with 24 parallel sessions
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
        <span className="flex items-center gap-3 text-b4">
          <span className={GREEN}>+ Additions 1</span>
          <span className={SUB}>|</span>
          <span>Edited 1</span>
          <span className={SUB}>|</span>
          <span className="text-[var(--tm-red-500)]">Deleted 1</span>
          <Btn tone="go">Save as v4</Btn>
        </span>
      }
    >
      <Step n={1}>Go to staging.acme.com</Step>
      <Step n={2}>Add running shoes to the cart</Step>
      <div className="flex items-start gap-3">
        <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>3</span>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[var(--tm-red-300)] bg-[var(--tm-red-000)] px-3 py-2.5 text-b3 font-medium text-[var(--tm-red-600)] line-through">
          Pay with a new card
        </div>
      </div>
      <div className="flex items-start gap-3">
        <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>3</span>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[var(--tm-green-300)] bg-[var(--tm-green-000)] px-3 py-2.5 text-b3 font-medium">
          <span className={GREEN}>+</span> Pay with the saved test card ending 4242
        </div>
      </div>
      <Step n={4}>Check the order number shows</Step>
      <p className={`mt-auto flex items-center gap-2 text-b4 ${SUB}`}>
        <GitBranch size={14} strokeWidth={1.5} aria-hidden /> v3 · yesterday by yuvrajs
        <span className={`ml-2 ${BLUE}`}>View history</span>
      </p>
    </TabShell>
  );
}

/* auto healing: a broken locator fixed at runtime */
export function HealScreen() {
  return (
    <TabShell title="Check out with a saved card" right={<Tag tone="green">Passed · 1 step healed</Tag>}>
      <Step n={1} right={<CheckCircle2 size={14} strokeWidth={1.5} className={GREEN} aria-hidden />}>Go to staging.acme.com</Step>
      <Step n={2} right={<CheckCircle2 size={14} strokeWidth={1.5} className={GREEN} aria-hidden />}>Add running shoes to the cart</Step>
      <div className="flex items-start gap-3">
        <span className={`w-4 flex-none pt-3 text-right text-b4 ${SUB}`}>3</span>
        <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-md border-2 border-[var(--tm-blue-500)] p-3">
          <p className="flex items-center gap-2 text-b3 font-medium">
            <Link2 size={14} strokeWidth={1.5} className={GREEN} aria-hidden /> Click on Pay now
            <span className="ml-auto">
              <Tag>
                <Wrench size={10} strokeWidth={1.5} aria-hidden /> Auto healed
              </Tag>
            </span>
          </p>
          <p className="flex items-center gap-2 pl-6 text-b4">
            <span className={SUB}>Not found</span>
            <span className={`line-through ${SUB} ${MONO}`}>#pay-btn</span>
            <span className={SUB}>→ used</span>
            <span className={MONO}>button[data-test="pay"]</span>
          </p>
        </div>
      </div>
      <Step n={4} right={<CheckCircle2 size={14} strokeWidth={1.5} className={GREEN} aria-hidden />}>Check the order number shows</Step>
    </TabShell>
  );
}
