// Gera PRODUCT_ROADMAP.md a partir de content/roadmap/roadmap.json (fonte única).
// Uso: node scripts/product-roadmap.mjs          -> escreve o arquivo
//      node scripts/product-roadmap.mjs --check  -> falha se o arquivo estiver desatualizado
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LABEL = { backlog: "Backlog", planned: "Planned", in_progress: "In Progress", testing: "Testing", released: "Released" };

export function renderProductRoadmap(data) {
  const lines = [
    "# PRODUCT_ROADMAP.md",
    "",
    "Roadmap estratégico do produto. **Arquivo gerado** a partir de `content/roadmap/roadmap.json` por `npm run roadmap`; edite o JSON, não este arquivo.",
    "O acompanhamento técnico (fases de implementação) fica no ROADMAP.md.",
    "",
    "Progresso = entregas com status Released ÷ total de entregas da versão.",
    "",
  ];
  for (const v of data.versions) {
    const done = v.features.filter((f) => f.status === "released").length;
    lines.push(`## ${v.id.toUpperCase()} — ${v.title}`, "", `Objetivo: ${v.goal}.`, "", `Progresso: ${done} de ${v.features.length} entregas lançadas.`, "", "| Entrega | Módulo | Status |", "|---|---|---|");
    for (const f of v.features) lines.push(`| ${f.title} | ${f.module} | ${LABEL[f.status]} |`);
    lines.push("");
  }
  lines.push("## Changelog", "");
  for (const c of data.changelog) lines.push(`- **${c.date}** (${c.version.toUpperCase()}) — ${c.title}: ${c.body}`);
  lines.push("", "Pagamentos e monetização não entram antes da V6, e só com aprovação.", "");
  return lines.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = JSON.parse(readFileSync(join(root, "content/roadmap/roadmap.json"), "utf8"));
  const out = renderProductRoadmap(data);
  const file = join(root, "PRODUCT_ROADMAP.md");
  if (process.argv.includes("--check")) {
    const cur = existsSync(file) ? readFileSync(file, "utf8") : "";
    if (cur !== out) {
      console.error("PRODUCT_ROADMAP.md está desatualizado. Rode: npm run roadmap");
      process.exit(1);
    }
    console.log("PRODUCT_ROADMAP.md em dia.");
  } else {
    writeFileSync(file, out);
    console.log("PRODUCT_ROADMAP.md gerado.");
  }
}
