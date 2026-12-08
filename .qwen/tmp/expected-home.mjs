import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { writeFileSync } from "node:fs";
import { pageCss, readPagePlan } from "../../scripts/lib/page-plan.mjs";
import { pageMarkup } from "../../scripts/lib/page-flow.mjs";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const plan = readPagePlan(root, "docs/plans/pages/Airbnb.md");
const page = plan.spec.pages.find((p) => p.name === "Home");
writeFileSync(resolve(root, ".qwen/tmp/expected-Home-markup.txt"), pageMarkup(page));
writeFileSync(resolve(root, ".qwen/tmp/expected-HomePage.css"), pageCss(root, page));
console.log("digest:", plan.digest);
console.log("revision:", plan.revision ?? "(n/a)");
