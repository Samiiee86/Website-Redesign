import type { ReactNode } from "react";
import {
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  CornerDownRight,
  FileText,
  Folder,
  GitBranch,
  Mic,
  Monitor,
  Paperclip,
  Play,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";

/* KaneAI screens for the /lp/kane-ai ad page, drawn from the KaneAI
   product file in Figma (Auteur 2.0: omni input, generating scenarios,
   inside a test case, automate drawer) and kept minimal: white surface,
   hairline fields, one black send button, TestMu tokens only. Each one is
   drawn at a fixed size and scaled by Fit. */

const ICON = "/kit/atp/icons";
const SUB = "text-[var(--tm-fg-subtle)]";
const MONO = "font-mono [&_*]:font-mono";
const HAIR = "border-[var(--tm-border-muted)]";

const Ico = ({ n, s = 16 }: { n: string; s?: number }) => (
  <img src={`${ICON}/${n}`} alt="" width={s} height={s} className="!static flex-none !shadow-none ![animation:none]" style={{ width: s, height: s }} />
);

const Tag = ({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "blue" | "ok" | "warn" }) => {
  const c = {
    plain: "border border-border bg-surface text-foreground",
    blue: "bg-[var(--tm-bg-accent-muted)] text-[var(--tm-fg-link)]",
    ok: "bg-[var(--tm-green-000)] text-[var(--tm-fg-success)]",
    warn: "bg-[var(--tm-orange-000)] text-[var(--tm-orange-600)]",
  }[tone];
  return <span className={`tag inline-flex h-5 flex-none items-center gap-1 whitespace-nowrap rounded-sm px-1.5 text-b5 font-medium ${c}`}>{children}</span>;
};

const Btn = ({ children, primary }: { children: ReactNode; primary?: boolean }) => (
  <span
    className={`button flex h-8 flex-none items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-b4 font-medium ${
      primary ? "bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]" : "border border-border bg-surface text-foreground"
    }`}
  >
    {children}
  </span>
);

const Ok = () => (
  <span className="flex size-4 flex-none items-center justify-center rounded-full bg-[var(--tm-green-000)] text-[var(--tm-fg-success)]">
    <Check size={10} strokeWidth={2} aria-hidden />
  </span>
);

/* the KaneAI app bar: mark, name, project */
function Bar({ title, right }: { title?: ReactNode; right?: ReactNode }) {
  return (
    <div className={`flex h-11 flex-none items-center gap-2 border-b px-5 ${HAIR}`}>
      <Ico n="kaneai.svg" s={16} />
      <span className="text-b4 font-medium">KaneAI</span>
      {title && (
        <>
          <ChevronRight size={12} strokeWidth={1.5} className={SUB} aria-hidden />
          <span className="min-w-0 truncate text-b4">{title}</span>
        </>
      )}
      <span className={`ml-auto flex items-center gap-1.5 text-b5 ${SUB}`}>
        {right ?? (
          <>
            <Folder size={12} strokeWidth={1.5} aria-hidden /> Default / Checkout
          </>
        )}
      </span>
    </div>
  );
}

/* ---------- 1. co-pilot: the omni input ---------- */

export function CopilotScreen() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar />
      <div className="flex flex-1 flex-col items-center justify-center px-12">
        <Ico n="kaneai.svg" s={28} />
        <p className="mt-4 text-[24px] font-medium leading-[32px] tracking-[-1px]">What do you want to test today?</p>
        <div className="input mt-8 w-full rounded-md border border-border bg-surface [box-shadow:var(--tm-shadow-floating-sm)]">
          <div className="flex gap-2 px-4 pt-4">
            <Tag tone="blue">
              <FileText size={10} strokeWidth={1.5} aria-hidden /> SHOP-1423
            </Tag>
            <Tag>
              <Paperclip size={10} strokeWidth={1.5} aria-hidden /> checkout-prd.pdf
            </Tag>
          </div>
          <p className="px-4 pb-6 pt-3 text-b3">
            Test the checkout flow from the attached ticket and PRD
            <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />
          </p>
          <div className={`flex items-center gap-2 border-t px-3 py-2.5 ${HAIR}`}>
            <span className="flex rounded-md bg-[var(--tm-bg-fill)] p-0.5 text-b5 font-medium">
              <span className="button rounded-md bg-surface px-2.5 py-1 [box-shadow:var(--tm-shadow-floating-sm)]">Generate scenarios</span>
              <span className={`px-2.5 py-1 ${SUB}`}>Quick author</span>
            </span>
            <span className={`ml-auto flex items-center gap-1 text-b5 ${SUB}`}>
              <Monitor size={12} strokeWidth={1.5} aria-hidden /> Desktop browser <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
            </span>
            <Paperclip size={14} strokeWidth={1.5} className={`ml-2 ${SUB}`} aria-hidden />
            <Mic size={14} strokeWidth={1.5} className={SUB} aria-hidden />
            <span className="button flex size-7 items-center justify-center rounded-md bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]">
              <ArrowUp size={14} strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <span className="pill flex h-7 items-center gap-1.5 rounded-full border border-border px-3 text-b5 font-medium">
            <Monitor size={12} strokeWidth={1.5} aria-hidden /> Quick browser test
          </span>
          <span className="pill flex h-7 items-center gap-1.5 rounded-full border border-border px-3 text-b5 font-medium">
            <Sparkles size={12} strokeWidth={1.5} aria-hidden /> Quick app test
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. authoring: plain-English steps, exported code ---------- */

export function AuthorScreen() {
  const steps = ["Go to staging.acme.com", "Search for running shoes", "Add the first result to the cart", "Pay with the saved test card", "Check the order number"];
  const code = [
    ["await page.goto(", "'/'", ");"],
    ["await page.fill(", "'#search'", ", 'shoes');"],
    ["await page.click(", "'.result >> nth=0'", ");"],
    ["await page.click(", "'text=Add to cart'", ");"],
    ["await page.check(", "'#card-4242'", ");"],
    ["await page.waitForSelector(", "'#order'", ");"],
  ];
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Check out with a saved card" />
      <div className="grid min-h-0 flex-1 grid-cols-[280px_minmax(0,1fr)]">
        <div className={`flex flex-col border-r p-5 ${HAIR}`}>
          <span className="text-b5 font-medium uppercase tracking-[1px] text-muted-foreground">Steps</span>
          <div className="mt-3 flex flex-col gap-2">
            {steps.map((s, i) => (
              <div key={s} className="input flex h-9 items-center gap-2.5 rounded-md border border-border px-3 text-b4">
                <span className={`w-3 flex-none text-b5 ${SUB}`}>{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{s}</span>
                <Ok />
              </div>
            ))}
          </div>
          <div className="input mt-auto flex h-10 items-center gap-2 rounded-md border border-foreground px-3 text-b4">
            <Sparkles size={14} strokeWidth={1.5} className="text-[var(--tm-fg-link)]" aria-hidden />
            <span className={SUB}>Describe the next step</span>
            <span className="button ml-auto flex size-6 items-center justify-center rounded-md bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]">
              <ArrowUp size={12} strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col bg-[var(--tm-bg-fill)] p-5">
          <div className="flex items-center gap-2">
            <span className="flex rounded-md bg-surface p-0.5 text-b5 font-medium">
              <span className="button rounded-md bg-[var(--tm-button-primary)] px-2.5 py-1 text-[var(--tm-fg-inverse)]">Playwright</span>
              <span className={`px-2.5 py-1 ${SUB}`}>Selenium</span>
              <span className={`px-2.5 py-1 ${SUB}`}>Cypress</span>
              <span className={`px-2.5 py-1 ${SUB}`}>Appium</span>
            </span>
          </div>
          <div className={`mt-3 flex flex-1 flex-col gap-1.5 overflow-hidden border border-border bg-surface p-4 text-b5 ${MONO}`}>
            <p className={`truncate ${SUB}`}>test('saved card checkout', async ({"{ page }"}) =&gt; {"{"}</p>
            {code.map(([a, b, c]) => (
              <p key={b} className="truncate whitespace-pre pl-4">
                {a}
                <span className="text-[var(--tm-fg-success)]">{b}</span>
                {c}
              </p>
            ))}
            <p className={SUB}>{"});"}</p>
          </div>
          <div className="mt-3 flex justify-end">
            <Btn primary>Export code</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. test case management: generated scenarios ---------- */

export function CasesScreen() {
  const groups: [string, [string, string, string][]][] = [
    [
      "Sign up",
      [
        ["Sign up with valid details and confirm the account", "High", "Positive"],
        ["Show an error for an email already in use", "Medium", "Negative"],
        ["Block a password shorter than 8 characters", "Medium", "Negative"],
      ],
    ],
    [
      "Sign in",
      [
        ["Sign in with a saved account", "High", "Positive"],
        ["Lock the account after five wrong passwords", "Medium", "Negative"],
      ],
    ],
  ];
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Test case generator" />
      <div className={`border-b px-5 py-3 ${HAIR}`}>
        <p className="text-b3 font-medium">Test the onboarding flow for acme.com with the attached PRD</p>
        <p className={`mt-0.5 flex items-center gap-1 text-b5 ${SUB}`}>
          <Sparkles size={10} strokeWidth={1.5} aria-hidden /> 16 scenarios generated in 4 groups
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-5 py-3">
        <span className={`input flex h-8 items-center gap-2 rounded-md border border-border px-2.5 text-b4 ${SUB}`}>
          <Search size={12} strokeWidth={1.5} aria-hidden /> Search test cases
        </span>
        {groups.map(([g, cases]) => (
          <div key={g} className="border border-border">
            <div className={`flex h-8 items-center gap-2 border-b bg-[var(--tm-bg-fill)] px-3 text-b4 font-medium ${HAIR}`}>
              <span className="check flex size-3.5 items-center justify-center rounded-sm bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]">
                <Check size={9} strokeWidth={2} aria-hidden />
              </span>
              {g}
              <span className={`ml-auto text-b5 font-normal ${SUB}`}>{cases.length} cases</span>
            </div>
            {cases.map(([t, p, k]) => (
              <div key={t} className={`flex h-9 items-center gap-2 border-b px-3 text-b4 last:border-b-0 ${HAIR}`}>
                <span className="check flex size-3.5 flex-none items-center justify-center rounded-sm bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]">
                  <Check size={9} strokeWidth={2} aria-hidden />
                </span>
                <span className="min-w-0 flex-1 truncate">{t}</span>
                <Tag>{p}</Tag>
                <Tag tone={k === "Positive" ? "ok" : "warn"}>{k}</Tag>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={`flex items-center gap-2 border-t px-5 py-3 ${HAIR}`}>
        <span className={`text-b5 ${SUB}`}>16 of 16 selected</span>
        <span className="ml-auto flex gap-2">
          <Btn>Create 16 test cases</Btn>
          <Btn primary>Create and automate</Btn>
        </span>
      </div>
    </div>
  );
}

/* ---------- the six capability tabs ---------- */

const Step = ({ n, children, right, indent }: { n?: number; children: ReactNode; right?: ReactNode; indent?: boolean }) => (
  <div className={`input flex h-9 items-center gap-2.5 rounded-md border border-border bg-surface px-3 text-b4 ${indent ? "ml-8" : ""}`}>
    {n !== undefined && <span className={`w-3 flex-none text-b5 ${SUB}`}>{n}</span>}
    <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate">{children}</span>
    {right ?? <Ok />}
  </div>
);
const Var = ({ children }: { children: ReactNode }) => <span className={`text-b5 text-[var(--tm-fg-link)] ${MONO}`}>{children}</span>;

/* sophisticated testing: conditions in plain words */
export function ConditionScreen() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Sign in and open the dashboard" />
      <div className="flex flex-col gap-2 p-6">
        <Step n={1}>Go to staging.acme.com</Step>
        <Step n={2}>Click on the menu button</Step>
        <div className="flex flex-col gap-2 border border-[var(--tm-border-emphasis)] p-3">
          <p className="flex items-center gap-2 text-b4 font-medium">
            <GitBranch size={14} strokeWidth={1.5} aria-hidden />
            If <Var>login_button_visible</Var> is <Var>true</Var>
          </p>
          <Step indent>Click on the login button</Step>
          <Step indent>Enter the password from the test data</Step>
          <p className={`flex items-center gap-2 text-b4 ${SUB}`}>
            <CornerDownRight size={14} strokeWidth={1.5} aria-hidden /> Else, open the dashboard
          </p>
        </div>
        <Step n={4}>Assert the welcome message shows the user's name</Step>
      </div>
    </div>
  );
}

/* API testing: an API call between UI steps */
export function ApiScreen() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Place an order and check the API" />
      <div className="flex flex-col gap-2 p-6">
        <Step n={1}>Add running shoes to the cart and check out</Step>
        <div className="flex flex-col border border-[var(--tm-border-emphasis)]">
          <div className={`flex h-9 items-center gap-2.5 border-b px-3 text-b4 ${HAIR}`}>
            <span className={`w-3 text-b5 ${SUB}`}>2</span>
            <Tag tone="blue">GET</Tag>
            <span className={`min-w-0 flex-1 truncate text-b5 ${MONO}`}>https://api.acme.com/orders/{"{order_id}"}</span>
            <Tag tone="ok">200 OK · 142 ms</Tag>
          </div>
          {[
            ["status", "equals", "200"],
            ["body.status", "equals", "\"paid\""],
            ["body.total", "equals", "129.00"],
          ].map(([a, b, c]) => (
            <div key={a} className="flex h-8 items-center gap-2 px-3 pl-8 text-b5">
              <span className={MONO}>{a}</span>
              <span className={SUB}>{b}</span>
              <span className={MONO}>{c}</span>
              <span className="ml-auto">
                <Ok />
              </span>
            </div>
          ))}
        </div>
        <Step n={3}>Check the order page shows "Paid"</Step>
      </div>
    </div>
  );
}

/* Jira: tag KaneAI on a ticket */
export function JiraScreen() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className={`flex h-11 flex-none items-center gap-2 border-b px-5 text-b4 ${HAIR}`}>
        <span className={SUB}>Projects / Shop /</span>
        <span className="font-medium">SHOP-1423</span>
        <span className="ml-auto">
          <Tag tone="blue">In review</Tag>
        </span>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <p className="text-b2 font-medium">Pay with a saved card at checkout</p>
        <p className={`text-b4 ${SUB}`}>Returning users can pick a saved card, skip the card form and see the order number after paying.</p>
        <div className="flex gap-3">
          <span className="flex size-7 flex-none items-center justify-center rounded-full bg-[var(--tm-bg-fill)] text-b5 font-medium">PB</span>
          <div className="input flex-1 rounded-md border border-border px-3 py-2 text-b4">
            <span className="font-medium text-[var(--tm-fg-link)]">@KaneAI</span> build and run tests from this ticket
          </div>
        </div>
        <div className="flex gap-3">
          <span className="flex size-7 flex-none items-center justify-center rounded-full border border-border">
            <Ico n="kaneai.svg" s={14} />
          </span>
          <div className="flex-1 border border-border bg-[var(--tm-bg-fill)] px-3 py-2.5 text-b4">
            <p className="font-medium">8 test cases created and run</p>
            <p className={`mt-1 flex items-center gap-2 text-b5 ${SUB}`}>
              <Tag tone="ok">7 passed</Tag>
              <Tag tone="warn">1 failed</Tag>
              Bug SHOP-1431 filed with video and logs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* single click test execution: run or schedule a suite */
export function RunScreen() {
  const rows: [string, string][] = [
    ["chrome.png", "Chrome 128 · Windows 11"],
    ["edge.png", "Edge 127 · Windows 11"],
    ["firefox.png", "Firefox 129 · macOS Sonoma"],
  ];
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Checkout regression · 24 tests" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <span className="text-b5 font-medium uppercase tracking-[1px] text-muted-foreground">Run on</span>
          {rows.map(([i, t]) => (
            <div key={t} className="input flex h-9 items-center gap-2.5 rounded-md border border-border px-3 text-b4">
              <Ico n={i} s={14} />
              {t}
              <span className="check ml-auto flex size-3.5 items-center justify-center rounded-sm bg-[var(--tm-button-primary)] text-[var(--tm-fg-inverse)]">
                <Check size={9} strokeWidth={2} aria-hidden />
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-b4">Schedule</span>
          <span className="select ml-auto flex h-8 items-center gap-2 rounded-md border border-border px-3 text-b4">
            Every weekday at 09:00 <ChevronDown size={12} strokeWidth={1.5} aria-hidden />
          </span>
        </div>
        <div className={`mt-auto flex items-center gap-2 border-t pt-4 ${HAIR}`}>
          <span className={`text-b5 ${SUB}`}>Runs on HyperExecute · 24 parallel sessions</span>
          <span className="ml-auto">
            <Btn primary>
              <Play size={12} strokeWidth={1.5} aria-hidden /> Run now
            </Btn>
          </span>
        </div>
      </div>
    </div>
  );
}

/* smart versioning: every change kept */
export function VersionScreen() {
  const versions: [string, string, string][] = [
    ["v4", "Added a check for the order email", "Today, 10:42"],
    ["v3", "Healed the pay button locator", "Yesterday"],
    ["v2", "Switched to the saved test card", "2 days ago"],
    ["v1", "Created from SHOP-1423", "Last week"],
  ];
  return (
    <div className="flex h-full bg-surface">
      <div className={`flex w-[300px] flex-none flex-col border-r ${HAIR}`}>
        <div className={`flex h-11 items-center gap-2 border-b px-5 text-b4 font-medium ${HAIR}`}>
          <GitBranch size={14} strokeWidth={1.5} aria-hidden /> Version history
        </div>
        {versions.map(([v, t, d], i) => (
          <div key={v} className={`flex flex-col gap-0.5 border-b px-5 py-3 ${HAIR} ${i === 0 ? "bg-[var(--tm-bg-fill)]" : ""}`}>
            <span className="flex items-center gap-2 text-b4 font-medium">
              {v} {i === 0 && <Tag>Current</Tag>}
            </span>
            <span className="truncate text-b5">{t}</span>
            <span className={`text-b5 ${SUB}`}>{d}</span>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <span className="text-b5 font-medium uppercase tracking-[1px] text-muted-foreground">Changes in v4</span>
        <Step n={5}>Check the order number shows</Step>
        <div className="input flex h-9 items-center gap-2.5 rounded-md border border-[var(--tm-fg-success)] bg-[var(--tm-green-000)] px-3 text-b4">
          <span className="w-3 text-b5 text-[var(--tm-fg-success)]">+</span>
          Check the order email arrives within a minute
        </div>
        <div className="mt-auto flex justify-end gap-2">
          <Btn>Compare</Btn>
          <Btn>Restore v3</Btn>
        </div>
      </div>
    </div>
  );
}

/* auto healing: a broken locator fixed at runtime */
export function HealScreen() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <Bar title="Check out with a saved card" right={<Tag tone="ok">Passed · 1 step healed</Tag>} />
      <div className="flex flex-col gap-2 p-6">
        <Step n={1}>Go to staging.acme.com</Step>
        <Step n={2}>Add running shoes to the cart</Step>
        <div className="flex flex-col border border-[var(--tm-border-emphasis)]">
          <div className="flex h-9 items-center gap-2.5 px-3 text-b4">
            <span className={`w-3 text-b5 ${SUB}`}>3</span>
            <span className="flex-1">Click on Pay now</span>
            <Tag tone="blue">
              <Wrench size={10} strokeWidth={1.5} aria-hidden /> Healed
            </Tag>
          </div>
          <div className={`flex flex-col gap-1.5 border-t px-3 py-2.5 pl-8 text-b5 ${HAIR}`}>
            <p className="flex items-center gap-2">
              <span className={SUB}>Not found</span>
              <span className={`line-through ${SUB} ${MONO}`}>#pay-btn</span>
            </p>
            <p className="flex items-center gap-2">
              <span className={SUB}>Used</span>
              <span className={MONO}>button[data-test="pay"]</span>
            </p>
            <p className={SUB}>The button was renamed in the new checkout. The test kept running.</p>
          </div>
        </div>
        <Step n={4}>Check the order number shows</Step>
      </div>
    </div>
  );
}
