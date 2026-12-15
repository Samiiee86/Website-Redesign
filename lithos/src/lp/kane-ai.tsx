import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Bot, Check, FileStack, PenLine } from "lucide-react";
import "../index.css";
import { ArrowChip, Reveal, Section } from "../lib/ui";
import GuideLines from "../components/GuideLines";
import Header from "../components/Header";
import { CertMark } from "../components/CertMarks";
import TrustedBy from "../sections/TrustedBy";
import Stories from "../sections/Stories";
import Enterprise from "../sections/Enterprise";
import Footer from "../sections/Footer";
import { FoldHead } from "../pieces/compare/parts";
import { Fit, Scene } from "../pieces/Screens";
import Faq from "../sections/Faq";
import { SHOT, WIDE, ApiScreen, AuthorScreen, CasesScreen, ConditionScreen, CopilotScreen, HealScreen, JiraScreen, RunScreen, VersionScreen } from "./KaneAdScreens";
import { GartnerCta, Reviews, type Review } from "../alternatives/AlternativePage";
import type { StoriesContent } from "../sections/Stories";
import DemoPopup from "./DemoPopup";

/* Ad page: testmuai.com/lp/kane-ai, in the home page's style, built for
   paid traffic like /lp/automation-testing. The ad's own words, in
   sentence case and without "!", product first and proof after:

   slim ad bar, split hero (claim, sign-up, Gartner and security badges;
   KaneAI's product video on its painted scene), logo wall, the three
   product blocks (co-pilot, test authoring, test case management, with
   the live page's checks and pictures), the six capabilities (feature
   pointers, 3 x 2), the KaneAI page's case studies, the Gartner banner,
   reviews, FAQ, the closing call (Book a Demo opens the demo popup), slim
   footer. Copy follows the LP page changes doc of 8 Dec 2026.

   The live page loads five of the six capability texts by script, so
   only "Sophisticated testing" keeps its live words; the other five are
   short lines written from the live page's own feature names. */

const START = "https://accounts.testmuai.com/register";
const TRY_KANE = "https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/agent";
const IMG = "https://assets.testmuai.com/resources/images";
const ATP = "/kit/atp";
const SITE = "https://www.testmuai.com";

/* ---------- case studies: the KaneAI page's "Success stories" fold ---------- */

const stories: StoriesContent = {
  hero: {
    brand: `${IMG}/customer/fyscal-technologies-main.png`,
    brandAlt: "Fyscal Technologies",
    image: `${IMG}/customer/fyscal-technologies-main.webp`,
    href: `${SITE}/customers/fyscal-technologies/`,
    stat: "60%",
    statLabel: "Faster test creation",
    quote: "With KaneAI and HyperExecute, we’ve achieved a 60% reduction in test execution time, compressed regression cycles from 10 hours to a mere couple of hours.",
    name: "Fyscal Technologies",
    role: "Reclaimed 600+ engineering hours every month",
    action: "Read case study",
  },
  cells: [
    { brand: `${IMG}/customer/bajaj-finserv-main.svg`, href: `${SITE}/customers/bajaj-finserv/`, stat: "38%", desc: "Higher test coverage" },
    { brand: `${IMG}/customer/Trepp.svg`, href: `${SITE}/customers/trepp/`, stat: "2x", desc: "Increased productivity" },
  ],
  wide: {
    brand: `${IMG}/customer/Snap-One.svg`,
    brandAlt: "Snap One",
    brandClass: "brightness-0 invert",
    href: `${SITE}/customers/snapone/`,
    stat: "50%",
    desc: "Faster test execution time",
    action: "Read case study",
    image: `${IMG}/customer/customer-snapone.png`,
  },
};

/* ---------- hero: the kit's split hero ---------- */

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const CERTS = ["SOC 2", "CCPA", "GDPR", "CSA"];

function SplitHero() {
  return (
    <section className="tm-hero tm-hero--split">
      <div className="tm-frame tm-hero__inner">
        <div className="tm-hero__grid">
          <div>
            <h1 className="[text-wrap:balance]">KaneAI, end-to-end testing agent for web and mobile</h1>
            <p className="tm-hero__promise">
              Plan, author, and evolve end-to-end tests using KaneAI. Your testing co-pilot that thinks, adapts, and collaborates using natural language processing (NLP).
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
            <div className="mt-10 flex flex-wrap items-start gap-x-6 gap-y-6 border-t border-border pt-6">
              <div className="flex flex-col gap-2">
                <p className="mono text-b4 uppercase tracking-[0.14em] text-muted-foreground">Magic Quadrant™</p>
                <div className="flex h-14 flex-col justify-center">
                  <p className="text-[24px] font-medium leading-[32px] tracking-[-1px] text-foreground">Gartner®</p>
                  <p className="text-b2 font-medium text-foreground">A Leader in 2026</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-6">
                <p className="mono text-b4 uppercase tracking-[0.14em] text-muted-foreground">Globally secured</p>
                <div className="flex items-center gap-2 text-foreground">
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
            <img className="tm-scene" src={`${ATP}/scene-kane.jpg`} alt="" />
            {/* KaneAI's own product video: planning, authoring, executing, analysing */}
            <div className="tm-hero__screen !aspect-[1072/552]">
              <video autoPlay muted loop playsInline preload="auto" poster={`${ATP}/poster-kane.jpg`} aria-label="KaneAI product demo: plan, author, run and analyse an end-to-end test">
                <source src={`${ATP}/video-kane.mp4`} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ---------- the three product blocks: the home page's product rows ---------- */

const rows = [
  {
    label: "KaneAI co-pilot",
    icon: Bot,
    title: "Generate test scenarios from any requirement with KaneAI",
    body: "KaneAI enables teams to create, manage, and debug end-to-end automated tests using natural language with no code, just intent, while seamlessly fitting into existing workflows.",
    checks: [
      "Test scenario generation from text, JIRA tickets, documents, media files, and more",
      "Author test using natural language prompts",
      "Author across web and mobile",
      "Multi-language code export",
    ],
    view: (
      <Scene scene={`${ATP}/scene-author.jpg`} {...SHOT}>
        <CopilotScreen />
      </Scene>
    ),
  },
  {
    label: "Test authoring",
    icon: PenLine,
    title: "Generative AI agent to enhance test authoring",
    body: "Easily author tests through natural language processing (NLP) in all major frameworks and languages, with the flexibility to export code in your preferred language. Unlock seamless automation and boost efficiency without writing code.",
    checks: [],
    view: (
      <Scene scene={`${ATP}/scene-pw.jpg`} {...SHOT}>
        <AuthorScreen />
      </Scene>
    ),
  },
  {
    label: "Test case management",
    icon: FileStack,
    title: "Agentic test management built into KaneAI",
    body: "Keep manual and automated test cases side by side. Select any set of cases, and KaneAI drafts an automation plan for each one for you to review and run.",
    checks: ["Select many test cases and automate them in one go", "Every edit is versioned, so you can compare and roll back", "Failed runs open a bug with video and logs attached"],
    view: (
      <Scene scene={`${ATP}/scene-rep.jpg`} {...SHOT}>
        <CasesScreen />
      </Scene>
    ),
  },
];

function FeatureRows() {
  return (
    <Section>
      <div className="-mx-8">
        {rows.map((r, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={r.label}
              className={`grid grid-cols-[minmax(0,1fr)] gap-10 px-8 py-12 first:pt-0 last:pb-0 md:py-14 md:first:pt-0 md:last:pb-0 lg:gap-14 ${
                flip ? "lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]"
              }`}
            >
              <Reveal className={`flex flex-col justify-center ${flip ? "lg:order-2" : ""}`}>
                <h3 className="[text-wrap:balance]">{r.title}</h3>
                <p className="mt-4 max-w-[480px] text-b1 text-muted-foreground">{r.body}</p>
                {r.checks.length > 0 && (
                <ul className="mt-6 flex flex-col gap-3">
                  {r.checks.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-b2">
                      <Check size={16} strokeWidth={1.5} className="mt-1 flex-none" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
                )}
                <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8 self-start">
                  Start free testing
                  <ArrowChip />
                </a>
              </Reveal>
              <Reveal delay={0.08} className={flip ? "lg:order-1" : ""}>
                {r.view}
              </Reveal>
            </div>
          );
        })}
      </div>
    </Section>
  );
}


/* ---------- capabilities: the kit's tour, six tabs, as on the live page ---------- */

const TAB_BAR = "tm-tour__tabs [&>button]:!py-3 [&>button]:!text-b2 [&>button]:whitespace-nowrap";

const tabs = [
  { tab: "Sophisticated testing", body: "Express advanced conditions, branching logic, and validations in natural language, without complicated scripting.", scene: "cbt", screen: <ConditionScreen /> },
  { tab: "API testing", body: "Validate what users see and what your APIs return in the same automated test flow, all in natural language.", scene: "pipe", screen: <ApiScreen /> },
  { tab: "Jira integration", body: "Mention KaneAI in your Jira tickets to create and run automated tests, without leaving your existing workflow.", scene: "gov", screen: <JiraScreen /> },
  { tab: "Single click test execution", body: "Run or schedule your tests across multiple browsers and devices in parallel, powered by HyperExecute.", scene: "he", screen: <RunScreen /> },
  { tab: "Smart versioning", body: "Every change to a test is versioned. Compare versions and roll back to any earlier one without losing work.", scene: "vt", screen: <VersionScreen /> },
  { tab: "Auto healing", body: "When a locator breaks, KaneAI recovers during the run and suggests the fix for your review, so your team spends less time fixing tests and more time validating releases.", scene: "rdc", screen: <HealScreen /> },
];

function Capabilities() {
  return (
    <Section>
      <FoldHead lead="Experience the future of" title="test automation with KaneAI">
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Start free testing
          <ArrowChip />
        </a>
      </FoldHead>
      <div className="tm-reveal -mx-8" data-tm-step-root data-autoplay>
        <div className={`${TAB_BAR} lg:[grid-auto-columns:auto] lg:[&>button]:!px-3`} role="tablist">
          {tabs.map((t) => (
            <button key={t.tab} role="tab" data-step>
              {t.tab}
              <span className="tm-progress" aria-hidden="true" />
            </button>
          ))}
        </div>
        {tabs.map((t, i) => (
          <div key={t.tab} className="tm-tour__panel" role="tabpanel" data-step-panel={i} data-hide hidden={i > 0}>
            <div className="tm-tour__main">
              <div className="tm-tour__copy">
                <h3>{t.tab}</h3>
                <p>{t.body}</p>
              </div>
              <div className="tm-tour__media">
                <img className="tm-fit" src={`${ATP}/scene-${t.scene}.jpg`} alt="" decoding="async" />
                <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-10">
                  <div className="w-full border border-border bg-surface [box-shadow:var(--tm-shadow-floating-md)]">
                    <Fit {...WIDE}>{t.screen}</Fit>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- how it works: the kit's steps, the live KaneAI workflow ---------- */

const flow = [
  { title: "Plan and author", body: "Turn a ticket, a PRD or a prompt into test scenarios, then author the steps in plain English." },
  { title: "Run and heal", body: "Run on real browsers and devices with HyperExecute, while auto healing fixes broken locators." },
  { title: "Analyze and manage", body: "Trace every failure to its root cause and keep every test, run and version in one place." },
];

function Workflow() {
  return (
    <Section>
      <FoldHead
        lead="From scenario to root cause."
        title="KaneAI handles it all"
        body="KaneAI closes the whole testing loop: one agent from the first ticket to the last failed step."
      >
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Start free testing
          <ArrowChip />
        </a>
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <ol className="tm-grid tm-grid--3 tm-steps2">
          {flow.map((w, i) => (
            <li key={w.title} className="tm-cell tm-step">
              <span className="tm-step__n">{i + 1}</span>
              <h3 className="!mt-4 !text-[length:var(--tm-h5-size)] !leading-[var(--tm-h5-line)] !tracking-[var(--tm-h5-tracking)]">{w.title}</h3>
              <p className="!mt-1 !text-b2">{w.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ---------- FAQ: the KaneAI page's answers to an ad visitor's questions ---------- */

const faq = [
  {
    q: "What is KaneAI?",
    a: "KaneAI is a GenAI-native end-to-end testing agent from TestMu AI. Teams use it to create, run and maintain tests for their web and mobile apps in natural language instead of hand-coding them.",
  },
  {
    q: "How do I get started with KaneAI?",
    a: "Getting started takes only a few minutes. Sign in to your TestMu AI account, create your first KaneAI web or app test, and author steps in natural language. KaneAI converts them into executable test cases automatically.",
  },
  {
    q: "Is KaneAI fully autonomous?",
    a: "KaneAI plans, authors, runs and heals tests on its own, but you review and approve every test plan before it runs. You can pause a run, correct a step and hand control back to the agent. Your input always takes priority.",
  },
  {
    q: "Which frameworks can KaneAI export to?",
    a: "KaneAI exports generated tests to Selenium, Playwright and Appium in multiple languages, so your team keeps its existing code with no lock-in.",
  },
  {
    q: "Can I write my instructions in any language?",
    a: "Yes. If you write your instructions in Spanish, for example, KaneAI translates them to understand the context and then performs the actions.",
  },
  {
    q: "What plans are available?",
    a: "KaneAI is licensed per agent on credit plans. Starter is $17 per agent per month billed annually, Pro is $89 and Max is $179, each with more credits and authoring options. Enterprise pricing is custom.",
  },
];

/* ---------- reviews: the live page's three plus the ad pages' set, seven in all ---------- */

const reviews: Review[] = [
  {
    name: "James Davis",
    by: "CTO at Roster / Co-Founder",
    quote: "I evaluated a lot of AI automation testing tools earlier this year and ended up going with TestMu AI. We've been using them for a couple months and my QA team loves it. KaneAI is ahead of the competition. We highly recommend.",
    img: `${IMG}/james-davis.png`,
    url: "https://twitter.com/jamesdavis",
    on: "x",
  },
  {
    name: "Michelle Walstra",
    by: "@michellesjames",
    quote: "Within 5 minutes of using @testmuai, I can already tell this product is going to add immense value.",
    img: `${IMG}/michellesjames.png`,
    url: "https://twitter.com/michellesjames",
    on: "x",
  },
  {
    name: "Microsoft India and South Asia",
    by: "@MicrosoftIndia",
    quote: "See how TestMu AI is #Futureready to enable blazing-fast test orchestration seamlessly integrated with organizations' existing CI/CD platforms, using #Microsoft Azure.",
    img: `${IMG}/MicrosoftIndia-tweet-review.png`,
    url: "https://twitter.com/MicrosoftIndia",
    on: "x",
  },
  {
    name: "Stephan Smuts",
    by: "@spsmuts",
    quote: "Anyone who needs to test their code on different platforms try TestMu AI. Great service from this company.",
    img: `${IMG}/spsmuts-tweet-review.png`,
    url: "https://twitter.com/spsmuts",
    on: "x",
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
];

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
        <Workflow />
        <FeatureRows />
        <Capabilities />
        <Stories
          content={stories}
          head={{
            lead: "Success stories of",
            title: "TestMu AI",
            body: "See how engineering teams across industries test smarter, ship faster, and release with confidence on TestMu AI.",
            cta: { label: "Read all customer stories", href: `${SITE}/customers/` },
          }}
        />
        <GartnerCta cta={{ label: "Start free testing", href: START }} />
        <Reviews
          reviews={{
            lead: "What our customers are",
            title: "saying about KaneAI",
            items: reviews,
          }}
        />
        <Faq items={faq} title="KaneAI FAQs: what you need to know" />
        <Enterprise
          title="Let KaneAI test your next release"
          body="Describe what to test in plain English, and KaneAI plans, writes and runs it on real browsers and devices. Ready for enterprise with SSO, RBAC, audit logs and SLA-backed support."
          primary="Book a Demo"
          primaryOpen="tm-demo"
          secondary="Try KaneAI"
          secondaryHref={TRY_KANE}
        />
        <Footer slim />
      </main>
      <DemoPopup />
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
