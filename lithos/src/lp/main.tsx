import { mountAdPage, type AdData } from "./AdPage";

/* every ad page built from data: lp/<slug>.html sets data-page="<slug>"
   and this reads src/lp/data/<slug>.json */
const pages = import.meta.glob<{ default: AdData }>("./data/*.json");
const slug = document.body.dataset.page ?? "";
const load = pages[`./data/${slug}.json`];
if (load) load().then((m) => mountAdPage(m.default));
