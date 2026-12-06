import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { getPublishedTemplates, getTemplate } from "@/lib/content/loader";
import { toStyleDoc } from "@/lib/content/summary";
import {
  colorValue,
  contrast,
  defaultMode,
  shortPrompt,
  styleSpec,
  toCssVariables,
  toDesignMd,
  toTailwindTheme,
  toTokensJson,
} from "@/lib/design";
import { buildPrompt, DEFAULT_CONFIG } from "@/lib/prompt-engine";

const all = getPublishedTemplates();

describe("exportadores", () => {
  it("theme.css tem uma variável por cor, com o valor do tema padrão", () => {
    for (const t of all) {
      const doc = toStyleDoc(t);
      const css = toCssVariables(doc);
      for (const c of t.tokens.colors)
        expect(css).toContain(`: ${colorValue(c, defaultMode(doc))};`);
    }
  });

  it("templates claro+escuro geram o bloco [data-theme]", () => {
    const fin = toStyleDoc(getTemplate("fintech")!);
    expect(toCssVariables(fin)).toContain('[data-theme="dark"]');
    expect(toCssVariables(fin)).toContain("--color-bg: #0B1220;");
  });

  it("Tailwind aponta para as mesmas variáveis e o JSON reabre igual aos tokens", () => {
    const doc = toStyleDoc(getTemplate("brutalism")!);
    expect(toTailwindTheme(doc)).toContain("--color-blue: var(--color-blue);");
    expect(JSON.parse(toTokensJson(doc)).colors).toEqual(doc.tokens.colors);
  });

  it("DESIGN.md e PROMPT.md no disco batem com o gerador (fonte única)", () => {
    expect(() =>
      execFileSync("npx", ["tsx", "scripts/content.ts", "--check"], {
        stdio: "pipe",
      }),
    ).not.toThrow();
  });

  it("DESIGN.md traz todos os hex do tokens.json", () => {
    for (const t of all) {
      const md = toDesignMd(toStyleDoc(t));
      for (const c of t.tokens.colors)
        for (const v of [c.light, c.dark].filter(Boolean))
          expect(md).toContain(v!.toUpperCase());
    }
  });
});

describe("prompts do template", () => {
  it("prompt completo tem as 15 seções numeradas", () => {
    const spec = styleSpec(toStyleDoc(all[0]));
    for (let i = 1; i <= 15; i++) expect(spec).toContain(`### ${i}. `);
  });
  it("prompt resumido cita hex reais e as fontes", () => {
    const doc = toStyleDoc(getTemplate("swiss-international")!);
    const p = shortPrompt(doc);
    expect(p).toContain("#E10600");
    expect(p).toContain("Inter Tight");
  });
});

describe("motor do Builder", () => {
  const doc = toStyleDoc(getTemplate("refined-dark-saas")!);
  const cfg = {
    ...DEFAULT_CONFIG,
    projectName: "Painel X",
    goal: "ver receita do dia",
    features: "Login\nGráfico de receita",
  };

  it("é determinístico", () => {
    expect(buildPrompt(doc, cfg)).toBe(buildPrompt(doc, cfg));
  });
  it("Detailed traz as 18 seções, os tokens reais e as funcionalidades", () => {
    const p = buildPrompt(doc, cfg);
    for (let i = 1; i <= 18; i++) expect(p).toContain(`## ${i}. `);
    expect(p).toContain("#5E9EFF");
    expect(p).toContain("- Gráfico de receita");
    expect(p).toContain("Painel X");
  });
  it("modo redesign proíbe mudar funcionalidades e ferramenta muda as instruções", () => {
    const p = buildPrompt(doc, { ...cfg, mode: "redesign", tool: "cursor" });
    expect(p).toMatch(/sem alterar funcionalidades/);
    expect(p).toContain(".cursor/rules/design.mdc");
    expect(buildPrompt(doc, { ...cfg, tool: "codex" })).toContain("AGENTS.md");
  });
  it("Quick é bem menor que Detailed", () => {
    expect(buildPrompt(doc, { ...cfg, level: "quick" }).length).toBeLessThan(
      buildPrompt(doc, cfg).length / 2,
    );
  });
});

describe("contraste", () => {
  it("cálculo bate com valores conhecidos", () => {
    expect(contrast("#000000", "#FFFFFF")).toBeCloseTo(21, 0);
    expect(contrast("#FFFFFF", "#7C3AED")).toBeGreaterThan(5.5);
  });
});
