import { useMemo, useState } from "react";
import { Section } from "../lib/ui";
import WALL from "./wall.json";

/* The reviews page wall (Figma "Website" 13372:80143): a centered head,
   product filter tabs and every review from the live page in joined cells. */

type R = { name: string; handle: string; src: "x" | "linkedin" | "capterra"; av: string | null; text: string; tags: string[] };
const ALL = WALL as R[];

const ICON = { x: "/kit/reviews/x.svg", linkedin: "/kit/reviews/linkedin.svg", capterra: "/kit/reviews/capterra-icon.png" };
const SOURCE = { x: "Post on X", linkedin: "Post on LinkedIn", capterra: "Review on Capterra" };
const TABS = ["All", "KaneAI", "HyperExecute", "Cross browser", "Real devices", "LT Browser", "Support", "Community"];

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

function Card({ r }: { r: R }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 220;
  return (
    <article className="tm-cell flex flex-col gap-4">
      <Who r={r} />
      <p className={`whitespace-pre-line text-b2 ${long && !open ? "line-clamp-6" : ""}`}>{r.text}</p>
      {long && (
        <button type="button" className="tm-tbtn tm-tbtn--sm self-start" onClick={() => setOpen(!open)}>
          {open ? "See less" : "See more"}
        </button>
      )}
      <p className="mono mt-auto pt-4 text-b5 uppercase tracking-[0.14em] text-muted-foreground">{r.tags.join(" · ")}</p>
    </article>
  );
}

export default function Wall({ title = "User reviews for TestMu AI" }: { title?: string }) {
  const [tab, setTab] = useState("All");
  const list = useMemo(() => (tab === "All" ? ALL : ALL.filter((r) => r.tags.includes(tab))), [tab]);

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
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="tm-reveal -mx-8 mt-12">
        <div className="tm-grid tm-grid--3">
          {list.map((r) => (
            <Card key={r.name + r.text.slice(0, 20)} r={r} />
          ))}
        </div>
      </div>
    </Section>
  );
}
