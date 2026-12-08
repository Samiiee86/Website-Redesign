import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import {
  Accessibility, Activity, Blocks, Bot, Brain, Bug, Camera, Check, ChartBar, CircleCheck, Clock, Cloud, Code,
  Cpu, Database, Eye, FileText, Gauge, GitBranch, Globe, Headset, Image, KeyRound, Languages, Layers, LayoutGrid,
  ListChecks, Lock, MapPin, MessageSquare, Mic, Monitor, MonitorOff, MousePointerClick, Network, Phone, Plug,
  RefreshCw, Rocket, ScanEye, Search, Server, Settings, Shield, ShieldCheck, Signal, Smartphone, Sparkles,
  SquareTerminal, Tablet, Timer, Users, Video, Wand, Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import "../index.css";
import { ArrowChip, Reveal, Section } from "../lib/ui";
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
import { LazyVideo } from "../pieces/Retro";
import { GartnerCta, Reviews, Switch } from "../alternatives/AlternativePage";
import { pickReviews } from "./reviews";

/* One template for every /lp/ ad page, in the style approved on
   browserstack-alternative, automation-testing and kane-ai.

   Each page is data only (src/lp/data/<slug>.json): the ad's own words,
   in sentence case and without "!", laid out in the same order:

   slim ad bar, split hero (claim, sign-up, note, Gartner and security
   badges, the product's own video on its painted scene), logo wall,
   head to head (alternatives only), three steps to start, logos
   (frameworks, integrations), product rows with checks and the
   product video, key features (feature pointers), customer stories,
   Gartner, reviews, FAQ, closing call, slim footer.

   Product pictures are the real product videos (Retro Glitch), never
   drawn TestMu-styled mocks. */

export const START = "https://accounts.testmuai.com/register";
export const DEMO = "https://www.testmuai.com/demo/";
const SALES = "https://www.testmuai.com/contact-us/";
const ATP = "/kit/atp";

/* the product videos we have, each on its painted scene:
   at agent testing, kane KaneAI, cbt cross browser, rdc real devices,
   mat app automation, he HyperExecute, vt visual testing (SmartUI),
   ac automation cloud (the automation platform hero demo) */
export type Media = "at" | "kane" | "cbt" | "rdc" | "mat" | "he" | "vt" | "ac";

const LABEL: Record<Media, string> = {
  at: "Agent testing product demo",
  kane: "KaneAI product demo",
  cbt: "Cross browser testing product demo",
  rdc: "Real device cloud product demo",
  mat: "App automation product demo",
  he: "HyperExecute product demo",
  vt: "Visual testing product demo",
  ac: "Automation cloud product demo: run a suite, then review the run in the dashboard",
};

const AC = "/kit/hero/automation-testing-platform";
const src = (m: Media) =>
  m === "ac"
    ? { scene: `${AC}/hero-bg.jpg`, poster: `${AC}/ac-demo-poster.jpg`, video: `${AC}/ac-demo.mp4` }
    : { scene: `${ATP}/scene-${m}.jpg`, poster: `${ATP}/poster-${m}.jpg`, video: `${ATP}/video-${m}.mp4` };

const ICONS: Record<string, LucideIcon> = {
  Accessibility, Activity, Blocks, Bot, Brain, Bug, Camera, ChartBar, CircleCheck, Clock, Cloud, Code, Cpu, Database,
  Eye, FileText, Gauge, GitBranch, Globe, Headset, Image, KeyRound, Languages, Layers, LayoutGrid, ListChecks, Lock,
  MapPin, MessageSquare, Mic, Monitor, MonitorOff, MousePointerClick, Network, Phone, Plug, RefreshCw, Rocket,
  ScanEye, Search, Server, Settings, Shield, ShieldCheck, Signal, Smartphone, Sparkles, SquareTerminal, Tablet,
  Timer, Users, Video, Wand, Workflow, Wrench, Zap,
};

type Head = { lead: string; title: string; body?: string };

export type AdData = {
  /* the browser tab title and search description */
  meta?: { title: string; description: string };
  /* the hero stays on a black ground (HyperExecute, Kane CLI) */
  dark?: boolean;
  /* the one sign-up label used by every block, "Start free testing" by default */
  cta?: string;
  hero: {
    title: string;
    body: string;
    primary?: string;
    secondary?: string;
    note?: string;
    media: Media;
    /* a check list under the text (demo, contact) */
    checks?: string[];
    /* a sign-up form takes the video's place (demo, contact) */
    form?: { title: string; fields: string[]; button: string };
    /* hide the two start buttons (form pages) */
    noButtons?: boolean;
  };
  compare?: Head & { rival: string; groups: MatrixGroup[] };
  steps?: Head;
  logos?: Head & { items: { name: string; logo: string; body: string }[] };
  rows?: { title: string; body: string; checks?: string[]; media: Media }[];
  features?: Head & { items: { icon: string; name: string; body: string }[] };
  stories?: Head;
  reviews?: Head & { keys?: string[] };
  faq?: { q: string; a: string }[];
  /* the kit's pricing fold, one tab per product */
  plans?: Head & {
    groups: {
      name: string;
      plans: { name: string; price: string; per?: string; body?: string; cta: string; popular?: boolean; label?: string; items: string[] }[];
    }[];
  };
  close: { title: string; body: string; primary?: string; secondary?: string };
};

/* ---------- hero: the kit's split hero ---------- */

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const CERTS = ["SOC 2", "CCPA", "GDPR", "CSA"];

/* the dark hero swaps the kit's ground, ink, muted and line colours for
   their inverse tokens */
const DARK =
  "bg-[var(--tm-bg-inverse)] text-[var(--tm-fg-inverse)] [--tm-bg:var(--tm-bg-inverse)] [--tm-muted:var(--tm-fg-inverse-muted)] [--tm-border:var(--tm-bg-inverse-muted)]";

function SplitHero({ hero, dark }: { hero: AdData["hero"]; dark?: boolean }) {
  const m = src(hero.media);
  const muted = dark ? "text-[var(--tm-fg-inverse-muted)]" : "text-muted-foreground";
  const ink = dark ? "text-[var(--tm-fg-inverse)]" : "text-foreground";
  const line = dark ? "border-[var(--tm-bg-inverse-muted)]" : "border-border";
  return (
    <section className={`tm-hero tm-hero--split ${dark ? DARK : ""}`}>
      <div className="tm-frame tm-hero__inner">
        <div className="tm-hero__grid">
          <div>
            <h1 className={`[text-wrap:balance] ${ink}`}>{hero.title}</h1>
            <p className="tm-hero__promise">{hero.body}</p>
            {hero.checks && (
              <ul className="mt-6 flex flex-col gap-3">
                {hero.checks.map((c) => (
                  <li key={c} className={`flex items-start gap-2 text-b2 ${ink}`}>
                    <Check size={16} strokeWidth={1.5} className="mt-1 flex-none" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            )}
            {!hero.noButtons && (
            <div className="tm-actions tm-hero__actions">
              <a className={`tm-btn tm-btn--arrow ${dark ? "tm-btn--secondary" : "tm-btn--primary"}`} href={START}>
                {hero.primary ?? "Start free with Google"}
                <span className="tm-chip" aria-hidden="true">
                  <span>
                    <Arrow />
                    <Arrow />
                  </span>
                </span>
              </a>
              <a
                className={`tm-btn ${dark ? "border border-[var(--tm-fg-inverse)] text-[var(--tm-fg-inverse)]" : "tm-btn--secondary"}`}
                href={hero.secondary === "Book a Demo" ? DEMO : START}
              >
                {hero.secondary ?? "Start free with Email"}
              </a>
            </div>
            )}
            {hero.note && <p className={`mt-4 text-b3 ${muted}`}>{hero.note}</p>}

            <div className={`mt-10 flex flex-wrap items-start gap-x-6 gap-y-6 border-t pt-6 ${line}`}>
              <div className="flex flex-col gap-2">
                <p className={`mono text-b4 uppercase tracking-[0.14em] ${muted}`}>Magic Quadrant™</p>
                <div className="flex h-14 flex-col justify-center">
                  <p className={`text-[24px] font-medium leading-[32px] tracking-[-1px] ${ink}`}>Gartner®</p>
                  <p className={`text-b2 font-medium ${ink}`}>A Leader in 2026</p>
                </div>
              </div>
              <div className={`flex flex-col gap-2 sm:border-l sm:pl-6 ${line}`}>
                <p className={`mono text-b4 uppercase tracking-[0.14em] ${muted}`}>Globally secured</p>
                <div className={`flex items-center gap-2 ${ink}`}>
                  {CERTS.map((name) => (
                    <div key={name} className="h-14 w-14">
                      <CertMark name={name} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`tm-hero__stage ${hero.form ? "!aspect-auto" : ""}`}>
            <img className="tm-scene" src={m.scene} alt="" />
            {hero.form ? (
              <HeroForm form={hero.form} />
            ) : (
              <div className="tm-hero__screen !aspect-[1072/552]">
                <video autoPlay muted loop playsInline preload="auto" poster={m.poster} aria-label={LABEL[hero.media]}>
                  <source src={m.video} type="video/mp4" />
                </video>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* the form panel: the kit's fields on a white surface over the scene.
   Sending opens the live booking page, where the real form lives. */
function HeroForm({ form }: { form: NonNullable<AdData["hero"]["form"]> }) {
  return (
    <form
      className="relative z-[1] flex w-full max-w-[440px] flex-col gap-4 border border-border bg-surface p-8 [box-shadow:var(--tm-shadow-floating-md)]"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = DEMO;
      }}
    >
      <p className="text-h5 font-medium text-foreground">{form.title}</p>
      {form.fields.map((f) => (
        <label key={f} className="tm-field !max-w-none">
          <span className="tm-field__label">{f}</span>
          <span className="tm-field__box">
            <input
              name={f}
              type={/email/i.test(f) ? "email" : /phone/i.test(f) ? "tel" : "text"}
              placeholder={f}
              autoComplete={/email/i.test(f) ? "email" : /phone/i.test(f) ? "tel" : /name/i.test(f) ? "name" : "off"}
            />
          </span>
        </label>
      ))}
      <button type="submit" className="tm-btn tm-btn--primary mt-2 w-full">
        {form.button}
      </button>
    </form>
  );
}

/* ---------- plans: the kit's pricing fold, one tab per product ---------- */

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function Plans({ plans }: { plans: NonNullable<AdData["plans"]> }) {
  const [at, setAt] = useState(0);
  const g = plans.groups[at];
  const cols = Math.min(4, Math.max(2, g.plans.length));
  return (
    <Section>
      <FoldHead lead={plans.lead} title={plans.title} body={plans.body} />
      {plans.groups.length > 1 && (
        <div className="tm-seg mt-8 flex-wrap" role="group" aria-label="Product">
          {plans.groups.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {x.name}
            </button>
          ))}
        </div>
      )}
      <div className="-mx-8">
        <div className={`tm-grid tm-grid--${cols} tm-pcs`}>
          {g.plans.map((p) => (
            <div key={p.name} className={`tm-cell tm-pc ${p.popular ? "tm-pc--popular" : ""}`}>
              {p.popular && <span className="tm-pc__flag">Most popular</span>}
              <div className="tm-pc__top">
                <h3>{p.name}</h3>
                <div className="tm-pc__price">
                  <span className="tm-pixel">{p.price}</span>
                  {p.per && <small>{p.per}</small>}
                </div>
                {p.body && <p className="tm-pc__desc">{p.body}</p>}
                <div className="tm-pc__cta">
                  <a className={`tm-btn ${p.popular ? "tm-btn--primary" : "tm-btn--secondary"}`} href={/sales/i.test(p.cta) ? SALES : START}>
                    {p.cta}
                  </a>
                </div>
              </div>
              <ul className="tm-pc__list">
                {p.label && <li className="tm-label">{p.label}</li>}
                {p.items.map((it) => (
                  <li key={it}>
                    <Tick />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- a start button, the same in every block ---------- */

const Start = ({ label, className = "mt-8" }: { label: string; className?: string }) => (
  <a href={START} className={`btn btn-lg btn-primary btn-arrow btn-arrow-plain ${className}`}>
    {label}
    <ArrowChip />
  </a>
);

/* ---------- logos: frameworks or integrations, the kit's feature pointers ---------- */

function Logos({ logos, cta }: { logos: NonNullable<AdData["logos"]>; cta: string }) {
  const n = logos.items.length;
  const cols = n % 4 === 0 ? 4 : 3;
  return (
    <Section>
      <FoldHead lead={logos.lead} title={logos.title} body={logos.body}>
        <Start label={cta} />
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className={`tm-grid tm-grid--${cols}`}>
          {logos.items.map((f) => (
            <div key={f.name} className="tm-cell tm-pt">
              <img src={f.logo} alt="" loading="lazy" className="h-10 w-10 object-contain" />
              <h3>{f.name}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- product rows: the home page's rows with the product video ---------- */

const RowVideo = ({ media }: { media: Media }) => {
  const m = src(media);
  return (
    <div className="relative grid h-[380px] place-items-center overflow-hidden border border-border bg-[var(--tm-bg-fill)] px-6 md:h-[540px] md:px-12">
      <img src={m.scene} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative w-full border border-border bg-surface [box-shadow:var(--tm-shadow-floating-md)]">
        <LazyVideo className="block aspect-[1072/552] w-full" src={m.video} poster={m.poster} label={LABEL[media]} />
      </div>
    </div>
  );
};

function Rows({ rows, cta }: { rows: NonNullable<AdData["rows"]>; cta: string }) {
  return (
    <Section>
      <div className="-mx-8">
        {rows.map((r, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={r.title}
              className={`grid grid-cols-[minmax(0,1fr)] gap-10 px-8 py-12 first:pt-0 last:pb-0 md:py-14 md:first:pt-0 md:last:pb-0 lg:gap-14 ${
                flip ? "lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]"
              }`}
            >
              <Reveal className={`flex flex-col justify-center ${flip ? "lg:order-2" : ""}`}>
                <h3 className="[text-wrap:balance]">{r.title}</h3>
                <p className="mt-4 max-w-[480px] text-b1 text-muted-foreground">{r.body}</p>
                {r.checks && r.checks.length > 0 && (
                  <ul className="mt-6 flex flex-col gap-3">
                    {r.checks.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-b2">
                        <Check size={16} strokeWidth={1.5} className="mt-1 flex-none" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                <Start label={cta} className="mt-8 self-start" />
              </Reveal>
              <Reveal delay={0.08} className={flip ? "lg:order-1" : ""}>
                <RowVideo media={r.media} />
              </Reveal>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- key features: the kit's feature pointers ---------- */

function Features({ features, cta }: { features: NonNullable<AdData["features"]>; cta: string }) {
  const n = features.items.length;
  const cols = n === 4 || n === 8 ? 4 : n === 2 ? 2 : 3;
  return (
    <Section>
      <FoldHead lead={features.lead} title={features.title} body={features.body}>
        <Start label={cta} />
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className={`tm-grid tm-grid--${cols}`}>
          {features.items.map(({ icon, name, body }) => {
            const Icon = ICONS[icon] ?? Sparkles;
            return (
              <div key={name} className="tm-cell tm-pt">
                <span className="tm-pt__ico">
                  <Icon aria-hidden />
                </span>
                <h3>{name}</h3>
                <p>{body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ---------- the page ---------- */

function Page({ d }: { d: AdData }) {
  const kit = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = kit.current;
    if (!el || el.dataset.tmReady) return;
    el.dataset.tmReady = "1";
    window.TestMu?.init(el);
  }, []);

  const cta = d.cta ?? "Start free testing";

  return (
    <div ref={kit} className="relative min-h-screen bg-background font-body">
      <Header slim />
      <SplitHero hero={d.hero} dark={d.dark} />
      <main className="relative [&_.sticky]:!top-16">
        <GuideLines />
        <TrustedBy />
        {d.plans && <Plans plans={d.plans} />}
        {d.compare && (
          <CompareDuel
            lead={d.compare.lead}
            title={d.compare.title}
            body={d.compare.body ?? ""}
            cta={cta}
            rival={{ name: d.compare.rival }}
            groups={d.compare.groups}
          />
        )}
        {d.steps && <Switch lead={d.steps.lead} title={d.steps.title} body={d.steps.body ?? ""} cta={cta} />}
        {d.logos && <Logos logos={d.logos} cta={cta} />}
        {d.rows && d.rows.length > 0 && <Rows rows={d.rows} cta={cta} />}
        {d.features && <Features features={d.features} cta={cta} />}
        <Stories
          head={{
            lead: d.stories?.lead ?? "Teams that switched to",
            title: d.stories?.title ?? "TestMu AI never looked back",
            body:
              d.stories?.body ??
              "Dashlane cut test execution time in half, Boomi tripled its test coverage, and Best Egg runs tests 4X faster. Your team can start free today.",
            cta: { label: cta, href: START },
          }}
        />
        <GartnerCta cta={{ label: cta, href: START }} />
        <Reviews
          reviews={{
            lead: d.reviews?.lead ?? "Some love from",
            title: d.reviews?.title ?? "our customers",
            body: d.reviews?.body,
            items: pickReviews(d.reviews?.keys),
          }}
        />
        {d.faq && d.faq.length > 0 && <Faq items={d.faq} />}
        <Enterprise
          title={d.close.title}
          body={d.close.body}
          primary={d.close.primary ?? "Book a Demo"}
          primaryHref={d.close.primary === "Contact Sales" ? SALES : DEMO}
          secondary={d.close.secondary ?? cta}
          secondaryHref={d.close.secondary === "Book a Demo" ? DEMO : START}
        />
        <Footer slim />
      </main>
    </div>
  );
}

export function mountAdPage(d: AdData) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <Page d={d} />
      </MotionConfig>
    </StrictMode>,
  );
}
