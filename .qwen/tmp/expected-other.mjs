import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { pageCss } from "../../scripts/lib/page-plan.mjs";
import { pageMarkup } from "../../scripts/lib/page-flow.mjs";
import { readPagePlan } from "../../scripts/lib/page-plan.mjs";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const plan = readPagePlan(root, "docs/plans/pages/Airbnb.md");
for (const name of ["Detail", "Booking"]) {
  const page = plan.spec.pages.find((p) => p.name === name);
  const src = readFileSync(resolve(root, `my-website/pages/${name}Page.tsx`), "utf8");
  const css = readFileSync(resolve(root, `my-website/pages/${name}Page.css`), "utf8");
  const act = src.match(/return \(([\s\S]*)\);\n\}/)[1];
  const expCss = pageCss(root, page).trim();
  const secs = (t) => {
    const o = {};
    for (const m of t.matchAll(/<section className="page-[A-Za-z]+__([a-z0-9-]+)" data-section="\1">([\s\S]*?)<\/section>/g)) o[m[1]] = m[2];
    return o;
  };
  const a = secs(act), b = secs(pageMarkup(page));
  const bad = Object.keys(b).filter((k) => a[k] !== b[k]);
  console.log(`${name}: markup identical=${act === pageMarkup(page)} differingSections=[${bad.join(",")}] cssIdentical=${css.trim() === expCss} hashLine=${src.split(/\r?\n/)[0].slice(-12)}`);
}
