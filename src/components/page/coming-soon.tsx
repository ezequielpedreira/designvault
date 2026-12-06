import Link from "next/link";
import { Clock } from "lucide-react";
import { loadRoadmap } from "@/lib/content/loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "./page-header";
import { STATUS_LABEL } from "@/components/roadmap/labels";

/** Página de módulo futuro: mostra o que vem, vindo do roadmap.json. Nunca uma tela falsa. */
export function ComingSoon({
  title,
  module,
  version,
  intro,
}: {
  title: string;
  module: string;
  version: string;
  intro: string;
}) {
  const rm = loadRoadmap();
  const v = rm.versions.find((x) => x.id === version);
  const feats = v?.features.filter((f) => f.module === module) ?? [];
  return (
    <>
      <PageHeader
        title={title}
        aside={
          <Badge tone="accent">
            <Clock className="size-3.5" aria-hidden />
            Chega na {version.toUpperCase()}
          </Badge>
        }
      >
        {intro}
      </PageHeader>
      <section className="rounded-card border border-border bg-surface p-6">
        <h2 className="text-h3 font-semibold">O que este módulo vai ter</h2>
        <p className="mt-1 text-small text-text-3">
          Lista tirada do roadmap do produto
          {v ? ` (${v.id.toUpperCase()} — ${v.title})` : ""}.
        </p>
        <ul className="mt-5 grid gap-2">
          {feats.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between gap-4 border-t border-border pt-2"
            >
              <span>{f.title}</span>
              <Badge tone="outline">{STATUS_LABEL[f.status]}</Badge>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-6">
          <Link href="/roadmap">Ver o roadmap completo</Link>
        </Button>
      </section>
    </>
  );
}
