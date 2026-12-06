import { describe, expect, it } from "vitest";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  cpSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  loadCatalog,
  loadRoadmap,
  loadTemplates,
  versionProgress,
  ContentError,
} from "@/lib/content/loader";
import { renderProductRoadmap } from "../scripts/product-roadmap.mjs";

const FIX = join(__dirname, "fixtures");

describe("loadTemplates", () => {
  const r = loadTemplates(join(FIX, "content"), join(FIX, "public"));

  it("publica só o template completo e com status published", () => {
    expect(r.templates.map((t) => t.slug)).toEqual(["amostra"]);
    expect(r.templates[0].tokens.colors).toHaveLength(3);
    expect(r.templates[0].designMd).toContain("# Amostra");
  });

  it("explica por que pulou os outros", () => {
    expect(r.skipped).toEqual([
      {
        slug: "incompleto",
        reason: "faltam: tokens.json, DESIGN.md, PROMPT.md",
      },
      { slug: "rascunho", reason: "status draft" },
    ]);
  });

  it("pula template publicado sem preview em /public", () => {
    const r2 = loadTemplates(join(FIX, "content"), join(FIX, "nao-existe"));
    expect(r2.templates).toEqual([]);
    expect(r2.skipped.find((s) => s.slug === "amostra")?.reason).toBe(
      "preview ausente",
    );
  });

  it("derruba o build quando o metadata é inválido", () => {
    const dir = mkdtempSync(join(tmpdir(), "dv-"));
    cpSync(join(FIX, "content"), dir, { recursive: true });
    const meta = JSON.parse(
      readFileSync(join(dir, "templates/amostra/metadata.json"), "utf8"),
    );
    meta.version = "um";
    writeFileSync(
      join(dir, "templates/amostra/metadata.json"),
      JSON.stringify(meta),
    );
    expect(() => loadTemplates(dir, join(FIX, "public"))).toThrow(ContentError);
  });

  it("recusa slug diferente do nome da pasta", () => {
    const dir = mkdtempSync(join(tmpdir(), "dv-"));
    mkdirSync(join(dir, "templates"));
    cpSync(
      join(FIX, "content/templates/amostra"),
      join(dir, "templates/outro"),
      { recursive: true },
    );
    expect(() => loadTemplates(dir, join(FIX, "public"))).toThrow(
      /difere da pasta/,
    );
  });
});

describe("conteúdo real do repositório", () => {
  it("catálogo tem 45 estilos, 17 planejados para a V1, slugs únicos", () => {
    const c = loadCatalog();
    expect(c.styles).toHaveLength(45);
    expect(c.styles.filter((s) => s.plan === "v1")).toHaveLength(17);
    expect(new Set(c.styles.map((s) => s.slug)).size).toBe(45);
    const cats = new Set(c.categories.map((x) => x.slug));
    expect(c.styles.every((s) => cats.has(s.category))).toBe(true);
  });

  it("os 17 templates planejados para a V1 estão publicados e completos", () => {
    const r = loadTemplates();
    expect(r.skipped).toEqual([]);
    const v1 = loadCatalog()
      .styles.filter((s) => s.plan === "v1")
      .map((s) => s.slug)
      .sort();
    expect(r.templates.map((t) => t.slug).sort()).toEqual(v1);
  });

  it("roadmap: progresso vem só das entregas lançadas", () => {
    const rm = loadRoadmap();
    for (const v of rm.versions) {
      const p = versionProgress(v);
      expect(p.released).toBe(
        v.features.filter((f) => f.status === "released").length,
      );
    }
  });

  it("PRODUCT_ROADMAP.md está em dia com o roadmap.json", () => {
    const md = readFileSync(join(process.cwd(), "PRODUCT_ROADMAP.md"), "utf8");
    expect(md).toBe(renderProductRoadmap(loadRoadmap()));
  });
});
