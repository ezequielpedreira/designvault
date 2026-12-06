"use client";
import * as React from "react";
import type {
  DesignGuide,
  DesignTokens,
  TemplateMetadata,
} from "@/lib/content/schema";
import { APP_TYPE_LABEL, THEME_LABEL } from "@/lib/content/labels";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { DownloadButton } from "@/components/ui/download-button";
import { ColorSwatch } from "@/components/ui/color-swatch";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PreviewFrame } from "./preview-frame";

export type TemplateTabsData = {
  meta: TemplateMetadata;
  categoryName: string;
  tokens: DesignTokens;
  guide: DesignGuide;
  files: {
    designMd: string;
    promptMd: string;
    tokensJson: string;
    css: string;
    tailwind: string;
    react: string;
  };
  prompts: { full: string; short: string; scratch: string; restyle: string };
};

const TABS = [
  ["overview", "Overview"],
  ["preview", "Live Preview"],
  ["prompt", "Design Prompt"],
  ["system", "Design System"],
  ["components", "Components"],
  ["code", "Code"],
] as const;
type TabId = (typeof TABS)[number][0];

function useHashTab(): [TabId, (t: TabId) => void] {
  const [tab, setTab] = React.useState<TabId>("overview");
  React.useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1) as TabId;
      if (TABS.some(([id]) => id === h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const set = (t: TabId) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  };
  return [tab, set];
}

function Section({
  title,
  children,
  aside,
}: {
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-border py-8 first:border-0 first:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-h2 font-semibold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 text-text-2">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span
            aria-hidden
            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function Seg<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly (readonly [T, string])[];
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex max-w-full overflow-x-auto rounded-control border border-border p-0.5"
    >
      {options.map(([id, l]) => (
        <button
          key={id}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "h-8 shrink-0 rounded-[6px] px-3 text-small",
            value === id
              ? "bg-surface-2 text-text"
              : "text-text-2 hover:text-text",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function TemplateTabs({ d }: { d: TemplateTabsData }) {
  const [tab, setTab] = useHashTab();
  const [promptMode, setPromptMode] = React.useState<
    "full" | "short" | "scratch" | "restyle"
  >("full");
  const [codeTab, setCodeTab] = React.useState<
    "css" | "tailwind" | "json" | "react"
  >("css");
  const { meta, tokens, guide, files, prompts } = d;
  const slug = meta.slug;
  const both = meta.theme === "both";

  const PROMPTS = [
    ["full", "Completo"],
    ["short", "Resumido"],
    ["scratch", "Build from scratch"],
    ["restyle", "Restyle existing"],
  ] as const;
  const CODE = [
    ["css", "CSS Variables"],
    ["tailwind", "Tailwind CSS"],
    ["json", "JSON Tokens"],
    ["react", "React + TypeScript"],
  ] as const;
  const code = {
    css: ["theme.css", files.css],
    tailwind: ["tailwind.css", files.tailwind],
    json: ["tokens.json", files.tokensJson],
    react: ["Button.tsx", files.react],
  }[codeTab];

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as TabId)}>
      <TabsList aria-label="Seções do template">
        {TABS.map(([id, l]) => (
          <TabsTrigger key={id} value={id}>
            {l}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="overview">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <Section title="Características">
              <Bullets items={meta.features} />
            </Section>
            <Section title="Aplicações recomendadas">
              <Bullets items={meta.recommendedFor} />
            </Section>
            <Section title="Atmosfera">
              <p className="max-w-[70ch] text-text-2">{guide.atmosphere}</p>
            </Section>
          </div>
          <aside className="grid content-start gap-6">
            <dl className="grid gap-0 rounded-card border border-border bg-surface p-4 text-small">
              {[
                ["Categoria", d.categoryName],
                [
                  "Tipos de aplicação",
                  meta.appTypes.map((a) => APP_TYPE_LABEL[a] ?? a).join(", "),
                ],
                ["Tema", THEME_LABEL[meta.theme]],
                ["Versão", meta.version],
                ["Criado em", meta.createdAt.split("-").reverse().join("/")],
                [
                  "Atualizado em",
                  meta.updatedAt.split("-").reverse().join("/"),
                ],
                ["Licença", meta.license],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[120px_1fr] gap-3 border-b border-border py-2 last:border-0"
                >
                  <dt className="text-text-3">{k}</dt>
                  <dd className="m-0">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-2">
              <h3 className="text-small font-semibold text-text-2">
                Referências originais
              </h3>
              {meta.references.length === 0 && (
                <p className="text-small text-text-3">Nenhuma.</p>
              )}
              {meta.references.map((r) => (
                <div key={r.title} className="text-small">
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {r.title}
                    </a>
                  ) : (
                    <span>{r.title}</span>
                  )}
                  <p className="m-0 text-text-3">{r.purpose}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {meta.tags.map((t) => (
                <Badge key={t} tone="outline">
                  {t}
                </Badge>
              ))}
            </div>
          </aside>
        </div>
      </TabsContent>

      <TabsContent value="preview">
        <PreviewFrame
          name={meta.name}
          previews={meta.previews}
          theme={meta.theme}
        />
      </TabsContent>

      <TabsContent value="prompt" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Seg
            value={promptMode}
            onChange={setPromptMode}
            options={PROMPTS}
            label="Tipo de prompt"
          />
          <div className="flex flex-wrap gap-2">
            <CopyButton
              text={prompts[promptMode]}
              label="Copy Prompt"
              variant="primary"
            />
            <DownloadButton
              filename="PROMPT.md"
              text={files.promptMd}
              mime="text/markdown"
            />
          </div>
        </div>
        <p className="text-small text-text-3">
          {
            {
              full: "As 15 seções do estilo com valores reais. Cole junto com a descrição da sua aplicação.",
              short: "Um parágrafo para criar uma tela ou componente rápido.",
              scratch:
                "Para começar um projeto novo: pede theme.css e DESIGN.md antes das telas.",
              restyle:
                "Para aplicar o estilo num projeto que já existe sem mudar funcionalidades.",
            }[promptMode]
          }
        </p>
        <pre className="max-h-[640px] overflow-auto whitespace-pre-wrap rounded-card border border-border bg-surface-2 p-5 font-mono text-small leading-relaxed">
          {prompts[promptMode]}
        </pre>
      </TabsContent>

      <TabsContent value="system">
        {tokens.typography.import && (
          <link
            rel="stylesheet"
            href={tokens.typography.import}
            precedence="default"
          />
        )}
        <Section
          title="Paleta"
          aside={
            <div className="flex flex-wrap gap-2">
              <DownloadButton
                filename="DESIGN.md"
                text={files.designMd}
                mime="text/markdown"
                variant="primary"
                size="sm"
              >
                DESIGN.md
              </DownloadButton>
              <DownloadButton
                filename="tokens.json"
                text={files.tokensJson}
                mime="application/json"
                size="sm"
              />
              <DownloadButton
                filename="theme.css"
                text={files.css}
                mime="text/css"
                size="sm"
              />
            </div>
          }
        >
          <div className="grid gap-x-6 gap-y-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))]">
            {tokens.colors.map((c) => (
              <div key={c.name} className="grid gap-1">
                <span className="text-small text-text-2">{c.role}</span>
                {c.light && (
                  <ColorSwatch
                    name={`--color-${c.name}${both ? " · claro" : ""}`}
                    value={c.light}
                  />
                )}
                {c.dark && (both || !c.light) && (
                  <ColorSwatch
                    name={`--color-${c.name}${both ? " · escuro" : ""}`}
                    value={c.dark}
                  />
                )}
              </div>
            ))}
          </div>
        </Section>
        <Section title="Tipografia">
          <p className="text-small text-text-2">
            {tokens.typography.families.display ===
            tokens.typography.families.body
              ? tokens.typography.families.display
              : `${tokens.typography.families.display} (títulos) · ${tokens.typography.families.body} (texto)`}
            {tokens.typography.families.mono
              ? ` · ${tokens.typography.families.mono} (mono)`
              : ""}
          </p>
          <ul className="grid gap-4">
            {tokens.typography.scale.map((s, i) => (
              <li
                key={s.name}
                className="grid items-baseline gap-2 border-t border-border pt-3 md:grid-cols-[110px_minmax(0,1fr)_150px]"
              >
                <span className="font-mono text-small text-text-3">
                  {s.name}
                </span>
                <span
                  className="truncate"
                  style={{
                    fontFamily: `"${i < 2 ? tokens.typography.families.display : tokens.typography.families.body}", system-ui`,
                    fontSize: Math.min(s.size, 64),
                    lineHeight: s.lineHeight,
                    fontWeight: s.weight,
                    letterSpacing: s.tracking,
                  }}
                >
                  {meta.name}
                </span>
                <span className="font-mono text-small text-text-3">
                  {s.size}/{s.lineHeight}/{s.weight}
                </span>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Espaçamento e grid">
          <div className="grid gap-2">
            {tokens.spacing.scale.map((v, i) => (
              <div key={v} className="flex items-center gap-3">
                <span className="w-20 font-mono text-small text-text-3">
                  --space-{i + 1}
                </span>
                <span
                  className="h-3 rounded-sm bg-accent"
                  style={{ width: Math.min(v, 320) }}
                />
                <span className="font-mono text-small text-text-2">{v}px</span>
              </div>
            ))}
          </div>
          <p className="text-small text-text-2">
            Grid de {tokens.grid.columns} colunas, gutter {tokens.grid.gutter},
            largura máxima {tokens.grid.maxWidth}.
          </p>
        </Section>
        <Section title="Bordas, sombras e movimento">
          <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr))]">
            {Object.entries(tokens.radius).map(([k, v]) => (
              <div key={k} className="grid gap-2 text-small">
                <span
                  className="h-16 border-2 border-accent bg-surface-2"
                  style={{ borderRadius: v }}
                />
                <span className="font-mono text-text-3">
                  --radius-{k}: {v}
                </span>
              </div>
            ))}
            {Object.entries(tokens.shadows)
              .filter(([, v]) => v !== "none")
              .map(([k, v]) => (
                <div key={k} className="grid gap-2 text-small">
                  <span
                    className="h-16 rounded-control bg-[#f4f4f5]"
                    style={{ boxShadow: v }}
                  />
                  <span className="truncate font-mono text-text-3" title={v}>
                    --shadow-{k}
                  </span>
                </div>
              ))}
          </div>
          <p className="text-small text-text-2">
            Durações:{" "}
            {Object.entries(tokens.motion.durations)
              .map(([k, v]) => `${k} ${v}`)
              .join(", ")}{" "}
            · curva {tokens.motion.easing}
          </p>
        </Section>
        <Section title="Estados de interação">
          <ul className="grid gap-2 text-text-2">
            {guide.components
              .filter((c) => c.states)
              .map((c) => (
                <li key={c.name}>
                  <b className="text-text">{c.name}:</b> {c.states}
                </li>
              ))}
          </ul>
        </Section>
      </TabsContent>

      <TabsContent value="components">
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))]">
          {guide.components.map((c) => (
            <article
              key={c.name}
              className="grid content-start gap-2 rounded-card border border-border bg-surface p-5"
            >
              <h3 className="text-h3 font-semibold">{c.name}</h3>
              <p className="text-small text-text-2">{c.spec}</p>
              {c.states && (
                <p className="text-small text-text-3">
                  <b className="font-medium text-text-2">Estados:</b> {c.states}
                </p>
              )}
            </article>
          ))}
        </div>
        <p className="mt-4 text-small text-text-3">
          Veja os componentes funcionando na aba Live Preview. O código de cada
          um entra na Component Library (V2).
        </p>
      </TabsContent>

      <TabsContent value="code" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Seg
            value={codeTab}
            onChange={setCodeTab}
            options={CODE}
            label="Formato"
          />
          <DownloadButton filename={code[0]} text={code[1]} size="sm" />
        </div>
        <CodeBlock filename={code[0]} code={code[1]} />
        <p className="text-small text-text-3">
          Tudo gerado do mesmo tokens.json de {slug}, então os formatos nunca se
          contradizem.
        </p>
      </TabsContent>
    </Tabs>
  );
}
