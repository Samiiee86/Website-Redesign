import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Blocks, Check, Headset, KeyRound, Layers, MapPin, MonitorOff, Signal, Sparkles } from "lucide-react";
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
import { LazyVideo } from "../pieces/Retro";
import { GartnerCta, Reviews, Switch, type Review } from "../alternatives/AlternativePage";

/* Ad page: testmuai.com/lp/automation-testing, in the home page's style,
   built for paid traffic, the same way as /lp/browserstack-alternative.
   The ad's own words, in sentence case and without "!", in the live
   page's order:

   told as an ad visitor reads it (understand the product first, then the
   proof): slim ad bar, split hero (claim, sign-up, the free plan, Gartner
   and security badges; the product demo on its painted scene), logo wall,
   three steps to start, frameworks (feature pointers, 4 x 2), the two
   feature blocks (the home page's product rows, with the live page's
   checks), customer stories in the middle, key features (feature
   pointers, 3 x 2), the Gartner banner, reviews, closing call, slim
   footer.

   Two live key-feature texts described other features (geolocation
   described bug logging, 24x7 support described reports); they are
   rewritten to match their titles.

   The live page has no FAQ, so there is none here. */

const START = "https://accounts.testmuai.com/register";
const DEMO = "https://www.testmuai.com/demo/";
const IMG = "https://assets.testmuai.com/resources/images";

/* ---------- hero: the kit's split hero ---------- */

const HERO = "/kit/hero/automation-testing-platform";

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
            <h1 className="[text-wrap:balance]">AI-native automation testing, 70% faster</h1>
            <p className="tm-hero__promise">
              The fastest, most reliable cloud for automated testing across every browser, device, and OS. No infrastructure to build. No grid to maintain.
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
            <p className="mt-4 text-b3 text-muted-foreground">Free plan with 100 automation minutes. No credit card needed.</p>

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
            <img className="tm-scene" src={`${HERO}/hero-bg.jpg`} alt="" />
            {/* the hero fold's own demo, at its 1072 x 552 frame */}
            <div className="tm-hero__screen !aspect-[1072/552]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={`${HERO}/ac-demo-poster.jpg`}
                aria-label="Product demo: run a Selenium suite from the terminal, then review the test run, commands and video in the dashboard"
              >
                <source src={`${HERO}/ac-demo.webm`} type="video/webm" />
                <source src={`${HERO}/ac-demo.mp4`} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- frameworks: the kit's feature pointers, with the live logos ---------- */

const frameworks = [
  { name: "Selenium", logo: "selenium", body: "Run tests across browsers in Java, Python, JS, and more." },
  { name: "Playwright", logo: "playwright", body: "Cross-browser automation across Chromium, Firefox, and WebKit." },
  { name: "Puppeteer", logo: "puppeteer", body: "Headless Chrome and Chromium automation via Node.js." },
  { name: "Cypress", logo: "cypress", body: "End-to-end web app testing with real browser access." },
  { name: "Appium", logo: "appium", body: "Automate native and hybrid apps on iOS and Android." },
  { name: "Espresso", logo: "espresso", body: "Native Android UI tests with built-in synchronization." },
  { name: "XCUITest", logo: "xcuitest", body: "Native UI test automation for iOS and macOS apps." },
  { name: "Jest", logo: "jest", body: "Write and run JavaScript tests with built-in mocking and coverage." },
];

function Frameworks() {
  return (
    <Section>
      <FoldHead
        lead="Works with every"
        title="test automation framework"
        body="Bring the framework and language your team already uses, for web and mobile apps."
      >
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Start free testing
          <ArrowChip />
        </a>
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className="tm-grid tm-grid--4">
          {frameworks.map((f) => (
            <div key={f.name} className="tm-cell tm-pt">
              {/* brand logos keep their own colours (the kit's icon slot paints icons black) */}
              <img src={`${IMG}/${f.logo}-automation-cloud.svg`} alt="" loading="lazy" className="h-10 w-10 object-contain" />
              <h3>{f.name}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- the two feature blocks: the home page's product rows ---------- */

const ATP = "/kit/atp";

/* the product's own demo video on its painted scene, as on the automation platform page */
const RowVideo = ({ id, label }: { id: string; label: string }) => (
  <div className="relative grid h-[380px] place-items-center overflow-hidden border border-border bg-[var(--tm-bg-fill)] px-6 md:h-[540px] md:px-12">
    <img src={`${ATP}/scene-${id}.jpg`} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    <div className="relative w-full border border-border bg-surface [box-shadow:var(--tm-shadow-floating-md)]">
      <LazyVideo className="block aspect-[1072/552] w-full" src={`${ATP}/video-${id}.mp4`} poster={`${ATP}/poster-${id}.jpg`} label={label} />
    </div>
  </div>
);

const rows = [
  {
    label: "Browser, mobile and API",
    icon: Layers,
    title: "The complete automation testing tool for browser, mobile & API",
    body: "Scale your automation testing across every browser, device, and platform on a cloud built for speed, coverage, and zero maintenance.",
    checks: [
      "Parallel testing across 3,000+ browser-OS combinations, zero queuing",
      "Test across 50,000+ real Android & iOS devices across 170+ countries",
      "Integrated easily with native CI/CD pipeline",
      "Automated visual UI testing cloud",
    ],
    view: <RowVideo id="cbt" label="Browser testing product demo" />,
  },
  {
    label: "AI-native testing agent",
    icon: Sparkles,
    title: "AI-native automated testing that creates, heals & debugs itself",
    body: "Ship faster with an AI-native automation testing agent that owns the full testing lifecycle, from test creation to failure resolution, fully autonomous.",
    checks: [
      "Test authoring: describe tests in plain English, export to Playwright, Selenium, Cypress or Appium",
      "Auto healing: fixes broken locators at runtime, zero manual maintenance",
      "AI root cause analysis: instant failure diagnosis with video, logs and screenshots",
      "SmartWait: prevents timeout errors before they happen in dynamic workflows",
    ],
    view: <RowVideo id="kane" label="KaneAI product demo" />,
  },
];

function FeatureRows() {
  return (
    <Section>
      <div className="-mx-8">
        {rows.map((r, i) => {
          const Icon = r.icon;
          const flip = i % 2 === 1;
          return (
            <div
              key={r.label}
              className={`grid grid-cols-[minmax(0,1fr)] gap-10 px-8 py-12 first:pt-0 last:pb-0 md:py-14 md:first:pt-0 md:last:pb-0 lg:gap-14 ${
                flip ? "lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]"
              }`}
            >
              <Reveal className={`flex flex-col justify-center ${flip ? "lg:order-2" : ""}`}>
                <p className="mono flex items-center gap-2.5 text-b4 uppercase tracking-[0.18em] text-muted-foreground">
                  <Icon size={16} strokeWidth={1.5} className="text-foreground" aria-hidden />
                  {r.label}
                </p>
                <h3 className="mt-5 [text-wrap:balance]">{r.title}</h3>
                <p className="mt-4 max-w-[480px] text-b1 text-muted-foreground">{r.body}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {r.checks.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-b2">
                      <Check size={16} strokeWidth={1.5} className="mt-1 flex-none" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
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

/* ---------- key features: the kit's feature pointers, 3 x 2 ---------- */

const features = [
  { icon: MonitorOff, name: "Headless browser testing", body: "Execute Selenium and Playwright scripts in high-performance headless mode to maximize CI/CD speed on a scalable AI-native cloud grid." },
  { icon: Signal, name: "Network throttling", body: "Validate application responsiveness by simulating 3G, 4G, and 5G network profiles to ensure global performance under varying bandwidth constraints." },
  { icon: Blocks, name: "120+ integrations", body: "Connect your entire DevOps stack seamlessly with native support for project management tools, codeless automation, and CI/CD plugins." },
  { icon: KeyRound, name: "Tunnel for local testing", body: "Securely test locally or privately hosted web apps and pages using an enterprise-ready encrypted tunnel across 3,000+ browser and OS combinations." },
  { icon: MapPin, name: "Geolocation testing", body: "Run sessions from 170+ countries and their time zones to check prices, content and flows the way local users see them." },
  { icon: Headset, name: "24x7 support", body: "Reach our support team any time, day or night, every day of the year, whenever a run needs help." },
];

function KeyFeatures() {
  return (
    <Section>
      <FoldHead lead="Key features of" title="TestMu AI automation cloud">
        <a href={START} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Start free testing
          <ArrowChip />
        </a>
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className="tm-grid tm-grid--3">
          {features.map(({ icon: Icon, name, body }) => (
            <div key={name} className="tm-cell tm-pt">
              <span className="tm-pt__ico">
                <Icon aria-hidden />
              </span>
              <h3>{name}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- reviews: the live page's three ---------- */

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
    name: "Yash Jain",
    by: "@jainysh",
    quote: "It's my first time testing a web app for cross-browser compatibility. Last week, it took a week to test on real devices. We started using @testmuai this week, and it took just 10 mins. Pretty cool stuff. The best part? I can connect my local server to the cloud via tunnel, on the go.",
    img: `${IMG}/yash-jain.png`,
    url: "https://twitter.com/jainysh",
    on: "x",
  },
  {
    name: "Ibrahim Tanyalcin",
    by: "@ibrhmTanyalcin",
    quote: "One of the hardest and most annoying stuff that gets me each time is flushing the cache on iOS, people, @testmuai has done a great job of integrating developer console on all iPhone models.",
    img: `${IMG}/Ibrahim.png`,
    url: "https://twitter.com/ibrhmTanyalcin",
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
        <Switch
          lead="Start automating"
          title="in three steps"
          cta="Start free testing"
          body="Point your Selenium, Playwright, Cypress, or Puppeteer suite at TestMu AI with one endpoint change. No rewrites, no migration."
        />
        <Frameworks />
        <FeatureRows />
        <Stories
          head={{
            lead: "Teams that switched to",
            title: "TestMu AI never looked back",
            body: "Dashlane cut test execution time in half, Boomi tripled its test coverage, and Best Egg runs tests 4X faster. Your team can start free today.",
            cta: { label: "Start free testing", href: START },
          }}
        />
        <KeyFeatures />
        <GartnerCta cta={{ label: "Start free testing", href: START }} />
        <Reviews
          reviews={{
            lead: "What engineering teams",
            title: "say about TestMu AI",
            items: reviews,
          }}
        />
        <Enterprise
          title="The testing platform 2M+ developers chose"
          body="Engineering teams at Microsoft, NVIDIA, Dashlane & 15,000+ more enterprises rely on TestMu AI for their automation testing. See why."
          primary="Contact Sales"
          primaryHref="https://www.testmuai.com/contact-us/"
          secondary="Book a Demo"
          secondaryHref={DEMO}
        />
        <Footer slim />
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
