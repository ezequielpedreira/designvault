"use client";
import * as React from "react";
import Link from "next/link";
import type { StyleDoc } from "@/lib/design";
import { toCssVariables, toTokensJson } from "@/lib/design";
import {
  APP_TYPES,
  DEFAULT_CONFIG,
  MODES,
  STACKS,
  TOOLS,
  buildPrompt,
  type BuilderConfig,
} from "@/lib/prompt-engine";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { DownloadButton } from "@/components/ui/download-button";
import { PreviewFrame } from "@/components/template/preview-frame";
import { cn } from "@/lib/utils";

export type BuilderTemplate = {
  doc: StyleDoc;
  designMd: string;
  palette: string[];
  fonts: string;
  previews: { variant: string; path: string }[];
};

const DRAFT = "dv-builder-draft";
type Pane = "config" | "preview" | "prompt";

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-small font-medium text-text">
        {label}
      </label>
      {children}
      {hint && <p className="text-[12px] text-text-3">{hint}</p>}
    </div>
  );
}

const selectCls =
  "h-10 w-full rounded-control border border-border-strong bg-surface-2 px-3 text-[14px] text-text";
const areaCls =
  "w-full rounded-control border border-border-strong bg-surface-2 px-3 py-2 text-[14px] text-text placeholder:text-text-3";

export function BuilderView({ templates }: { templates: BuilderTemplate[] }) {
  const [slug, setSlug] = React.useState(templates[0]?.doc.slug ?? "");
  const [cfg, setCfg] = React.useState<BuilderConfig>(DEFAULT_CONFIG);
  const [advanced, setAdvanced] = React.useState(false);
  const [pane, setPane] = React.useState<Pane>("config");
  // Entre 1024 e 1600 px a coluna da direita alterna Preview e Prompt; acima de 1600 px as três áreas aparecem.
  const [wide, setWide] = React.useState<"preview" | "prompt">("prompt");
  const ready = React.useRef(false);

  React.useEffect(() => {
    const q = new URLSearchParams(location.search).get("template");
    let draft: {
      slug?: string;
      cfg?: Partial<BuilderConfig>;
      advanced?: boolean;
    } = {};
    try {
      draft = JSON.parse(localStorage.getItem(DRAFT) ?? "{}");
    } catch {}
    const pick = [q, draft.slug].find(
      (s) => s && templates.some((t) => t.doc.slug === s),
    );
    /* eslint-disable react-hooks/set-state-in-effect -- restaura rascunho salvo no navegador uma única vez */
    if (pick) setSlug(pick);
    if (draft.cfg) setCfg({ ...DEFAULT_CONFIG, ...draft.cfg });
    if (draft.advanced) setAdvanced(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, [templates]);

  React.useEffect(() => {
    if (!ready.current) return;
    try {
      localStorage.setItem(DRAFT, JSON.stringify({ slug, cfg, advanced }));
    } catch {}
  }, [slug, cfg, advanced]);

  const t = templates.find((x) => x.doc.slug === slug) ?? templates[0];
  const prompt = React.useMemo(() => buildPrompt(t.doc, cfg), [t, cfg]);
  const set =
    <K extends keyof BuilderConfig>(k: K) =>
    (v: BuilderConfig[K]) =>
      setCfg((c) => ({ ...c, [k]: v }));
  const fileBase = (cfg.projectName.trim() || "projeto")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const paneBtn = (p: Pane, l: string) => (
    <button
      key={p}
      role="tab"
      aria-selected={pane === p}
      onClick={() => setPane(p)}
      className={cn(
        "h-10 flex-1 rounded-[6px] text-[14px]",
        pane === p ? "bg-surface-2 text-text" : "text-text-2",
      )}
    >
      {l}
    </button>
  );

  return (
    <div className="builder-wide grid gap-4">
      <div
        role="tablist"
        aria-label="Áreas do Builder"
        className="flex rounded-control border border-border p-0.5 lg:hidden"
      >
        {paneBtn("config", "1. Configurar")}
        {paneBtn("preview", "2. Preview")}
        {paneBtn("prompt", "3. Prompt")}
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] 3xl:grid-cols-[320px_minmax(0,1fr)_420px]">
        {/* Esquerda: configuração */}
        <section
          aria-label="Configuração do projeto"
          className={cn(
            "content-start gap-5",
            pane === "config" ? "grid" : "hidden lg:grid",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-h3 font-semibold">Configuração</h2>
            <div
              role="group"
              aria-label="Modo do formulário"
              className="inline-flex rounded-control border border-border p-0.5"
            >
              {(
                [
                  [false, "Guiado"],
                  [true, "Avançado"],
                ] as const
              ).map(([v, l]) => (
                <button
                  key={l}
                  aria-pressed={advanced === v}
                  onClick={() => setAdvanced(v)}
                  className={cn(
                    "h-7 rounded-[6px] px-2.5 text-small",
                    advanced === v ? "bg-surface-2 text-text" : "text-text-2",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <Field
            id="b-template"
            label="Estilo visual"
            hint="Todos os templates publicados na biblioteca."
          >
            <select
              id="b-template"
              className={selectCls}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            >
              {templates.map((x) => (
                <option key={x.doc.slug} value={x.doc.slug}>
                  {x.doc.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-2 rounded-card border border-border bg-surface p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/previews/${t.doc.slug}/thumb.webp`}
              alt=""
              width={640}
              height={400}
              className="aspect-[16/10] w-full rounded-control border border-border object-cover object-top"
            />
            <div className="flex items-center gap-1.5">
              {t.palette.map((c) => (
                <span
                  key={c}
                  title={c}
                  className="size-4 rounded-full border border-border"
                  style={{ background: c }}
                />
              ))}
              <span className="ml-auto truncate text-small text-text-3">
                {t.fonts}
              </span>
            </div>
            <p className="text-small text-text-2">
              {t.doc.guide.principles[0]}.
            </p>
            <Link
              href={`/templates/${t.doc.slug}`}
              className="text-small text-accent underline-offset-4 hover:underline"
            >
              Ver documentação do estilo
            </Link>
          </div>

          <Field id="b-name" label="Nome do projeto">
            <Input
              id="b-name"
              value={cfg.projectName}
              onChange={(e) => set("projectName")(e.target.value)}
              placeholder="Ex.: Caixa da Barbearia"
            />
          </Field>
          <Field
            id="b-desc"
            label="Descrição da aplicação"
            hint={!advanced ? "Uma frase: o que é e para quem." : undefined}
          >
            <textarea
              id="b-desc"
              rows={2}
              className={areaCls}
              value={cfg.description}
              onChange={(e) => set("description")(e.target.value)}
              placeholder="Ex.: app para o dono controlar o caixa do dia"
            />
          </Field>
          <Field id="b-goal" label="Objetivo principal">
            <Input
              id="b-goal"
              value={cfg.goal}
              onChange={(e) => set("goal")(e.target.value)}
              placeholder="Ex.: fechar o caixa em 2 minutos"
            />
          </Field>
          <Field id="b-type" label="Tipo de aplicação">
            <select
              id="b-type"
              className={selectCls}
              value={cfg.appType}
              onChange={(e) =>
                set("appType")(e.target.value as BuilderConfig["appType"])
              }
            >
              {APP_TYPES.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </Field>
          <Field id="b-mode" label="Modo de desenvolvimento">
            <select
              id="b-mode"
              className={selectCls}
              value={cfg.mode}
              onChange={(e) =>
                set("mode")(e.target.value as BuilderConfig["mode"])
              }
            >
              {MODES.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </Field>
          <Field id="b-tool" label="Ferramenta de destino">
            <select
              id="b-tool"
              className={selectCls}
              value={cfg.tool}
              onChange={(e) =>
                set("tool")(e.target.value as BuilderConfig["tool"])
              }
            >
              {TOOLS.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </Field>

          {advanced && (
            <>
              <Field id="b-aud" label="Público-alvo">
                <Input
                  id="b-aud"
                  value={cfg.audience}
                  onChange={(e) => set("audience")(e.target.value)}
                  placeholder="Ex.: donos de barbearia, pouco tempo, usam celular"
                />
              </Field>
              <Field
                id="b-feat"
                label="Funcionalidades esperadas"
                hint="Uma por linha."
              >
                <textarea
                  id="b-feat"
                  rows={4}
                  className={areaCls}
                  value={cfg.features}
                  onChange={(e) => set("features")(e.target.value)}
                  placeholder={
                    "Registrar venda\nFechar o caixa\nRelatório do mês"
                  }
                />
              </Field>
              <Field id="b-lang" label="Idioma da interface">
                <Input
                  id="b-lang"
                  value={cfg.language}
                  onChange={(e) => set("language")(e.target.value)}
                />
              </Field>
              <Field id="b-stack" label="Stack tecnológica">
                <select
                  id="b-stack"
                  className={selectCls}
                  value={cfg.stack}
                  onChange={(e) =>
                    set("stack")(e.target.value as BuilderConfig["stack"])
                  }
                >
                  {STACKS.map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>
              {cfg.stack === "custom" && (
                <Field id="b-cstack" label="Qual stack?">
                  <Input
                    id="b-cstack"
                    value={cfg.customStack}
                    onChange={(e) => set("customStack")(e.target.value)}
                    placeholder="Ex.: SvelteKit + Supabase"
                  />
                </Field>
              )}
            </>
          )}
          <Button variant="ghost" onClick={() => setCfg(DEFAULT_CONFIG)}>
            Limpar campos
          </Button>
        </section>

        {/* Centro: preview */}
        <div className="grid min-w-0 content-start gap-4 3xl:contents">
          <div
            role="tablist"
            aria-label="Área da direita"
            className="hidden rounded-control border border-border p-0.5 lg:flex 3xl:hidden"
          >
            {(["prompt", "preview"] as const).map((w) => (
              <button
                key={w}
                role="tab"
                aria-selected={wide === w}
                onClick={() => setWide(w)}
                className={cn(
                  "h-9 flex-1 rounded-[6px] text-[14px]",
                  wide === w ? "bg-surface-2 text-text" : "text-text-2",
                )}
              >
                {w === "prompt" ? "Prompt" : "Preview"}
              </button>
            ))}
          </div>
          <section
            aria-label="Preview do estilo"
            className={cn(
              "min-w-0",
              pane === "preview" ? "block" : "hidden",
              wide === "preview" ? "lg:block" : "lg:hidden",
              "3xl:block",
            )}
          >
            <PreviewFrame
              key={t.doc.slug}
              name={t.doc.name}
              previews={t.previews}
              theme={t.doc.theme}
              height={640}
            />
          </section>

          {/* Direita: prompt e exportação */}
          <section
            aria-label="Prompt gerado"
            className={cn(
              "content-start gap-3",
              pane === "prompt" ? "grid" : "hidden",
              wide === "prompt" ? "lg:grid" : "lg:hidden",
              "3xl:grid",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-h3 font-semibold">Prompt</h2>
              <div
                role="group"
                aria-label="Nível de detalhe"
                className="inline-flex rounded-control border border-border p-0.5"
              >
                {(
                  [
                    ["quick", "Quick"],
                    ["detailed", "Detailed"],
                  ] as const
                ).map(([v, l]) => (
                  <button
                    key={v}
                    aria-pressed={cfg.level === v}
                    onClick={() => set("level")(v)}
                    className={cn(
                      "h-7 rounded-[6px] px-2.5 text-small",
                      cfg.level === v
                        ? "bg-surface-2 text-text"
                        : "text-text-2",
                    )}
                  >
                    {l}
                  </button>
                ))}
                <span
                  className="flex h-7 items-center px-2.5 text-small text-text-3"
                  title="Chega na V5"
                >
                  Engineering{" "}
                  <Badge tone="outline" className="ml-1.5 h-5">
                    V5
                  </Badge>
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton
                text={prompt}
                label="Copy Prompt"
                copiedLabel="Prompt copiado"
                variant="primary"
              />
              <DownloadButton
                filename={`${fileBase}-PROMPT.md`}
                text={prompt}
                mime="text/markdown"
                size="md"
              >
                PROMPT.md
              </DownloadButton>
            </div>
            <div className="flex flex-wrap gap-2">
              <DownloadButton
                filename="DESIGN.md"
                text={t.designMd}
                mime="text/markdown"
                size="sm"
                variant="ghost"
              />
              <DownloadButton
                filename="tokens.json"
                text={toTokensJson(t.doc)}
                mime="application/json"
                size="sm"
                variant="ghost"
              />
              <DownloadButton
                filename="theme.css"
                text={toCssVariables(t.doc)}
                mime="text/css"
                size="sm"
                variant="ghost"
              />
            </div>
            <pre
              aria-live="polite"
              className="max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-card border border-border bg-surface-2 p-4 font-mono text-[12.5px] leading-relaxed"
            >
              {prompt}
            </pre>
            <p className="text-small text-text-3">
              Gerado na hora, sem IA: mesmos dados, mesmo prompt. Rascunho salvo
              só neste navegador.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
