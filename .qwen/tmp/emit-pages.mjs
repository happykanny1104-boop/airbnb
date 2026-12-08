import { writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { eachImage, eachUse, pageCss, pageEntry, readPagePlan } from "../../scripts/lib/page-plan.mjs";
import { pageCatalog, pageMarkup } from "../../scripts/lib/page-flow.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const plan = readPagePlan(root, "docs/plans/pages/Airbnb.md");
const rows = await pageCatalog(root, plan);
for (const page of plan.spec.pages) {
  const names = new Set();
  let hasImages = false;
  eachImage(page, () => { hasImages = true; });
  eachUse(page, (use) => names.add(use.component));
  const imports = [...names].sort().map((name) => {
    const row = rows.get(name);
    return row.exportKind === "default" ? `import ${name} from "${row.importPath}";` : `import { ${name} } from "${row.importPath}";`;
  });
  if (hasImages) imports.push('import { imageUrl } from "@/assets/images";');
  const source = `// ds-page-plan: ${relative(root, plan.path).split("\\").join("/")} ${plan.digest}\n${imports.join("\n")}\nimport "./${page.name}Page.css";\n\nexport default function ${page.name}Page() {\n\n  return (${pageMarkup(page)});\n}\n`;
  writeFileSync(join(root, pageEntry(page.name)), source);
  writeFileSync(join(root, pageEntry(page.name).replace(/\.tsx$/, ".css")), pageCss(root, page));
  console.log("wrote", pageEntry(page.name), "and its css");
}
