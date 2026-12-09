import { useMemo, useState } from "react";
import { Quote } from "lucide-react";
import { Section } from "../lib/ui";
import WALL from "./wall.json";

/* The reviews page wall (Figma "Website" 13372:80143): a centered head,
   product filter tabs, every review from the live page in joined cells,
   two wide bands in the run (a featured review with the sign-up, and the
   Satya Nadella quote on a painted scene) and a "show more" button. */

type R = { name: string; handle: string; src: "x" | "linkedin" | "capterra"; av: string | null; text: string; tags: string[] };
const ALL = WALL as R[];

const START = "https://accounts.testmuai.com/register";
const ICON = { x: "/kit/reviews/x.svg", linkedin: "/kit/reviews/linkedin.svg", capterra: "/kit/reviews/capterra-icon.png" };
const SOURCE = { x: "Post on X", linkedin: "Post on LinkedIn", capterra: "Review on Capterra" };
const TABS = ["All", "KaneAI", "HyperExecute", "Cross browser", "Real devices", "LT Browser", "Support", "Community"];
const STEP = 24;

const initials = (n: string) =>
  n
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function Avatar({ r, size = 40 }: { r: R; size?: number }) {
  const [broken, setBroken] = useState(false);
  const box = { width: size, height: size };
  if (!r.av || broken)
    return (
      <span style={box} className="grid flex-none place-items-center rounded-full bg-[var(--tm-bg-muted)] text-b4 font-medium">
        {initials(r.name) || "?"}
      </span>
    );
  return <img style={box} className="flex-none rounded-full object-cover" src={r.av} alt="" loading="lazy" onError={() => setBroken(true)} />;
}

function Who({ r }: { r: R }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar r={r} />
        <div className="min-w-0">
          <p className="truncate text-b3 font-medium">{r.name}</p>
          {r.handle && <p className="truncate text-b4 text-muted-foreground">{r.handle}</p>}
        </div>
      </div>
      <img className="size-5 flex-none" src={ICON[r.src]} alt={SOURCE[r.src]} />
    </div>
  );
}

function Card({ r, wide = false }: { r: R; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 220;
  return (
    <article className={`tm-cell flex flex-col gap-4 ${wide ? "md:col-span-2" : ""}`}>
      <Who r={r} />
      <p className={`whitespace-pre-line ${wide ? "text-h5 font-normal" : "text-b3"} ${long && !open ? "line-clamp-6" : ""}`}>{r.text}</p>
      {long && (
        <button type="button" className="tm-tbtn tm-tbtn--sm self-start" onClick={() => setOpen(!open)}>
          {open ? "See less" : "See more"}
        </button>
      )}
      <p className="mono mt-auto pt-4 text-b5 uppercase tracking-[0.14em] text-muted-foreground">{r.tags.join(" · ")}</p>
    </article>
  );
}

/* a full row: the painted scene, one review and the sign-up */
function Promo({ r }: { r: R }) {
  return (
    <div className="relative col-span-full overflow-hidden">
      <img className="absolute inset-0 h-full w-full object-cover" src="/kit/atp/scene-rdc.jpg" alt="" loading="lazy" />
      <div className="relative grid items-center gap-8 p-8 md:grid-cols-2 md:p-10">
        <div className="flex flex-col gap-4 bg-surface p-8 [box-shadow:var(--tm-shadow-floating-md)]">
          <Who r={r} />
          <p className="text-h5 font-normal">{r.text}</p>
        </div>
        <div className="flex flex-col items-start gap-4 bg-surface p-8">
          <h3 className="text-h4 [text-wrap:balance]">3M+ devs and QAs rely on TestMu AI</h3>
          <p className="text-b2 text-muted-foreground">
            Deliver immersive digital experiences with next-generation mobile apps and cross browser testing cloud.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a className="tm-btn tm-btn--primary" href={START}>
              Start free with Google
            </a>
            <a className="tm-btn tm-btn--secondary" href={START}>
              Sign up with Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Nadella() {
  return (
    <figure className="relative col-span-full overflow-hidden">
      <img className="absolute inset-0 h-full w-full object-cover" src="/kit/atp/scene-he.jpg" alt="" loading="lazy" />
      <div className="relative flex justify-center px-6 py-16 md:px-16 md:py-24">
        <div className="flex max-w-[800px] flex-col items-center gap-6 bg-[color-mix(in_srgb,var(--tm-bg-inverse)_72%,transparent)] p-10 text-center text-[var(--tm-fg-inverse)]">
          <Quote size={40} strokeWidth={1.5} aria-hidden />
          <blockquote className="text-h4 [text-wrap:balance]">
            TestMu AI is creating that next level of efficiency around test automation so that people can actually focus on
            testing versus test orchestration.
          </blockquote>
          <figcaption className="text-b3 text-[var(--tm-fg-inverse-muted)]">Satya Nadella, CEO, Microsoft · Microsoft's Future Ready Summit</figcaption>
        </div>
      </div>
    </figure>
  );
}

export default function Wall({ title = "User reviews for TestMu AI" }: { title?: string }) {
  const [tab, setTab] = useState("All");
  const [shown, setShown] = useState(STEP);

  const promo = ALL.find((r) => r.name === "Austin Siewert")!;
  const wide = ALL.find((r) => r.name === "Microsoft India")!;
  const list = useMemo(
    () => (tab === "All" ? ALL.filter((r) => r !== promo) : ALL.filter((r) => r.tags.includes(tab))),
    [tab, promo],
  );
  const visible = list.slice(0, shown);

  /* in "All", the wide review sits in the second row, the promo after
     three rows and the quote after six */
  const cells: JSX.Element[] = [];
  let slots = 0;
  visible.forEach((r) => {
    const isWide = tab === "All" && r === wide;
    if (tab === "All" && slots === 9) cells.push(<Promo key="promo" r={promo} />);
    if (tab === "All" && slots === 18) cells.push(<Nadella key="quote" />);
    cells.push(<Card key={r.name + r.text.slice(0, 20)} r={r} wide={isWide} />);
    slots += isWide ? 2 : 1;
  });

  return (
    <Section>
      <div className="flex flex-col items-center gap-6 text-center">
        <h2 className="text-h2 [text-wrap:balance]">{title}</h2>
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter reviews by product">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={`tm-btn tm-btn--sm ${tab === t ? "tm-btn--primary" : "tm-btn--secondary"}`}
              onClick={() => {
                setTab(t);
                setShown(STEP);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="tm-reveal -mx-8 mt-12">
        <div className="tm-grid tm-grid--3">{cells}</div>
      </div>
      {shown < list.length && (
        <div className="mt-10 flex justify-center">
          <button type="button" className="tm-btn tm-btn--secondary" onClick={() => setShown(shown + STEP)}>
            Show more reviews
          </button>
        </div>
      )}
    </Section>
  );
}
