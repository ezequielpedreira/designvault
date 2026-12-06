"use client";
import * as React from "react";
import type { Roadmap, RoadmapStatus } from "@/lib/content/schema";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MODULE_LABEL, STATUS_LABEL, STATUS_ORDER } from "./labels";

type View = "timeline" | "kanban";
const TONE: Record<
  RoadmapStatus,
  "neutral" | "accent" | "success" | "warning" | "outline"
> = {
  backlog: "outline",
  planned: "neutral",
  in_progress: "accent",
  testing: "warning",
  released: "success",
};

export function RoadmapView({ data }: { data: Roadmap }) {
  const [view, setView] = React.useState<View>("timeline");
  const [mod, setMod] = React.useState<string>("todos");
  const modules = Array.from(
    new Set(data.versions.flatMap((v) => v.features.map((f) => f.module))),
  );
  const versions = data.versions.map((v) => ({
    ...v,
    features: v.features.filter((f) => mod === "todos" || f.module === mod),
    released: v.features.filter((f) => f.status === "released").length,
    total: v.features.length,
  }));
  const all = versions.flatMap((v) =>
    v.features.map((f) => ({ ...f, version: v.id })),
  );

  const chip = (active: boolean) =>
    cn(
      "h-8 shrink-0 rounded-chip border px-3 text-small transition-colors",
      active
        ? "border-transparent bg-accent-soft text-text"
        : "border-border text-text-2 hover:text-text",
    );

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Visualização"
          className="inline-flex rounded-control border border-border p-0.5"
        >
          {(["timeline", "kanban"] as View[]).map((v) => (
            <button
              key={v}
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn(
                "h-8 rounded-[6px] px-3 text-small",
                view === v ? "bg-surface-2 text-text" : "text-text-2",
              )}
            >
              {v === "timeline" ? "Timeline" : "Kanban"}
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Filtrar por módulo"
          className="flex w-full min-w-0 gap-1.5 overflow-x-auto pb-1 md:w-auto"
        >
          <button
            aria-pressed={mod === "todos"}
            onClick={() => setMod("todos")}
            className={chip(mod === "todos")}
          >
            Todos
          </button>
          {modules.map((m) => (
            <button
              key={m}
              aria-pressed={mod === m}
              onClick={() => setMod(m)}
              className={chip(mod === m)}
            >
              {MODULE_LABEL[m] ?? m}
            </button>
          ))}
        </div>
      </div>

      {view === "timeline" ? (
        <ol className="grid gap-4">
          {versions
            .filter((v) => v.features.length)
            .map((v) => {
              const pct = v.total
                ? Math.round((v.released / v.total) * 100)
                : 0;
              return (
                <li
                  key={v.id}
                  className="grid gap-4 rounded-card border border-border bg-surface p-5 md:grid-cols-[220px_1fr]"
                >
                  <div className="grid content-start gap-2">
                    <span className="font-mono text-small text-accent">
                      {v.id.toUpperCase()}
                    </span>
                    <h2 className="text-h3 font-semibold">{v.title}</h2>
                    <p className="text-small text-text-2">{v.goal}.</p>
                    <div className="mt-1 grid gap-1.5">
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-surface-2"
                        role="progressbar"
                        aria-valuenow={v.released}
                        aria-valuemin={0}
                        aria-valuemax={v.total}
                        aria-label={`Progresso da ${v.id.toUpperCase()}`}
                      >
                        <div
                          className="h-full rounded-full bg-success"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-small text-text-3">
                        {v.released} de {v.total} lançadas
                      </span>
                    </div>
                  </div>
                  <ul className="grid content-start gap-0">
                    {v.features.map((f) => (
                      <li
                        key={f.id}
                        className="flex items-center justify-between gap-4 border-b border-border py-2 last:border-0"
                      >
                        <span className="min-w-0">
                          {f.title}
                          <span className="ml-2 text-small text-text-3">
                            {MODULE_LABEL[f.module] ?? f.module}
                          </span>
                        </span>
                        <Badge tone={TONE[f.status]}>
                          {STATUS_LABEL[f.status]}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
        </ol>
      ) : (
        <div className="grid gap-3 overflow-x-auto pb-2 [grid-template-columns:repeat(5,minmax(220px,1fr))]">
          {STATUS_ORDER.map((s) => {
            const items = all.filter((f) => f.status === s);
            return (
              <section
                key={s}
                aria-label={STATUS_LABEL[s]}
                className="grid content-start gap-2 rounded-card border border-border bg-surface p-3"
              >
                <h2 className="flex items-center justify-between px-1 text-small font-semibold">
                  {STATUS_LABEL[s]}{" "}
                  <span className="font-mono text-text-3">{items.length}</span>
                </h2>
                {items.length === 0 && (
                  <p className="px-1 py-4 text-small text-text-3">Nada aqui.</p>
                )}
                {items.map((f) => (
                  <article
                    key={f.id}
                    className="grid gap-1 rounded-control border border-border bg-bg p-3"
                  >
                    <span className="text-[14px]">{f.title}</span>
                    <span className="font-mono text-[11px] text-text-3">
                      {f.version.toUpperCase()} ·{" "}
                      {MODULE_LABEL[f.module] ?? f.module}
                    </span>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      )}

      <section aria-labelledby="changelog" className="grid gap-3">
        <h2 id="changelog" className="text-h2 font-semibold">
          Changelog
        </h2>
        <ol className="grid gap-0">
          {data.changelog.map((c) => (
            <li
              key={c.date + c.title}
              className="grid gap-1 border-t border-border py-4 md:grid-cols-[140px_1fr]"
            >
              <time
                className="font-mono text-small text-text-3"
                dateTime={c.date}
              >
                {c.date.split("-").reverse().join("/")}
              </time>
              <div>
                <h3 className="font-semibold">
                  {c.title}{" "}
                  <span className="font-mono text-small text-accent">
                    {c.version.toUpperCase()}
                  </span>
                </h3>
                <p className="text-text-2">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
