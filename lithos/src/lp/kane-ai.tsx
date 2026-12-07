import { StrictMode, useEffect, useRef, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Bot, Check, FileStack, GitBranch, ListTree, MousePointerClick, PenLine, Ticket, Webhook, Wrench } from "lucide-react";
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
import { AuthoringScreen, ROW, Scene } from "../pieces/Screens";
import { GartnerCta, Reviews, type Review } from "../alternatives/AlternativePage";

/* Ad page: testmuai.com/lp/kane-ai, in the home page's style, built for
   paid traffic like /lp/automation-testing. The ad's own words, in
   sentence case and without "!", product first and proof after:

   slim ad bar, split hero (claim, sign-up, Gartner and security badges;
   KaneAI's product video on its painted scene), logo wall, the three
   product blocks (co-pilot, test authoring, test case management, with
   the live page's checks and pictures), the six capabilities (feature
   pointers, 3 x 2), customer stories, the Gartner banner, reviews, the
   live "Built for enterprise" block as the closing call, slim footer.

   The live page loads five of the six capability texts by script, so
   only "Sophisticated testing" keeps its live words; the other five are
   short lines written from the live page's own feature names. */

const START = "https://accounts.testmuai.com/register";
const TRY_KANE = "https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/agent";
const DEMO = "https://www.testmuai.com/demo/";
const IMG = "https://assets.testmuai.com/resources/images";
const ATP = "/kit/atp";
const OWN = "/lp/kane-ai";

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
            <h1 className="[text-wrap:balance]">KaneAI, the world’s first agentic testing co-pilot</h1>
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

/* a product picture on its painted scene, the same frame as the drawn screens */
const RowShot = ({ scene, children }: { scene: string; children: ReactNode }) => (
  <div className="relative grid h-[380px] place-items-center overflow-hidden border border-border bg-[var(--tm-bg-fill)] px-6 md:h-[540px] md:px-12">
    <img src={`${ATP}/scene-${scene}.jpg`} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    <div className="relative w-full overflow-hidden border border-border bg-surface [box-shadow:var(--tm-shadow-floating-md)]">{children}</div>
  </div>
);

const rows = [
  {
    label: "KaneAI co-pilot",
    icon: Bot,
    title: "KaneAI co-pilot, your AI testing companion",
    body: "KaneAI enables teams to create, manage, and debug end-to-end automated tests using natural language with no code, just intent, while seamlessly fitting into existing workflows.",
    checks: [
      "Test scenario generation from text, JIRA tickets, documents, media files, and more",
      "Author test using natural language prompts",
      "Author across web and mobile",
      "Multi-language code export",
    ],
    view: (
      <RowShot scene="author">
        <img src={`${OWN}/test-authoring-agent.png`} alt="KaneAI asks what your objective is today, with a box for a feature description, Jira links or files" loading="lazy" className="block w-full" />
      </RowShot>
    ),
  },
  {
    label: "Test authoring",
    icon: PenLine,
    title: "Generative AI agent to enhance test authoring",
    body: "Easily author tests through natural language processing (NLP) in all major frameworks and languages, with the flexibility to export code in your preferred language. Unlock seamless automation and boost efficiency without writing code.",
    checks: [],
    view: (
      <Scene scene={`${ATP}/scene-pw.jpg`} {...ROW}>
        <AuthoringScreen />
      </Scene>
    ),
  },
  {
    label: "Test case management",
    icon: FileStack,
    title: "Unified test case management",
    body: "Oversee automated and manual testing with an AI-native test case manager that streamlines workflows, reduces errors, centralizes execution, and simplifies test plan creation.",
    checks: ["Smart version control for every change", "Automated bug discovery during execution", "Milestone-driven tracking for releases"],
    view: (
      <RowShot scene="rep">
        <img src={`${OWN}/unified-test-case-management.png`} alt="KaneAI test cases generated from a prompt, with their steps and a create and automate button" loading="lazy" className="block w-full" />
      </RowShot>
    ),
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
                  Claim free trial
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


/* ---------- capabilities: the kit's feature pointers, 3 x 2 ---------- */

const features = [
  { icon: ListTree, name: "Sophisticated testing", body: "Express complex conditions and assertions in natural language." },
  { icon: Webhook, name: "API testing", body: "Add API calls and their checks to the same test as your UI steps, in plain words." },
  { icon: Ticket, name: "Jira integration", body: "Tag KaneAI in a Jira ticket to plan, build and run tests straight from it." },
  { icon: MousePointerClick, name: "Single click test execution", body: "Schedule and run your tests across browsers and devices with one click." },
  { icon: GitBranch, name: "Smart versioning", body: "Keep every change to a test and go back to any earlier version." },
  { icon: Wrench, name: "Auto healing", body: "Fix broken locators at runtime, so tests keep passing when the UI changes." },
];

function Capabilities() {
  return (
    <Section>
      <FoldHead lead="Experience the future of" title="test automation with KaneAI">
        <a href={DEMO} className="btn btn-lg btn-primary btn-arrow btn-arrow-plain mt-8">
          Book a Demo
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
    name: "Stephan Smuts",
    by: "@spsmuts",
    quote: "Anyone who needs to test their code on different platforms try TestMu AI. Great service from this company.",
    img: `${IMG}/spsmuts-tweet-review.png`,
    url: "https://twitter.com/spsmuts",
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
        <FeatureRows />
        <Capabilities />
        <Stories
          head={{
            lead: "Teams that switched to",
            title: "TestMu AI never looked back",
            body: "Dashlane cut test execution time in half, Boomi tripled its test coverage, and Best Egg runs tests 4X faster. Your team can start free today.",
            cta: { label: "Start free testing", href: START },
          }}
        />
        <GartnerCta cta={{ label: "Start free testing", href: START }} />
        <Reviews
          reviews={{
            lead: "Some love from",
            title: "our customers",
            items: reviews,
          }}
        />
        <Enterprise
          title="Built for enterprise"
          body="KaneAI is enterprise-ready from day one. With SSO, RBAC, audit logs, and compliance controls, it meets the toughest organizational standards. Manage teams with confidence, integrate with the tools you already use, and rely on SLA-backed performance and enterprise-grade security."
          primary="Book a Demo"
          primaryHref={DEMO}
          secondary="Try KaneAI"
          secondaryHref={TRY_KANE}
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
