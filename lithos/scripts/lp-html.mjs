// Writes lp/<slug>.html for every src/lp/data/<slug>.json (title and
// description from its "meta"). Run: node scripts/lp-html.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const f of readdirSync("src/lp/data")) {
  const slug = f.replace(/\.json$/, "");
  const d = JSON.parse(readFileSync(`src/lp/data/${f}`, "utf8"));
  const m = d.meta ?? { title: `${d.hero.title} | TestMu AI`, description: d.hero.body };
  writeFileSync(
    `lp/${slug}.html`,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="/favicon_black.svg" type="image/svg+xml" media="(prefers-color-scheme: light)" />
    <link rel="icon" href="/favicon_white.svg" type="image/svg+xml" media="(prefers-color-scheme: dark)" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.description)}" />
  </head>
  <body class="tm" data-page="${slug}">
    <div id="root"></div>
    <script src="/kit/testmu.js"></script>
    <script type="module" src="/src/lp/main.tsx"></script>
  </body>
</html>
`,
  );
}
console.log("ok");
