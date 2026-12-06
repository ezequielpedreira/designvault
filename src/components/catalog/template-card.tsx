"use client";
import Link from "next/link";
import { Heart, Play } from "lucide-react";
import type { TemplateSummary } from "@/lib/content/summary";
import { THEME_LABEL } from "@/lib/content/labels";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

export function TemplateCard({
  t,
  fav,
  onFav,
  categoryName,
}: {
  t: TemplateSummary;
  fav: boolean;
  onFav: () => void;
  categoryName: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors duration-[120ms] hover:border-border-strong">
      <Link
        href={`/templates/${t.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-surface-2"
        aria-label={`Abrir ${t.name}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- miniatura estática já otimizada em webp */}
        <img
          src={`/previews/${t.slug}/thumb.webp`}
          alt=""
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-[320ms] ease-out-soft group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-0.5">
            <h3 className="text-h3 font-semibold">
              <Link href={`/templates/${t.slug}`} className="hover:text-accent">
                {t.name}
              </Link>
            </h3>
            <span className="text-small text-text-3">
              {categoryName} · {THEME_LABEL[t.theme]}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="-mr-2 -mt-1 shrink-0"
            onClick={onFav}
            aria-pressed={fav}
            aria-label={
              fav ? `Remover ${t.name} dos favoritos` : `Favoritar ${t.name}`
            }
          >
            <Heart
              aria-hidden
              className={cn(fav && "fill-accent text-accent")}
            />
          </Button>
        </div>
        <p className="line-clamp-2 text-small text-text-2">{t.description}</p>
        <div className="flex items-center gap-1.5" aria-label="Paleta">
          {t.palette.map((c) => (
            <span
              key={c}
              title={c}
              className="size-5 rounded-full border border-border"
              style={{ background: c }}
            />
          ))}
          <span className="ml-auto truncate text-small text-text-3">
            {t.fonts}
          </span>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {t.tags.slice(0, 3).map((tag) => (
            <li key={tag}>
              <Badge tone="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <CopyButton
            text={t.shortPrompt}
            label="Copy Prompt"
            copiedLabel="Prompt copiado"
            size="sm"
            variant="primary"
          />
          <Button asChild size="sm">
            <Link href={`/templates/${t.slug}#preview`}>
              <Play aria-hidden />
              View Demo
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
