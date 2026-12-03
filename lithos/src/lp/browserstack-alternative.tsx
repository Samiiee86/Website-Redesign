import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Check, FolderArchive, ShieldCheck, Timer, TriangleAlert, VolumeX, Zap } from "lucide-react";
import "../index.css";
import { ArrowChip, Section } from "../lib/ui";
import GuideLines from "../components/GuideLines";
import Header from "../components/Header";
import TrustedBy from "../sections/TrustedBy";
import Stories from "../sections/Stories";
import Faq from "../sections/Faq";
import Enterprise from "../sections/Enterprise";
import Footer from "../sections/Footer";
import CompareDuel from "../pieces/CompareDuel";
import { FoldHead } from "../pieces/compare/parts";
import type { MatrixGroup } from "../pieces/compare/MatrixTable";
import { Hero, Reviews, Switch, gartnerFaq, type Review } from "../alternatives/AlternativePage";

/* Ad page: testmuai.com/lp/browserstack-alternative, in the home page's
   style. The ad's own words, in sentence case and without "!", laid out
   with the home page folds:

   slim ad bar, hero, logo wall, head to head, pricing (one tab per
   product), the three products, switch steps, customer stories,
   AI features, reviews, FAQ, closing call, footer.

   Left out from the live ad: the video block (it had no video, only a
   play icon on a picture) and the Gartner fine print (now in the
   Gartner FAQ answer). */

const START = "https://accounts.testmuai.com/register";
const DEMO = "https://www.testmuai.com/demo/";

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

/* ---------- pricing: the ad's four product tabs ---------- */

type Plan = {
  tab: string;
  per: string;
  rival: { plan: string; price: string };
  ours: { plan: string; price: string };
  saves: string;
};

const plans: Plan[] = [
  { tab: "Live", per: "1 user", rival: { plan: "Desktop and mobile", price: "$39" }, ours: { plan: "Desktop and mobile", price: "$15" }, saves: "$288" },
  { tab: "Automate", per: "1 parallel test", rival: { plan: "Desktop and mobile", price: "$199" }, ours: { plan: "Desktop and mobile", price: "$128" }, saves: "$852" },
  { tab: "App Live", per: "1 user", rival: { plan: "Mobile only", price: "$39" }, ours: { plan: "Desktop and mobile", price: "$25" }, saves: "$168" },
  { tab: "App Automate", per: "1 parallel test", rival: { plan: "Mobile app testing", price: "$199" }, ours: { plan: "Web and mobile app testing", price: "$125" }, saves: "$888" },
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

function Pricing() {
  const [on, setOn] = useState(0);
  const p = plans[on];
  return (
    <Section>
      <FoldHead lead="TestMu AI vs BrowserStack," title="save up to 40%" body="Monthly prices, billed annually.">
        <div className="tm-seg mt-8" role="group" aria-label="Product">
          {plans.map((x, i) => (
            <button key={x.tab} aria-pressed={i === on} onClick={() => setOn(i)}>
              {x.tab}
            </button>
          ))}
        </div>
      </FoldHead>
      <div className="-mx-8">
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
            </div>
            <ul className="tm-pc__list">
              <li className="tm-label">{p.tab}</li>
              <li><Tick />{p.ours.plan}</li>
              <li><Tick />Your annual savings {p.saves}</li>
            </ul>
            <a className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-auto" href={START}>
              Start testing now
              <ArrowChip />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- the three products, as joined cells ---------- */

const products = [
  {
    name: "HyperExecute",
    title: "Blazing fast next gen testing cloud",
    body: "Experience lightning-fast test execution cloud of 3000+ browsers that is up to 70% faster than any traditional Selenium Grid cloud.",
    items: ["Intelligent test execution", "Dependency caching", "Test artifact management", "AI based CI features", "Customizable test environments", "Command line binary", "Automatic tunnel management", "Smart workflows"],
    primary: { label: "Try it now", href: START },
  },
  {
    name: "KaneAI",
    title: "Testing assistant, world's first end to end software testing agent",
    body: "Advanced AI native platform built on modern Large Language Models (LLMs). Unique approach to plan, author and evolve end to end tests using natural language.",
    items: ["Test generation and evolution", "Multi-language code export", "Intelligent test planner", "Smart versioning support", "Inline test failure triaging", "Smart show-me mode", "2-way test editing", "Single click test scheduling"],
    primary: { label: "Contact sales", href: DEMO },
  },
  {
    name: "On-premise",
    title: "On-premise Selenium Grid for enterprises",
    body: "Leverage the convenience of TestMu AI cloud infrastructure paired with security and performance behind your own firewall.",
    items: ["Concurrency control", "Custom reports", "Enterprise access control", "Enterprise proxy support", "Custom feature implementation", "No more scalability roadblocks", "Lightning-fast test execution", "Instant access to video logs"],
    primary: { label: "Contact sales", href: DEMO },
  },
];

function Products() {
  return (
    <Section>
      <FoldHead
        lead="Reimagined from"
        title="the ground up"
        body="At TestMu AI, we've reimagined test execution and orchestration from the ground up. Our platform offers flexible, scalable, and on-demand infrastructure, enabling teams to run tests anytime during the development cycle, efficiently, reliably, and affordably."
      />
      <div className="tm-reveal tm-join !-mx-8">
        {products.map((x) => (
          <div key={x.name} className="flex flex-col gap-2 !p-8">
            <span className="tag self-start rounded-sm bg-[var(--tm-bg-fill)] px-2 py-0.5 text-b4 font-medium">{x.name}</span>
            <h3 className="mt-2 !text-[length:var(--tm-h5-size)] !font-medium !leading-[var(--tm-h5-line)] !tracking-[var(--tm-h5-tracking)] [text-wrap:balance]">{x.title}</h3>
            <p className="text-b2 text-muted-foreground">{x.body}</p>
            <ul className="mb-8 mt-4 flex flex-col gap-2 border-t border-border pt-6">
              {x.items.map((it) => (
                <li key={it} className="flex items-center gap-2 text-b2">
                  <Check size={16} strokeWidth={1.5} aria-hidden />
                  {it}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3">
              <a className="btn btn-lg btn-primary" href={x.primary.href}>{x.primary.label}</a>
              <a className="btn btn-lg btn-secondary" href={DEMO}>Book a demo</a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- AI features: the ad's six, as joined cells ---------- */

const features = [
  { icon: ShieldCheck, title: "Auto healing", body: "Improve test suite reliability by handling unexpected situations and errors, reducing test flakiness." },
  { icon: VolumeX, title: "Auto muting", body: "Disable test cases temporarily to skip irrelevant or failing tests enhancing test run efficiency and focus on crucial results." },
  { icon: TriangleAlert, title: "Flaky test management", body: "Identifies and emphasizes the inconsistent or unreliable tests present within a particular build or test suite." },
  { icon: Zap, title: "Fail fast", body: "Lets you to optimize your testing regimen by automatically aborting jobs that surpass a specified number of consecutive failures." },
  { icon: FolderArchive, title: "Artifact management", body: "Gather Collect test artifacts like reports, videos, and logs from multiple environments into a single downloadable file accessible via the dashboard." },
  { icon: Timer, title: "Smart wait", body: "Perform actionability checks powered by the innovative SmartWait Algorithm, ensuring precise execution and minimizing false positives." },
];

function Features() {
  return (
    <Section>
      <FoldHead lead="Packed with" title="next-gen AI features">
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Start free testing
          <ArrowChip />
        </a>
      </FoldHead>
      <ul className="tm-reveal tm-join !-mx-8">
        {features.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-2 !p-8">
            <Icon size={40} strokeWidth={1.25} aria-hidden className="mb-4" />
            <h3 className="!text-[length:var(--tm-h5-size)] !font-medium !leading-[var(--tm-h5-line)] !tracking-[var(--tm-h5-tracking)]">{title}</h3>
            <p className="text-b1 text-muted-foreground">{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- reviews: the ad's four, word for word ---------- */

const IMG = "https://assets.testmuai.com/resources/images";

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
    on: { icon: `${IMG}/lambdaTestReview/Capterra.svg`, label: "Posted on Capterra" },
  },
];

/* ---------- FAQ: the ad's questions and answers ---------- */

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
    q: "How do I migrate from BrowserStack to TestMu AI?",
    a: "Keep your scripts; change how they connect. For Selenium, use your TestMu AI credentials and hub.lambdatest.com/wd/hub, and swap bstack:options for LT:Options. The hub.lambdatest.com and mobile-hub.lambdatest.com addresses are the live TestMu AI endpoints. Appium uses mobile-hub.lambdatest.com/wd/hub, Playwright the TestMu AI CDP endpoint, Cypress lambdatest-cypress-cli. The BrowserStack to TestMu AI migration guide covers Selenium 3 and Selenium 4 tests, and the Appium migration guide covers app tests.",
  },
  {
    q: "Can I run BrowserStack on-premise behind my firewall?",
    a: "BrowserStack's docs list no on-premise option for its browser and device testing clouds. Automate Self-Hosted runs a desktop browser grid in your own AWS, Azure or GCP account, the only cloud providers its install accepts, and Custom Device Lab reserves exclusive devices on BrowserStack's cloud. TestMu AI offers SaaS, private cloud and on-premise deployment, including a Private Real Device Cloud that hosts real devices in your own infrastructure, behind your firewall.",
  },
  gartnerFaq,
];

/* ---------- the page ---------- */

declare global {
  interface Window {
    TestMu?: { init: (root?: Element) => void };
  }
}

const HERO = "/kit/hero/browserstack-alternative";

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
      <Hero
        hero={{
          lines: ["The best alternative", "to BrowserStack"],
          promise: "Blazing-fast, scalable, and secure test orchestration and execution, built for reliability and priced right.",
          scene: `${HERO}/hero-bg.jpg`,
          screen: (
            <img
              src={`${HERO}/screen.webp`}
              width={2000}
              height={1104}
              fetchPriority="high"
              alt="Are you migrating from BrowserStack? The same Java test before and after, with four lines changed"
            />
          ),
        }}
      />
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
        <Products />
        <Switch
          lead="Make a seamless"
          title="transition"
          body="Switching from BrowserStack to TestMu AI is straightforward. Simply update the remote WebDriver URL, access key, and TestMu AI endpoint. Define your automation capabilities to run your existing test builds smoothly."
        />
        <Stories />
        <Features />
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
