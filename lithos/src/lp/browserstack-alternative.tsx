import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Bot, Check, ClipboardList, CloudCog, Monitor, Server, Sparkles, Zap } from "lucide-react";
import "../index.css";
import { ArrowChip, Section } from "../lib/ui";
import GuideLines from "../components/GuideLines";
import Header from "../components/Header";
import { CertMark } from "../components/CertMarks";
import TrustedBy from "../sections/TrustedBy";
import Stories from "../sections/Stories";
import Faq from "../sections/Faq";
import Enterprise from "../sections/Enterprise";
import Footer from "../sections/Footer";
import CompareDuel from "../pieces/CompareDuel";
import { FoldHead } from "../pieces/compare/parts";
import type { MatrixGroup } from "../pieces/compare/MatrixTable";
import { GartnerCta, Reviews, Switch, gartnerFaq, type Review } from "../alternatives/AlternativePage";

/* Ad page: testmuai.com/lp/browserstack-alternative, in the home page's
   style, built for paid traffic. The ad's own words, in sentence case and
   without "!", in the order a visitor from the ad needs them:

   slim ad bar, split hero (claim, sign-up, Gartner and security badges on
   the left, the migration screen on the right, all in the first screen),
   logo wall, head to head, pricing (one tab per product), switch steps,
   the unified testing cloud, the Gartner banner, customer stories, reviews, FAQ, closing call,
   footer.

   Left out from the live ad: the six AI feature cards (a product tour that
   doesn't answer "why switch") and the Gartner fine print under the FAQ
   (the full citation is in the Gartner FAQ answer). */

const START = "https://accounts.testmuai.com/register";
const DEMO = "https://www.testmuai.com/demo/";

/* ---------- hero: the kit's split hero ---------- */

const HERO = "/kit/hero/browserstack-alternative";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* the live ad's "Globally secured" badges */
const CERTS = ["SOC 2", "CCPA", "GDPR", "CSA"];

function SplitHero() {
  return (
    <section className="tm-hero tm-hero--split">
      <div className="tm-frame tm-hero__inner">
        <div className="tm-hero__grid">
          <div>
            <h1 className="[text-wrap:balance]">The best alternative to BrowserStack</h1>
            <p className="tm-hero__promise">
              Blazing-fast, scalable, and secure test orchestration and execution, built for reliability and priced right.
            </p>
            <div className="tm-actions tm-hero__actions">
              <a className="tm-btn tm-btn--primary tm-btn--arrow" href={START}>
                Start free with Google
                <span className="tm-chip" aria-hidden="true">
                  <span>
                    <Arrow />
                    <Arrow />
                  </span>
                </span>
              </a>
              <a className="tm-btn tm-btn--secondary" href={START}>
                Start free with Email
              </a>
            </div>

            {/* the badges: Gartner first, then the security marks */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6 border-t border-border pt-6">
              <div className="max-w-[240px]">
                <p className="mono text-b4 uppercase tracking-[0.14em] text-muted-foreground">Gartner® Magic Quadrant™</p>
                <p className="mt-1 text-b1 font-medium">A Leader in 2026</p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="mono text-b4 uppercase tracking-[0.14em] text-muted-foreground">Globally secured</p>
                <div className="flex items-center gap-3 text-foreground">
                  {CERTS.map((name) => (
                    <div key={name} className="h-14 w-14">
                      <CertMark name={name} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="tm-hero__stage">
            <img className="tm-scene" src={`${HERO}/hero-bg.jpg`} alt="" />
            {/* the picture is see-through: it sits on the scene itself */}
            <div className="tm-hero__screen !overflow-visible !bg-transparent">
              <img
                src={`${HERO}/screen.webp`}
                width={2000}
                height={1104}
                fetchPriority="high"
                alt="Are you migrating from BrowserStack? The same Java test before and after, with four lines changed"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- head to head: the ad's table, row for row ---------- */

const duel: MatrixGroup[] = [
  {
    label: "Testing platform",
    rows: [
      { name: "End-to-end testing", values: [true, true] },
      { name: "Web and mobile automation cloud", values: [true, true] },
      { name: "AI features", values: [true, "Limited"] },
      { name: "On-premise automation cloud", values: [true, true] },
      { name: "Test orchestration", values: ["Up to 70% faster", "Available but slower"] },
      { name: "Unlimited geolocation testing", values: ["120+ countries", "Limited"] },
      { name: "Private real device cloud", values: [true, "Limited"] },
      { name: "AI native insights", values: ["Advanced", "Limited"] },
      { name: "Visual testing", values: [true, "Limited"] },
      { name: "Integration with Jira, Slack and other PM tools", values: [true, "Limited"] },
    ],
  },
];

/* ---------- pricing: the ad's seven product tabs ----------
   The first four set a price against BrowserStack's; HyperExecute, KaneAI
   and On-premise show the product and its calls, as on the live ad. */

type PriceTab = {
  kind: "price";
  tab: string;
  per: string;
  rival: { plan: string; price: string };
  ours: { plan: string; price: string };
  saves: string;
  note?: string;
};

type ProductTab = {
  kind: "product";
  tab: string;
  title: string;
  body: string;
  items: string[];
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

const tabs: (PriceTab | ProductTab)[] = [
  { kind: "price", tab: "Live", per: "1 user", rival: { plan: "Desktop and mobile", price: "$39" }, ours: { plan: "Desktop and mobile", price: "$15" }, saves: "$288" },
  { kind: "price", tab: "Automate", per: "1 parallel test", rival: { plan: "Desktop and mobile", price: "$175" }, ours: { plan: "Desktop and mobile", price: "$139" }, saves: "$432" },
  { kind: "price", tab: "App Live", per: "1 user", rival: { plan: "Mobile only", price: "$39" }, ours: { plan: "Desktop and mobile", price: "$25" }, saves: "$168", note: "Plus all the benefits of the TestMu AI Live plan" },
  { kind: "price", tab: "App Automate", per: "1 parallel test", rival: { plan: "Mobile app testing", price: "$199" }, ours: { plan: "Web and mobile app testing", price: "$139" }, saves: "$720" },
  {
    kind: "product",
    tab: "HyperExecute",
    title: "Blazing fast next gen testing cloud",
    body: "Experience lightning-fast test execution cloud of 3000+ browsers that is up to 70% faster than any traditional Selenium Grid cloud.",
    items: ["Intelligent test execution", "Dependency caching", "Test artifact management", "AI based CI features", "Customizable test environments", "Command line binary", "Automatic tunnel management", "Smart workflows"],
    primary: { label: "Try it now", href: START },
    secondary: { label: "Book a demo", href: DEMO },
  },
  {
    kind: "product",
    tab: "KaneAI",
    title: "Testing assistant, world's first end to end software testing agent",
    body: "Advanced AI native platform built on modern Large Language Models (LLMs). Unique approach to plan, author and evolve end to end tests using natural language.",
    items: ["Test generation and evolution", "Multi-language code export", "Intelligent test planner", "Smart versioning support", "Inline test failure triaging", "Smart show-me mode", "2-way test editing", "Single click test scheduling"],
    primary: { label: "Book a demo", href: DEMO },
  },
  {
    kind: "product",
    tab: "On-premise",
    title: "On-premise Selenium Grid for enterprises",
    body: "Leverage the convenience of TestMu AI cloud infrastructure paired with security and performance behind your own firewall.",
    items: ["Concurrency control", "Custom reports", "Enterprise access control", "Enterprise proxy support", "Custom feature implementation", "No more scalability roadblocks", "Lightning-fast test execution", "Instant access to video logs"],
    primary: { label: "Contact sales", href: DEMO },
    secondary: { label: "Book a demo", href: DEMO },
  },
];

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const Dash = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
  </svg>
);

function PriceCells({ p }: { p: PriceTab }) {
  return (
    <div className="tm-grid tm-grid--2 tm-pcs">
      <div className="tm-cell tm-pc">
        <div className="tm-pc__top">
          <h3>BrowserStack</h3>
          <div className="tm-pc__price">
            <span className="tm-pixel">{p.rival.price}</span>
            <small>/month, billed annually</small>
          </div>
        </div>
        <ul className="tm-pc__list">
          <li className="tm-label">{p.tab}</li>
          <li><Dash />{p.rival.plan}</li>
          <li><Dash />{p.per}</li>
        </ul>
      </div>
      <div className="tm-cell tm-pc tm-pc--popular">
        <span className="tm-pc__flag">Best deal</span>
        <div className="tm-pc__top">
          <h3>TestMu AI</h3>
          <div className="tm-pc__price">
            <span className="tm-pixel">{p.ours.price}</span>
            <small>/month, billed annually</small>
          </div>
          <div className="tm-pc__cta">
            <a className="tm-btn tm-btn--primary tm-btn--arrow" href={START}>
              Start testing now
              <span className="tm-chip" aria-hidden="true">
                <span>
                  <Arrow />
                  <Arrow />
                </span>
              </span>
            </a>
          </div>
        </div>
        <ul className="tm-pc__list">
          <li className="tm-label">{p.tab}</li>
          <li><Tick />{p.ours.plan}</li>
          <li><Tick />Your annual savings {p.saves}</li>
          {p.note && <li><Tick />{p.note}</li>}
        </ul>
      </div>
    </div>
  );
}

function ProductCells({ p }: { p: ProductTab }) {
  return (
    <div className="tm-join tm-pcs">
      <div className="flex flex-col gap-2 !p-8">
        <span className="tag self-start rounded-sm bg-[var(--tm-bg-fill)] px-2 py-0.5 text-b4 font-medium">{p.tab}</span>
        <h3 className="mt-2 !text-[length:var(--tm-h4-size)] !font-medium !leading-[var(--tm-h4-line)] !tracking-[var(--tm-h4-tracking)] [text-wrap:balance]">{p.title}</h3>
        <p className="text-b2 text-muted-foreground">{p.body}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <a className="btn btn-lg btn-primary" href={p.primary.href}>{p.primary.label}</a>
          {p.secondary && <a className="btn btn-lg btn-secondary" href={p.secondary.href}>{p.secondary.label}</a>}
        </div>
      </div>
      <ul className="grid content-start gap-3 !p-8 sm:grid-cols-2">
        {p.items.map((it) => (
          <li key={it} className="flex items-center gap-2 text-b2">
            <Check size={16} strokeWidth={1.5} aria-hidden />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pricing() {
  const [on, setOn] = useState(0);
  const t = tabs[on];
  return (
    <Section>
      <FoldHead lead="TestMu AI vs BrowserStack," title="save up to 40%" body="Monthly list prices, billed annually, as of November 2026.">
        <div className="tm-seg mt-8 flex-wrap" role="group" aria-label="Product">
          {tabs.map((x, i) => (
            <button key={x.tab} aria-pressed={i === on} onClick={() => setOn(i)}>
              {x.tab}
            </button>
          ))}
        </div>
      </FoldHead>
      {t.kind === "price" ? (
        <div className="-mx-8">
          <PriceCells p={t} />
        </div>
      ) : (
        <ProductCells p={t} />
      )}
    </Section>
  );
}

/* ---------- the unified testing cloud: the ad's platform diagram ----------
   Plan, author, execute, analyse as four joined cells, then where it runs
   and what it plugs into as two. */

const stages = [
  { icon: ClipboardList, product: "Test Manager", stage: "Planning", items: ["AI native test case management", "1-click migration from other platforms", "Link Jira issues with Test Manager"] },
  { icon: Bot, product: "KaneAI", stage: "Authoring", items: ["Natural language based test case generation", "Multi-language code export", "Intelligent test planner"] },
  { icon: Zap, product: "HyperExecute", stage: "Execute", items: ["Real device", "Automation", "Visual testing", "API testing", "Performance testing", "Accessibility testing"] },
  { icon: Sparkles, product: "Test Intelligence", stage: "Analysis", items: ["Error forecasting", "Test coverage analysis", "Root cause analysis"] },
];

const deploy = [
  { icon: Monitor, name: "Shared cloud" },
  { icon: CloudCog, name: "Private cloud" },
  { icon: Server, name: "On-premise" },
];

const TOOLS = ["jira", "github", "gitlab", "slack", "microsoftteams", "jenkins", "azuredevops", "linear"];

function UnifiedCloud() {
  return (
    <Section>
      <FoldHead lead="Experience the power of" title="unified testing cloud">
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Get started for free
          <ArrowChip />
        </a>
      </FoldHead>
      <div className="tm-reveal">
        <ol className="tm-join">
          {stages.map(({ icon: Icon, product, stage, items }) => (
            <li key={product} className="flex flex-col !p-8">
              <Icon size={20} strokeWidth={1.5} aria-hidden />
              <h3 className="mt-4 !text-[length:var(--tm-h5-size)] !font-medium !leading-[var(--tm-h5-line)] !tracking-[var(--tm-h5-tracking)]">{product}</h3>
              <p className="mono mt-6 border-t border-border pt-6 text-b4 uppercase tracking-[0.14em] text-muted-foreground">{stage}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-b3">
                    <Check size={16} strokeWidth={1.5} aria-hidden className="mt-[2px] flex-none" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="tm-join !border-t-0">
          <div className="flex flex-col gap-4 !p-8">
            <p className="text-b2 font-medium">Flexible deployment models on</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {deploy.map(({ icon: Icon, name }) => (
                <li key={name} className="flex items-center gap-2 text-b3 text-muted-foreground">
                  <Icon size={20} strokeWidth={1.5} aria-hidden className="text-foreground" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 !p-8">
            <p className="text-b2 font-medium">120+ integrations</p>
            <ul className="flex flex-wrap items-center gap-2">
              {TOOLS.map((t) => (
                <li key={t} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface">
                  <img src={`/img/integrations/color/${t}.svg`} alt={t} className="h-5 w-5 object-contain" loading="lazy" />
                </li>
              ))}
              <li className="ml-2 text-b3 text-muted-foreground">and more</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- reviews: the ad's seven, word for word ---------- */

const IMG = "https://assets.testmuai.com/resources/images";
const CAPTERRA = { icon: `${IMG}/lambdaTestReview/Capterra.svg`, label: "Posted on Capterra" };

const reviews: Review[] = [
  {
    name: "Michelle Walstra",
    by: "@michellesjames",
    quote: "Within 5 minutes of using @testmuai, I can already tell this product is going to add immense value.",
    img: `${IMG}/michellesjames.png`,
    url: "https://twitter.com/michellesjames",
    on: "x",
  },
  {
    name: "Matthew Bryson",
    by: "@mbrysonuk",
    quote: "Second day using @testmuai and it's already proven itself a lot faster than Cross Browser Testing and BrowserStack, at half the price!",
    img: `${IMG}/matthew-bryson-review.jpg`,
    url: "https://twitter.com/mbrysonuk/status/1238148964693803009",
    on: "x",
  },
  {
    name: "Hiroyuki Maruno",
    by: "@hirokyMaruno",
    quote: "For cross browser testing, BrowserStack seems to be the default, but it's too heavy, difficult to use, and expensive. So I'm trying out other testing tools. So far, TestMu AI seems to be the best.",
    img: `${IMG}/peroyuki_-review.png`,
    url: "https://twitter.com/peroyuki_/status/1269886996693962752",
    on: "x",
  },
  {
    name: "Eric G",
    by: "Capterra reviewer",
    quote: "Seems like a good alternative to BrowserStack. The inclusion of a free tier is a definite plus. There were a good mix of real devices.",
    img: `${IMG}/lambdaTestReview/capterra-logo-icon-2.png`,
    url: "https://www.capterra.com/p/170732/LambdaTest/reviews/",
    on: CAPTERRA,
  },
  {
    name: "Ben Pritchard",
    by: "@yesiamben",
    quote: "Super top notch customer support from @testmuai- just throwing it out there if you're looking for a decent browser testing platform, they get my full double thumbs up. 👍👍",
    img: `${IMG}/ben.png`,
    url: "https://twitter.com/yesiamben",
    on: "x",
  },
  {
    name: "Karine Kirche",
    by: "AWS Marketplace",
    quote: "My experiences with BrowserStack and TestMu AI include conducting very important tests on both products. I was really surprised by TestMu AI. It was a very good service and for the price, I think it is a very good solution.",
    img: `${IMG}/youpi78.png`,
    url: "https://aws.amazon.com/marketplace/",
    on: { icon: "/img/integrations/color/aws.svg", label: "Posted on AWS Marketplace" },
  },
  {
    name: "James Davis",
    by: "@jamesdavis",
    quote: "I evaluated a lot of AI automation testing tools earlier this year and ended up going with TestMu AI. We've been using them for a couple months and my QA team loves it. KaneAI is ahead of the competition. We highly recommend.",
    img: `${IMG}/james-davis.png`,
    url: "https://twitter.com/jamesdavis",
    on: "x",
  },
];

/* ---------- FAQ: the ad's fifteen questions, in the ad's order ---------- */

const faq = [
  {
    q: "What is the best BrowserStack alternative?",
    a: "Choose the alternative that covers the BrowserStack products your team uses at a lower cost for the sessions you run. TestMu AI runs live and automated cross browser testing and has a counterpart for BrowserStack Live, Automate, App Live, App Automate, Percy, Accessibility, Low Code Automation and Test Management. It prices live testing per parallel session, where BrowserStack Live and App Live charge per user, and it adds the KaneAI test authoring agent and HyperExecute, which runs test suites up to 70% faster than traditional grids.",
  },
  {
    q: "Is BrowserStack free?",
    a: "Not for its core testing products. BrowserStack's pricing page lists no free plan for Live, App Live, Automate or App Automate; its support FAQ lists sign-up trials of 30, 30, 60 and 100 minutes, and the Live trial has limited browser access. Percy, Test Management, Low Code Automation and Accessibility have free plans. BrowserStack sells monthly and annual subscriptions only, with no pay-per-use option. TestMu AI offers free plans for Live, Automation, HyperExecute, SmartUI, Accessibility and Test Management, listed on its pricing page.",
  },
  {
    q: "Is there a free BrowserStack alternative?",
    a: "Yes. Most TestMu AI products have a free plan, so you can run real tests before you pay. Live Free includes limited 2-minute sessions, renewed monthly. Automation Free includes 100 lifetime minutes on 2 parallel sessions, with no credit card. HyperExecute Free includes 300 minutes, SmartUI Free 2,000 lifetime screenshots, and Test Management Free unlimited projects. Kane CLI is free to install. Runs use KaneAI credits from your TestMu AI account, on your own machine or on the TestMu AI cloud grid. Start free with 10,000 credits, valid for 30 days, without a credit card.",
  },
  {
    q: "Is there an open source BrowserStack alternative?",
    a: "Yes, if your team runs the infrastructure itself. Selenium Grid and Playwright are open source under the Apache 2.0 license and free to use, but you supply the machines and any real devices, and you run, scale and patch the grid yourself. TestMu AI runs the same Selenium and Playwright tests on 3,000+ browser and OS combinations, and Appium, Espresso and XCUITest tests on 50,000+ real Android and iOS devices, with no grid to maintain.",
  },
  {
    q: "Is TestMu AI a cheaper alternative to BrowserStack?",
    a: "On most matched plans, yes. Desktop web automation is $79 a month per parallel on TestMu AI against $99 on BrowserStack, and real-device app automation is $199 on both. Live testing with real devices is $39 on both, though TestMu AI prices per parallel session and BrowserStack per user. BrowserStack is cheaper if you want desktop and real mobile browser automation in one plan: $175, against $79 plus $199 on TestMu AI (list prices for annual billing, checked November 19, 2026).",
  },
  {
    q: "Is there a BrowserStack alternative for mobile app testing on real devices?",
    a: "Yes. TestMu AI Real Device Cloud runs manual and automated app tests on 50,000+ real Android and iOS devices. Real Device Plus Live costs $39/month per parallel, billed annually, and includes biometrics, Apple Pay, SIM testing and GPS geolocation in 150+ countries; App Live lists those device features from Team Pro and geolocation from Team. Real Device Plus Automation Cloud, at $199/month per parallel, includes Smart AI Heal, Apple Pay automation and audio and camera injection, which App Automate lists on Device Cloud Pro.",
  },
  {
    q: "Is there a no-code alternative to BrowserStack Low Code Automation?",
    a: "Yes. KaneAI, the TestMu AI agent for test authoring, writes tests from plain-language prompts, PRDs, Jira tickets, PDFs, images, audio and video, so authoring a test needs no scripting. It is priced per agent: Starter $17, Pro $89 and Max $179 per agent per month, billed annually, and Max covers both web and native app tests. Kane CLI is free to install, its runs use KaneAI credits, and you can start free with 10,000 credits, valid for 7 days. BrowserStack Low Code Automation has a Free plan, and its paid tiers are quote-only.",
  },
  {
    q: "How does KaneAI differ from BrowserStack Low Code Automation?",
    a: "The main differences are code export, app coverage and self-healing. KaneAI generates Selenium, Playwright or Appium code, while Low Code Automation exports tests as Selenium IDE (.side) or Nightwatch.js files. One KaneAI Max agent authors both web and native app tests; BrowserStack sells App Low Code Automation as a separate, quote-only product. KaneAI Auto-Heal runs in every test run and uses credits when it recovers a locator, while BrowserStack lists its Self-healing Agent from the quote-only Low Code Automation Pro plan.",
  },
  gartnerFaq,
  {
    q: "How do I migrate from BrowserStack to TestMu AI?",
    a: "Keep your scripts; change how they connect. For Selenium, use your TestMu AI credentials and hub.lambdatest.com/wd/hub, and swap bstack:options for LT:Options. The hub.lambdatest.com and mobile-hub.lambdatest.com addresses are the live TestMu AI endpoints. Appium uses mobile-hub.lambdatest.com/wd/hub, Playwright the TestMu AI CDP endpoint, Cypress lambdatest-cypress-cli. The BrowserStack to TestMu AI migration guide covers Selenium 3 and Selenium 4 tests, and the Appium migration guide covers app tests.",
  },
  {
    q: "Can I test local and private URLs on TestMu AI the way I do with BrowserStack Local?",
    a: "Yes. TestMu AI connects to localhost, staging and firewalled apps through the LT Tunnel CLI or the Underpass desktop client. In live sessions the tunnel works for desktop browsers, virtual mobile browsers and apps, and ChromeOS browsers and apps. In automated tests you turn it on with the tunnel capability inside LT:Options, and you can set a tunnel name to route specific tests through a specific tunnel.",
  },
  {
    q: "Does BrowserStack limit how long a single test can run?",
    a: "Yes. BrowserStack's support FAQ caps a single Automate session at 1 hour and says the limit is not configurable; a longer session is stopped and marked TIMEOUT, so longer flows have to be split into separate sessions. App Automate sessions stop after 2 hours by default, with extended limits on enterprise plans. Automate's idle timeout defaults to 90 seconds with a 300-second maximum, while the TestMu AI Selenium idle timeout can be extended to 1,800 seconds.",
  },
  {
    q: "Can I run BrowserStack on-premise behind my firewall?",
    a: "BrowserStack's docs list no on-premise option for its browser and device testing clouds. Automate Self-Hosted runs a desktop browser grid in your own AWS, Azure or GCP account, the only cloud providers its install accepts, and Custom Device Lab reserves exclusive devices on BrowserStack's cloud. TestMu AI offers SaaS, private cloud and on-premise deployment, including a Private Real Device Cloud that hosts real devices in your own infrastructure, behind your firewall.",
  },
  {
    q: "Which security certifications does TestMu AI hold?",
    a: "TestMu AI is certified to SOC 2 Type II, ISO 27001:2022, ISO 27017:2015 and ISO 27701:2019, as listed in its Trust Center. Data at rest is encrypted with AES-256, with keys managed by key management services, and data in transit uses TLS 1.2 and above. Single sign-on runs on SAML 2.0 with SCIM provisioning for identity providers such as Okta, Azure AD, PingOne and JumpCloud, on select packages.",
  },
  {
    q: "Which BrowserStack competitors should I compare?",
    a: "BrowserStack competitors include TestMu AI, Sauce Labs, TestingBot, TestGrid and AWS Device Farm, and some teams run their own Selenium Grid or Playwright instead. TestMu AI publishes a separate comparison page for each of the four other cloud platforms, a product-by-product BrowserStack alternative page, and guides to cross browser testing tools and real device cloud platforms with wider shortlists.",
  },
];

/* ---------- the page ---------- */

declare global {
  interface Window {
    TestMu?: { init: (root?: Element) => void };
  }
}

function Page() {
  const kit = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = kit.current;
    if (!el || el.dataset.tmReady) return;
    el.dataset.tmReady = "1";
    window.TestMu?.init(el);
  }, []);

  return (
    <div ref={kit} className="relative min-h-screen bg-background font-body">
      <Header slim />
      <SplitHero />
      <main className="relative [&_.sticky]:!top-16">
        <GuideLines />
        <TrustedBy />
        <CompareDuel
          lead="Modernize your test stack."
          title="Run tests faster, smarter"
          body="BrowserStack is stuck with rigid, monolithic architectures that lead to unreliable test runs, sluggish performance, and higher costs, ultimately impacting the customer experience."
          cta="Start testing for free"
          rival={{ name: "BrowserStack" }}
          groups={duel}
        />
        <Pricing />
        <Switch
          lead="Make a seamless"
          title="transition"
          body="Switching from BrowserStack to TestMu AI is straightforward. Simply update the remote WebDriver URL, access key, and TestMu AI endpoint. Define your automation capabilities to run your existing test builds smoothly."
        />
        <UnifiedCloud />
        <GartnerCta />
        <Stories />
        <Reviews
          reviews={{
            lead: "Why teams choose TestMu AI",
            title: "over BrowserStack",
            body: "Reviews from people who used both, as they posted them.",
            items: reviews,
          }}
        />
        <Faq items={faq} />
        <Enterprise
          title="TestMu AI for enterprise"
          body="Get access to solutions built on enterprise-grade security, privacy, & compliance."
        />
        <Footer />
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Page />
    </MotionConfig>
  </StrictMode>,
);
