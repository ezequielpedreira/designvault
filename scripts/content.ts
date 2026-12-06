// Gera DESIGN.md, PROMPT.md (em content/templates/<slug>/) e theme.css (em public/previews/<slug>/)
// a partir de metadata.json + tokens.json + guide.json. Uso: npm run content  |  npm run content:check
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import {
  guideSchema,
  metadataSchema,
  tokensSchema,
} from "../src/lib/content/schema";
import {
  toCssVariables,
  toDesignMd,
  toPromptMd,
  type StyleDoc,
} from "../src/lib/design";

const root = process.cwd();
const dir = join(root, "content/templates");
const check = process.argv.includes("--check");
let stale = 0;

export function docFor(slug: string): StyleDoc | null {
  const base = join(dir, slug);
  if (
    !["metadata.json", "tokens.json", "guide.json"].every((f) =>
      existsSync(join(base, f)),
    )
  )
    return null;
  const meta = metadataSchema.parse(
    JSON.parse(readFileSync(join(base, "metadata.json"), "utf8")),
  );
  const tokens = tokensSchema.parse(
    JSON.parse(readFileSync(join(base, "tokens.json"), "utf8")),
  );
  const guide = guideSchema.parse(
    JSON.parse(readFileSync(join(base, "guide.json"), "utf8")),
  );
  return {
    slug,
    name: meta.name,
    theme: meta.theme,
    description: meta.description,
    version: meta.version,
    tokens,
    guide,
  };
}

function put(file: string, text: string) {
  const cur = existsSync(file) ? readFileSync(file, "utf8") : null;
  if (cur === text) return;
  if (check) {
    stale++;
    console.error(`desatualizado: ${file.replace(root + "/", "")}`);
    return;
  }
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, text);
  console.log(`gerado: ${file.replace(root + "/", "")}`);
}

for (const slug of readdirSync(dir).sort()) {
  const doc = docFor(slug);
  if (!doc) continue;
  put(join(dir, slug, "DESIGN.md"), toDesignMd(doc));
  put(join(dir, slug, "PROMPT.md"), toPromptMd(doc));
  put(join(root, "public/previews", slug, "theme.css"), toCssVariables(doc));
}
if (check && stale) {
  console.error("Rode: npm run content");
  process.exit(1);
}
if (check) console.log("Conteúdo gerado em dia.");
