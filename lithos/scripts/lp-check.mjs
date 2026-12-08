// Checks src/lp/data/<slug>.json files against the ad page template.
// Run: node scripts/lp-check.mjs [slug ...]   (no slugs = all)
import { readdirSync, readFileSync } from "node:fs";
const MEDIA = ["at", "kane", "cbt", "rdc", "mat", "he", "vt", "ac"];
const src = readFileSync("src/lp/AdPage.tsx", "utf8");
const ICONS = new Set(src.match(/const ICONS[^{]*\{([\s\S]*?)\};/)[1].split(/[\s,]+/).filter(Boolean));
const REVIEWS = new Set([...readFileSync("src/lp/reviews.ts", "utf8").matchAll(/^  "([a-z-]+)": \{/gm)].map((m) => m[1]));
const want = process.argv.slice(2);
let bad = 0;
for (const f of readdirSync("src/lp/data")) {
  const slug = f.replace(/\.json$/, "");
  if (want.length && !want.includes(slug)) continue;
  const errs = [];
  let d;
  try { d = JSON.parse(readFileSync(`src/lp/data/${f}`, "utf8")); } catch (e) { console.log(`${slug}: bad JSON ${e.message}`); bad++; continue; }
  const text = JSON.stringify(d);
  if (/!/.test(text.replace(/"[^"]*https?:[^"]*"/g, ""))) errs.push('contains "!"');
  if (/lambdatest/i.test(text)) errs.push('says "LambdaTest"');
  if (!d.meta?.title || !d.meta?.description) errs.push("meta.title and meta.description needed");
  if (!d.hero?.title || !d.hero?.body) errs.push("hero.title and hero.body needed");
  if (!MEDIA.includes(d.hero?.media)) errs.push(`hero.media must be one of ${MEDIA}`);
  for (const r of d.rows ?? []) if (!MEDIA.includes(r.media)) errs.push(`row "${r.title}" media must be one of ${MEDIA}`);
  for (const it of d.features?.items ?? []) if (!ICONS.has(it.icon)) errs.push(`unknown icon ${it.icon}`);
  for (const k of d.reviews?.keys ?? []) if (!REVIEWS.has(k)) errs.push(`unknown review ${k}`);
  for (const k of ["compare", "steps", "logos", "features", "stories", "reviews"]) {
    const h = d[k];
    if (h && (!h.lead || !h.title)) errs.push(`${k} needs lead and title`);
    if (h?.lead && h.lead.split(" ").length > 7) errs.push(`${k}.lead longer than 6 words`);
    if (h?.title && h.title.split(" ").length > 7) errs.push(`${k}.title longer than 6 words`);
  }
  if (d.compare) for (const g of d.compare.groups ?? []) for (const r of g.rows) if (r.values?.length !== 2) errs.push(`compare row "${r.name}" needs 2 values`);
  if (d.logos) for (const it of d.logos.items) if (!/^https?:|^\//.test(it.logo)) errs.push(`logo ${it.name} needs a url`);
  if (!d.close?.title || !d.close?.body) errs.push("close.title and close.body needed");
  const titleText = JSON.stringify({ ...d, plans: undefined });
  for (const s of titleText.match(/"(?:title|lead|name)":"[^"]*"/g) ?? []) {
    const v = s.split('":"')[1].slice(0, -1);
    const words = v.split(" ").slice(1).filter((w) => /^[A-Z][a-z]{3,}$/.test(w) && !/^(Selenium|Playwright|Cypress|Appium|Puppeteer|Android|Google|Chrome|Safari|Firefox|Edge|Jira|Slack|Figma|Storybook|Salesforce|Oracle|Jenkins|Gartner|Espresso|Kane|HyperExecute|SmartUI|BrowserStack|BlazeMeter|TestRail|Xray|PractiTest|Sauce|Labs|Momentic|Functionize|Applitools|Percy|Testim|Testsigma|Mabl|Device|Farm|AccelQ|testRigor|Gatling|Jest|Windows|Linux|Agentforce|Copilot|Github|GitHub|Azure|Microsoft|Apple|Webdriver|WebdriverIO|Nightwatch|Lighthouse|Visual|Dashlane|Boomi|Emulator|Simulator|Test|Manager|Smart|Ignore|Baseline|Branching|Leader|Magic|Quadrant)$/.test(w));
    if (words.length >= 2) errs.push(`Title Case? "${v}"`);
  }
  if (errs.length) { bad++; console.log(`${slug}:\n  - ${errs.join("\n  - ")}`); }
}
console.log(bad ? `${bad} file(s) with problems` : "all good");
process.exit(bad ? 1 : 0);
