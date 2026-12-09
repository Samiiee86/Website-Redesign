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
import { GartnerCta, PricingDuel, Reviews, Switch, type Pricing } from "../alternatives/AlternativePage";
import CompareMatrix from "../pieces/CompareMatrix";
import { ProductSection } from "../product/ProductPage";
import type { Sec } from "../product/types";
import Integrations from "../sections/Integrations";
import Unified from "../sections/Unified";
import Journey from "../sections/Journey";
import Flow from "../sections/Flow";
import Reasons from "../sections/Reasons";
import AsSeenOn from "../sections/AsSeenOn";
import * as HE from "../hyperexecute";
import * as CLI from "../kane-cli";
import * as ATPF from "../automation-testing-platform";
import { pickReviews } from "./reviews";
import Wall from "./Wall";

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

type Plan = { name: string; price: string; per?: string; body?: string; cta: string; popular?: boolean; label?: string; items: string[] };

/* every fold an ad page can use, in the page's own order. Each comes
   from the redesigned site: the ad folds, the alternative pages, the
   product pages (src/product), the home page (src/sections), the
   HyperExecute, Kane CLI and automation platform pages, and the kit. */
export type Block =
  /* ad and alternative pages */
  | ({ type: "compare"; rival: string; groups: MatrixGroup[] } & Head)
  | ({ type: "matrix"; rivals: string[]; groups: MatrixGroup[] } & Head)
  | { type: "priceDuel"; rival: string; p: Pricing }
  | ({ type: "steps" } & Head)
  | ({ type: "logos"; items: { name: string; logo: string; body: string }[] } & Head)
  | { type: "rows"; items: { title: string; body: string; checks?: string[]; media: Media }[] }
  | ({ type: "features"; items: { icon: string; name: string; body: string }[] } & Head)
  | ({ type: "plans"; groups: { name: string; plans: Plan[] }[] } & Head)
  /* kit folds */
  | ({ type: "stats"; stat: { label: string; value: string; body: string }; items: { icon: string; name: string; body: string }[] } & Head)
  | ({ type: "tour"; tabs: { tab: string; title: string; body: string; media: Media; perks?: { b: string; p: string }[] }[] } & Head)
  | ({ type: "bento"; items: { title: string; body: string; media: Media }[] } & Head)
  | ({ type: "cards"; items: { title: string; body: string; media: Media }[] } & Head)
  | { type: "statement"; title: string; body: string }
  | ({ type: "code"; tabs: { label: string; code: string }[] } & Head)
  /* proof */
  | ({ type: "stories" } & Partial<Head>)
  | { type: "gartner" }
  | ({ type: "reviews"; keys?: string[] } & Partial<Head>)
  | { type: "faq"; items: { q: string; a: string }[] }
  /* every review from the live reviews page, filterable */
  | { type: "wall"; title?: string }
  /* fixed folds from the redesigned pages, drawn as they are */
  | { type: "fold"; name: FoldName }
  /* a product page section (src/product/types.ts, Sec) with this page's words */
  | { type: "product"; s: Sec };

export type AdData = {
  /* the browser tab title and search description */
  meta?: { title: string; description: string };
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
    /* a centered hero with the review badges instead of the video (reviews page) */
    badges?: boolean;
  };
  blocks: Block[];
  close: { title: string; body: string; primary?: string; secondary?: string };
};

/* ---------- hero: centered, with the review badges (reviews page) ---------- */

const BADGES = [
  ["trustradius.png", "TrustRadius top rated 2025"],
  ["sourceforge.png", "SourceForge leader spring 2025"],
  ["crozdesk.svg", "Crozdesk quality choice 2025"],
  ["capterra.svg", "Capterra shortlist 2022"],
  ["forrester.svg", "Forrester Wave strong performer 2025"],
  ["getapp.svg", "GetApp category leaders 2023"],
  ["software-advice.png", "Software Advice 4.7"],
];

function BadgeHero({ hero }: { hero: AdData["hero"] }) {
  return (
    <Section className="!pb-0">
      <div className="mx-auto flex max-w-[720px] flex-col items-center gap-6 text-center">
        <h1 className="text-h1 [text-wrap:balance]">{hero.title}</h1>
        <p className="text-b1 text-muted-foreground [text-wrap:balance]">{hero.body}</p>
        <div className="tm-actions mt-2 justify-center">
          <a className="tm-btn tm-btn--arrow tm-btn--primary" href={START}>
            {hero.primary ?? "Start free with Google"}
            <span className="tm-chip" aria-hidden="true">
              <span>
                <Arrow />
                <Arrow />
              </span>
            </span>
          </a>
          <a className="tm-btn tm-btn--secondary" href={START}>
            {hero.secondary ?? "Start free with Email"}
          </a>
        </div>
      </div>
      <ul className="-mx-8 mt-16 grid grid-cols-2 gap-px border-y border-border bg-[var(--tm-border-frame)] sm:grid-cols-4 lg:grid-cols-7">
        {BADGES.map(([f, alt]) => (
          <li key={f} className="grid h-36 place-items-center bg-surface p-6">
            <img className="max-h-[88px] max-w-full object-contain" src={`/kit/reviews/${f}`} alt={alt} loading="lazy" />
          </li>
        ))}
      </ul>
    </Section>
  );
}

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

function Plans({ plans }: { plans: Extract<Block, { type: "plans" }> }) {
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

function Logos({ logos, cta }: { logos: Extract<Block, { type: "logos" }>; cta: string }) {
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

function Rows({ rows, cta }: { rows: Extract<Block, { type: "rows" }>["items"]; cta: string }) {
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

function Features({ features, cta }: { features: Extract<Block, { type: "features" }>; cta: string }) {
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

/* ---------- kit folds ---------- */

/* stat tile and pointers: one ink number cell and the pointers beside it */
function Stats({ b, cta }: { b: Extract<Block, { type: "stats" }>; cta: string }) {
  return (
    <Section>
      <FoldHead lead={b.lead} title={b.title} body={b.body}>
        <Start label={cta} />
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className="tm-grid tm-grid--4">
          <div className="tm-stat-tile">
            <span className="tm-label">{b.stat.label}</span>
            <div>
              <p className="tm-pixel">{b.stat.value}</p>
              <p>{b.stat.body}</p>
            </div>
          </div>
          {b.items.map(({ icon, name, body }) => {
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

/* the product video on its painted scene, sized to its cell */
const SceneVideo = ({ media, className = "" }: { media: Media; className?: string }) => {
  const m = src(media);
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}>
      <img src={m.scene} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative w-[88%] border border-border bg-surface [box-shadow:var(--tm-shadow-floating-md)]">
        <LazyVideo className="block aspect-[1072/552] w-full" src={m.video} poster={m.poster} label={LABEL[media]} />
      </div>
    </div>
  );
};

/* feature tour: tabs that advance on their own, copy, product video, perks */
function Tour({ b, cta }: { b: Extract<Block, { type: "tour" }>; cta: string }) {
  return (
    <Section>
      <FoldHead lead={b.lead} title={b.title} body={b.body}>
        <Start label={cta} />
      </FoldHead>
      <div className="tm-reveal -mx-8" data-tm-step-root data-autoplay>
        <div className="tm-tour__tabs" role="tablist">
          {b.tabs.map((t) => (
            <button key={t.tab} role="tab" data-step type="button">
              {t.tab}
              <span className="tm-progress" aria-hidden="true" />
            </button>
          ))}
        </div>
        {b.tabs.map((t, i) => (
          <div key={t.tab} className="tm-tour__panel" role="tabpanel" data-step-panel={i} data-hide hidden={i > 0}>
            <div className="tm-tour__main">
              <div className="tm-tour__copy">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
              <SceneVideo media={t.media} className="tm-tour__media" />
            </div>
            {t.perks && t.perks.length > 0 && (
              <div className="tm-tour__perks">
                {t.perks.map((k) => (
                  <div key={k.b}>
                    <b>{k.b}</b>
                    <p>{k.p}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

/* bento: narrow and wide cells that swap sides each row */
function Bento({ b }: { b: Extract<Block, { type: "bento" }> }) {
  return (
    <Section>
      <FoldHead lead={b.lead} title={b.title} body={b.body} />
      <div className="tm-reveal -mx-8">
        <div className="tm-bento">
          {b.items.map((it, i) => {
            const row = Math.floor(i / 2);
            const wide = (i % 2 === 1) !== (row % 2 === 1);
            const last = i === b.items.length - 1 && b.items.length % 2 === 1;
            return (
              <div key={it.title} className={`tm-bento__cell ${last ? "col-span-full" : wide ? "tm-bento__cell--wide" : "tm-bento__cell--narrow"}`}>
                <h3 className="tm-h4">{it.title}</h3>
                <p>{it.body}</p>
                <SceneVideo media={it.media} className="tm-bento__media" />
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* image cards: the product on its painted scene, title, two lines */
function Cards({ b, cta }: { b: Extract<Block, { type: "cards" }>; cta: string }) {
  const cols = b.items.length % 4 === 0 ? 4 : b.items.length === 2 ? 2 : 3;
  return (
    <Section>
      <FoldHead lead={b.lead} title={b.title} body={b.body}>
        <Start label={cta} />
      </FoldHead>
      <div className="tm-reveal -mx-8">
        <div className={`tm-grid tm-grid--${cols}`}>
          {b.items.map((it) => {
            const m = src(it.media);
            return (
              <div key={it.title} className="tm-cell tm-fcard2">
                <div className="tm-well relative grid aspect-[4/3] place-items-center overflow-hidden">
                  <img className="absolute inset-0 h-full w-full object-cover" src={m.scene} alt="" loading="lazy" />
                  <img className="relative w-[84%] border border-border [box-shadow:var(--tm-shadow-floating-md)]" src={m.poster} alt="" loading="lazy" />
                </div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function Statement({ b }: { b: Extract<Block, { type: "statement" }> }) {
  return (
    <section className="tm-fold">
      <div className="tm-frame tm-inner">
        <div className="tm-statement tm-reveal">
          <h2 className="[text-wrap:balance]">{b.title}</h2>
          <p>{b.body}</p>
        </div>
      </div>
    </section>
  );
}

/* code tabs: one tab per language, copy, numbered lines (kit script) */
function CodeTabs({ b }: { b: Extract<Block, { type: "code" }> }) {
  const id = (l: string) => l.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <Section>
      <FoldHead lead={b.lead} title={b.title} body={b.body} />
      <div className="tm-reveal">
        <div className="tm-code" data-tm-code data-tm-tabs>
          <div className="tm-code__bar">
            <div className="tm-code__tabs" role="tablist">
              {b.tabs.map((t, i) => (
                <button key={t.label} role="tab" type="button" data-tab={id(t.label)} aria-selected={i === 0}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="tm-code__tools">
              <button type="button" className="tm-btn tm-btn--secondary" data-tm-copy>
                Copy
              </button>
            </div>
          </div>
          {b.tabs.map((t, i) => (
            <div key={t.label} data-panel={id(t.label)} data-label={t.label} hidden={i > 0}>
              <pre>{t.code}</pre>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- fixed folds from the redesigned pages ---------- */

const FOLDS = {
  /* home page */
  "home-integrations": Integrations,
  "home-unified": Unified,
  "home-journey": Journey,
  "home-flow": Flow,
  "home-reasons": Reasons,
  "home-as-seen-on": AsSeenOn,
  /* HyperExecute page */
  "he-how-it-works": HE.HowItWorks,
  "he-measured": HE.Measured,
  "he-controls": HE.Controls,
  "he-performance": HE.Performance,
  "he-frameworks": HE.Frameworks,
  "he-ci-cd": HE.CiCd,
  "he-own-cloud": HE.OwnCloud,
  /* Kane CLI page */
  "cli-agents": CLI.AgentStrip,
  "cli-problem": CLI.Problem,
  "cli-how-it-works": CLI.HowItWorks,
  "cli-what-you-get": CLI.WhatYouGet,
  "cli-pipelines": CLI.AgentsPipelines,
  "cli-keep-stack": CLI.KeepStack,
  "cli-use-cases": CLI.UseCases,
  "cli-builders": CLI.Builders,
  /* automation testing platform page */
  "atp-platform": ATPF.Platform,
  "atp-stacks": ATPF.Stacks,
  "atp-capabilities": ATPF.Capabilities,
  "atp-beyond-basics": ATPF.BeyondBasics,
  "atp-enterprise": ATPF.EnterpriseHyper,
  "atp-lifecycle": ATPF.Lifecycle,
  "atp-integrations": ATPF.Integrations,
} as const;

export type FoldName = keyof typeof FOLDS;

/* ---------- one block ---------- */

function BlockView({ b, cta }: { b: Block; cta: string }) {
  switch (b.type) {
    case "compare":
      return <CompareDuel lead={b.lead} title={b.title} body={b.body ?? ""} cta={cta} rival={{ name: b.rival }} groups={b.groups} />;
    case "matrix":
      return <CompareMatrix lead={b.lead} title={b.title} body={b.body ?? ""} cta={cta} rivals={b.rivals.map((name) => ({ name }))} groups={b.groups} />;
    case "priceDuel":
      return <PricingDuel rival={b.rival} p={b.p} />;
    case "steps":
      return <Switch lead={b.lead} title={b.title} body={b.body ?? ""} cta={cta} />;
    case "logos":
      return <Logos logos={b} cta={cta} />;
    case "rows":
      return <Rows rows={b.items} cta={cta} />;
    case "features":
      return <Features features={b} cta={cta} />;
    case "plans":
      return <Plans plans={b} />;
    case "stats":
      return <Stats b={b} cta={cta} />;
    case "tour":
      return <Tour b={b} cta={cta} />;
    case "bento":
      return <Bento b={b} />;
    case "cards":
      return <Cards b={b} cta={cta} />;
    case "statement":
      return <Statement b={b} />;
    case "code":
      return <CodeTabs b={b} />;
    case "stories":
      return (
        <Stories
          head={{
            lead: b.lead ?? "Teams that switched to",
            title: b.title ?? "TestMu AI never looked back",
            body:
              b.body ??
              "Dashlane cut test execution time in half, Boomi tripled its test coverage, and Best Egg runs tests 4X faster. Your team can start free today.",
            cta: { label: cta, href: START },
          }}
        />
      );
    case "gartner":
      return <GartnerCta cta={{ label: cta, href: START }} />;
    case "reviews":
      return <Reviews reviews={{ lead: b.lead ?? "Some love from", title: b.title ?? "our customers", body: b.body, items: pickReviews(b.keys) }} />;
    case "faq":
      return <Faq items={b.items} />;
    case "wall":
      return <Wall title={b.title} />;
    case "fold": {
      const F = FOLDS[b.name];
      return F ? <F /> : null;
    }
    case "product":
      return <ProductSection s={b.s} cta={cta} />;
    default:
      return null;
  }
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
      {d.hero.badges ? <BadgeHero hero={d.hero} /> : <SplitHero hero={d.hero} />}
      <main className="relative [&_.sticky]:!top-16">
        <GuideLines />
        <TrustedBy />
        {d.blocks.map((b, i) => (
          <BlockView key={i} b={b} cta={cta} />
        ))}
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
