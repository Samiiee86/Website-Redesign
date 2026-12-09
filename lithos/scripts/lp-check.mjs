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
  const FOLDS = new Set([...src.matchAll(/^  "([a-z-]+)": [A-Z]/gm)].map((m) => m[1]));
  const TYPES = ["compare","matrix","priceDuel","steps","logos","rows","features","plans","stats","tour","bento","cards","statement","code","stories","gartner","reviews","faq","fold","product","wall"];
  const PRODUCT = ["glance","steps","caps","strat","cmp","data","groups","mcp","devices","teams"];
  if (!Array.isArray(d.blocks) || !d.blocks.length) errs.push("blocks list needed");
  const seenFold = new Set();
  for (const [i, b] of (d.blocks ?? []).entries()) {
    const at = `block ${i + 1} (${b.type})`;
    if (!TYPES.includes(b.type)) { errs.push(`${at}: unknown type`); continue; }
    const media = (m, w) => { if (!MEDIA.includes(m)) errs.push(`${at}: ${w} media must be one of ${MEDIA}`); };
    if (["compare","matrix","steps","logos","features","plans","stats","tour","bento","cards","code"].includes(b.type)) {
      if (!b.lead || !b.title) errs.push(`${at}: needs lead and title`);
      if (b.lead && b.lead.split(" ").length > 7) errs.push(`${at}: lead longer than 6 words`);
      if (b.title && b.title.split(" ").length > 7) errs.push(`${at}: title longer than 6 words`);
    }
    if (b.type === "rows") for (const r of b.items) media(r.media, `row "${r.title}"`);
    if (b.type === "bento" || b.type === "cards") { if (b.items.length < 2) errs.push(`${at}: 2+ items`); for (const r of b.items) media(r.media, `"${r.title}"`); }
    if (b.type === "tour") { if (b.tabs.length < 3 || b.tabs.length > 6) errs.push(`${at}: 3 to 6 tabs`); for (const t of b.tabs) media(t.media, `tab "${t.tab}"`); }
    if (b.type === "features" || b.type === "stats") for (const it of b.items) if (!ICONS.has(it.icon)) errs.push(`${at}: unknown icon ${it.icon}`);
    if (b.type === "stats" && b.items.length !== 4) errs.push(`${at}: exactly 4 items`);
    if (b.type === "reviews") for (const k of b.keys ?? []) if (!REVIEWS.has(k)) errs.push(`${at}: unknown review ${k}`);
    if (b.type === "compare") for (const g of b.groups ?? []) for (const r of g.rows) if (r.values?.length !== 2) errs.push(`${at}: row "${r.name}" needs 2 values`);
    if (b.type === "matrix") for (const g of b.groups ?? []) for (const r of g.rows) if (r.values?.length !== b.rivals.length + 1) errs.push(`${at}: row "${r.name}" needs ${b.rivals.length + 1} values`);
    if (b.type === "logos") for (const it of b.items) if (!/^https?:|^\//.test(it.logo)) errs.push(`${at}: logo ${it.name} needs a url`);
    if (b.type === "fold") { if (!FOLDS.has(b.name)) errs.push(`${at}: unknown fold ${b.name}`); if (seenFold.has(b.name)) errs.push(`${at}: fold used twice`); seenFold.add(b.name); }
    if (b.type === "product") { if (!PRODUCT.includes(b.s?.type)) errs.push(`${at}: product section type must be one of ${PRODUCT}`); if (!b.s?.head) errs.push(`${at}: product section needs head`); }
  }
  const types = (d.blocks ?? []).map((b) => b.type);
  for (const t of ["stories","gartner","reviews","faq"]) if (types.filter((x) => x === t).length > 1) errs.push(`${t} used twice`);
  if (!d.close?.title || !d.close?.body) errs.push("close.title and close.body needed");
  const titleText = JSON.stringify({ ...d, blocks: (d.blocks ?? []).filter((b) => b.type !== "plans" && b.type !== "code") });
  for (const s of titleText.match(/"(?:title|lead|name)":"[^"]*"/g) ?? []) {
    const v = s.split('":"')[1].slice(0, -1);
    const words = v.split(" ").slice(1).filter((w) => /^[A-Z][a-z]{3,}$/.test(w) && !/^(Selenium|Playwright|Cypress|Appium|Puppeteer|Android|Google|Chrome|Safari|Firefox|Edge|Jira|Slack|Figma|Storybook|Salesforce|Oracle|Jenkins|Gartner|Espresso|Kane|HyperExecute|SmartUI|BrowserStack|BlazeMeter|TestRail|Xray|PractiTest|Sauce|Labs|Momentic|Functionize|Applitools|Percy|Testim|Testsigma|Mabl|Device|Farm|AccelQ|testRigor|Gatling|Jest|Windows|Linux|Agentforce|Copilot|Github|GitHub|Azure|Microsoft|Apple|Webdriver|WebdriverIO|Nightwatch|Lighthouse|Visual|Dashlane|Boomi|Emulator|Simulator|Test|Manager|Smart|Ignore|Baseline|Branching|Leader|Magic|Quadrant)$/.test(w));
    if (words.length >= 2) errs.push(`Title Case? "${v}"`);
  }
  if (errs.length) { bad++; console.log(`${slug}:\n  - ${errs.join("\n  - ")}`); }
}
console.log(bad ? `${bad} file(s) with problems` : "all good");
process.exit(bad ? 1 : 0);
