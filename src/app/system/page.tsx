import { Download, Heart, Inbox, Plus } from "lucide-react";
import { PageHeader } from "@/components/page/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { CodeBlock } from "@/components/ui/code-block";
import { ColorSwatch } from "@/components/ui/color-swatch";
import { CopyButton } from "@/components/ui/copy-button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { SystemTabs } from "./system-tabs";

export const metadata = { title: "Sistema de design" };

// Espelho da tabela de cores do DESIGN.md (tema escuro / claro).
const COLORS: [string, string, string][] = [
  ["bg", "#0D0D0F", "#FAFAFA"],
  ["surface", "#18181B", "#FFFFFF"],
  ["surface-2", "#1F1F23", "#F4F4F5"],
  ["border", "#27272A", "#E4E4E7"],
  ["text", "#FAFAFA", "#09090B"],
  ["text-2", "#A1A1AA", "#52525B"],
  ["primary", "#7C3AED", "#7C3AED"],
  ["accent", "#A78BFA", "#6D28D9"],
  ["success", "#22C55E", "#15803D"],
  ["warning", "#F59E0B", "#B45309"],
  ["danger", "#EF4444", "#B91C1C"],
];

const TYPE = [
  ["display", "text-display font-semibold", "48 / 1.05 / 600"],
  ["h1", "text-h1 font-semibold", "32 / 1.1 / 600"],
  ["h2", "text-h2 font-semibold", "24 / 1.2 / 600"],
  ["h3", "text-h3 font-semibold", "18 / 1.3 / 600"],
  ["body", "text-body", "15 / 1.55 / 400"],
  ["small", "text-small text-text-2", "13 / 1.45 / 400"],
  ["mono", "font-mono text-small", "13 / 1.6 / 400"],
];

const CSS_SAMPLE = `:root {
  --bg: #0d0d0f;
  --surface: #18181b;
  --border: #27272a;
  --text: #fafafa;
  --primary: #7c3aed;
}`;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 border-t border-border py-10">
      <h2 className="text-h2 font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function SystemPage() {
  return (
    <>
      <PageHeader title="Sistema de design">
        Os tokens e componentes base da plataforma, ao vivo. A fonte de verdade
        é o DESIGN.md na raiz do repositório.
      </PageHeader>

      <Section title="Cores">
        <div className="grid gap-x-6 gap-y-2 [grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))]">
          {COLORS.map(([n, d, l]) => (
            <div key={n} className="grid gap-1">
              <ColorSwatch name={`${n} · escuro`} value={d} />
              <ColorSwatch name={`${n} · claro`} value={l} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tipografia">
        <ul className="grid gap-4">
          {TYPE.map(([n, cls, spec]) => (
            <li
              key={n}
              className="grid items-baseline gap-2 md:grid-cols-[120px_1fr_160px]"
            >
              <span className="font-mono text-small text-text-3">{n}</span>
              <span className={cls}>
                Estilo que o agente consegue reproduzir
              </span>
              <span className="font-mono text-small text-text-3">{spec}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Botões">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">
            <Plus aria-hidden />
            Novo projeto
          </Button>
          <Button>Secundário</Button>
          <Button variant="ghost">Fantasma</Button>
          <Button variant="danger">Excluir</Button>
          <Button size="sm">Pequeno</Button>
          <Button size="lg" variant="primary">
            Grande
          </Button>
          <Button size="icon" aria-label="Favoritar">
            <Heart aria-hidden />
          </Button>
          <Button disabled>Desabilitado</Button>
          <CopyButton
            text="Prompt de exemplo copiado do sistema de design."
            label="Copy Prompt"
          />
        </div>
      </Section>

      <Section title="Badges e atalhos">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Neutro</Badge>
          <Badge tone="accent">Selecionado</Badge>
          <Badge tone="success">Released</Badge>
          <Badge tone="warning">Salvo só neste navegador</Badge>
          <Badge tone="outline">Backlog</Badge>
          <span className="ml-2 inline-flex items-center gap-1 text-small text-text-2">
            Buscar <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </div>
      </Section>

      <Section title="Campos">
        <div className="grid max-w-md gap-2">
          <label htmlFor="demo-input" className="text-small text-text-2">
            Nome do projeto
          </label>
          <Input
            id="demo-input"
            placeholder="Ex.: painel financeiro da barbearia"
          />
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))]">
          <Card>
            <div className="aspect-[16/10] rounded-t-card border-b border-border bg-surface-2" />
            <CardBody>
              <CardTitle>Card de template</CardTitle>
              <p className="text-small text-text-2">
                Preview 16:10 no topo, título, descrição curta, tags e ações.
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="primary">
                  View Demo
                </Button>
                <Button size="sm">
                  <Download aria-hidden />
                  DESIGN.md
                </Button>
              </div>
            </CardBody>
          </Card>
          <Card>
            <div className="aspect-[16/10] p-5">
              <Skeleton className="h-full w-full" />
            </div>
            <CardBody>
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section title="Abas">
        <SystemTabs />
      </Section>

      <Section title="Código">
        <CodeBlock filename="theme.css" code={CSS_SAMPLE} />
      </Section>

      <Section title="Estado vazio">
        <EmptyState
          icon={<Inbox />}
          title="Nenhum favorito ainda"
          action={<Button variant="primary">Explorar templates</Button>}
        >
          Favorite um template no Explore para ele aparecer aqui.
        </EmptyState>
      </Section>
    </>
  );
}
