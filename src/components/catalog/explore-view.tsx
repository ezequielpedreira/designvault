"use client";
import * as React from "react";
import Link from "next/link";
import { Heart, Search, SearchX } from "lucide-react";
import type { TemplateSummary } from "@/lib/content/summary";
import {
  APP_TYPE_LABEL,
  THEME_LABEL,
  VISUAL_STYLE_LABEL,
} from "@/lib/content/labels";
import { useFavorites } from "@/lib/storage/favorites";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import { TemplateCard } from "./template-card";

type Props = {
  items: TemplateSummary[];
  categories: { slug: string; name: string }[];
  backlog: number;
};
type Sort = "recent" | "az" | "favs";

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

function count<T extends string>(
  items: TemplateSummary[],
  pick: (t: TemplateSummary) => T[],
) {
  const m = new Map<string, number>();
  items.forEach((t) => pick(t).forEach((k) => m.set(k, (m.get(k) ?? 0) + 1)));
  return m;
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label htmlFor={id} className="grid gap-1 text-small text-text-2">
      {label}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-control border border-border-strong bg-surface-2 px-3 text-[14px] text-text"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ExploreView({ items, categories, backlog }: Props) {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");
  const [style, setStyle] = React.useState("all");
  const [app, setApp] = React.useState("all");
  const [theme, setTheme] = React.useState("all");
  const [sort, setSort] = React.useState<Sort>("recent");
  const [onlyFavs, setOnlyFavs] = React.useState(false);
  const { favs, toggle, isFav } = useFavorites();
  const searchRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const catName = (s: string) =>
    categories.find((c) => c.slug === s)?.name ?? s;
  const catCount = count(items, (t) => [t.category]);
  const styleCount = count(items, (t) => t.visualStyles);
  const appCount = count(items, (t) => t.appTypes);
  const themeCount = count(items, (t) =>
    t.theme === "both" ? ["light", "dark"] : [t.theme],
  );

  const nq = norm(q.trim());
  const shown = items
    .filter((t) => cat === "all" || t.category === cat)
    .filter((t) => style === "all" || t.visualStyles.includes(style))
    .filter((t) => app === "all" || t.appTypes.includes(app))
    .filter((t) => theme === "all" || t.theme === theme || t.theme === "both")
    .filter((t) => !onlyFavs || favs.includes(t.slug))
    .filter(
      (t) =>
        !nq ||
        norm(
          [t.name, t.description, t.fonts, ...t.tags, catName(t.category)].join(
            " ",
          ),
        ).includes(nq),
    )
    .sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name, "pt-BR");
      if (sort === "favs")
        return (
          Number(isFav(b.slug)) - Number(isFav(a.slug)) ||
          a.name.localeCompare(b.name, "pt-BR")
        );
      return (
        b.updatedAt.localeCompare(a.updatedAt) ||
        a.name.localeCompare(b.name, "pt-BR")
      );
    });

  const reset = () => {
    setQ("");
    setCat("all");
    setStyle("all");
    setApp("all");
    setTheme("all");
    setOnlyFavs(false);
  };

  const chip = (active: boolean) =>
    cn(
      "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-chip border px-3 text-small transition-colors",
      active
        ? "border-transparent bg-accent-soft text-text"
        : "border-border text-text-2 hover:text-text",
    );

  return (
    <div className="grid gap-6">
      <div className="grid gap-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-3"
            aria-hidden
          />
          <label htmlFor="busca" className="sr-only">
            Buscar templates
          </label>
          <Input
            id="busca"
            ref={searchRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por nome, tag, fonte ou categoria"
            className="h-11 pl-9 pr-16"
          />
          <span
            className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 gap-1 sm:flex"
            aria-hidden
          >
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </div>

        <div
          role="group"
          aria-label="Categoria"
          className="flex gap-1.5 overflow-x-auto pb-1"
        >
          <button
            className={chip(cat === "all")}
            aria-pressed={cat === "all"}
            onClick={() => setCat("all")}
          >
            Todas <span className="font-mono text-text-3">{items.length}</span>
          </button>
          {categories
            .filter((c) => catCount.get(c.slug))
            .map((c) => (
              <button
                key={c.slug}
                className={chip(cat === c.slug)}
                aria-pressed={cat === c.slug}
                onClick={() => setCat(c.slug)}
              >
                {c.name}{" "}
                <span className="font-mono text-text-3">
                  {catCount.get(c.slug)}
                </span>
              </button>
            ))}
        </div>

        <div className="grid grid-cols-2 items-end gap-3 md:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <Select
            id="f-estilo"
            label="Estilo visual"
            value={style}
            onChange={setStyle}
            options={[
              ["all", "Todos"],
              ...[...styleCount.entries()]
                .sort()
                .map(([k, n]): [string, string] => [
                  k,
                  `${VISUAL_STYLE_LABEL[k] ?? k} (${n})`,
                ]),
            ]}
          />
          <Select
            id="f-app"
            label="Tipo de aplicação"
            value={app}
            onChange={setApp}
            options={[
              ["all", "Todos"],
              ...[...appCount.entries()]
                .sort()
                .map(([k, n]): [string, string] => [
                  k,
                  `${APP_TYPE_LABEL[k] ?? k} (${n})`,
                ]),
            ]}
          />
          <Select
            id="f-tema"
            label="Tema"
            value={theme}
            onChange={setTheme}
            options={[
              ["all", "Todos"],
              [
                "light",
                `${THEME_LABEL.light} (${themeCount.get("light") ?? 0})`,
              ],
              ["dark", `${THEME_LABEL.dark} (${themeCount.get("dark") ?? 0})`],
            ]}
          />
          <Select
            id="f-ordem"
            label="Ordenar"
            value={sort}
            onChange={(v) => setSort(v as Sort)}
            options={[
              ["recent", "Mais recentes"],
              ["az", "A a Z"],
              ["favs", "Favoritos primeiro"],
            ]}
          />
          <Button
            aria-pressed={onlyFavs}
            onClick={() => setOnlyFavs((v) => !v)}
            className={cn(
              "col-span-2 md:col-span-1",
              onlyFavs && "border-accent text-text",
            )}
          >
            <Heart
              aria-hidden
              className={cn(onlyFavs && "fill-accent text-accent")}
            />
            Favoritos{" "}
            {favs.length > 0 && (
              <span className="font-mono text-text-3">{favs.length}</span>
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-small text-text-3">
        <span aria-live="polite">
          {shown.length} de {items.length} templates
        </span>
        {favs.length > 0 && (
          <Badge tone="warning">Favoritos salvos só neste navegador</Badge>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={<SearchX />}
          title={
            onlyFavs && favs.length === 0
              ? "Nenhum favorito ainda"
              : "Nada encontrado"
          }
          action={
            <Button variant="primary" onClick={reset}>
              Limpar filtros
            </Button>
          }
        >
          {onlyFavs && favs.length === 0
            ? "Toque no coração de um template para guardá-lo aqui."
            : "Tente outra palavra ou remova algum filtro."}
        </EmptyState>
      ) : (
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))]">
          {shown.map((t) => (
            <TemplateCard
              key={t.slug}
              t={t}
              fav={isFav(t.slug)}
              onFav={() => toggle(t.slug)}
              categoryName={catName(t.category)}
            />
          ))}
        </div>
      )}

      <p className="text-small text-text-3">
        Mais {backlog} estilos planejados no backlog entram aqui quando tiverem
        documentação e preview reais.{" "}
        <Link
          href="/roadmap"
          className="text-accent underline-offset-4 hover:underline"
        >
          Ver roadmap
        </Link>
      </p>
    </div>
  );
}
