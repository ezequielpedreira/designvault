"use client";
import * as React from "react";
import {
  ExternalLink,
  Laptop,
  Monitor,
  Moon,
  RotateCw,
  Smartphone,
  Sun,
  Tablet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VARIANT_LABEL } from "@/lib/content/labels";
import { cn } from "@/lib/utils";

type Variant = { variant: string; path: string };
const SIZES = [
  { id: "desktop", label: "Desktop", w: "100%", icon: Monitor },
  { id: "laptop", label: "Notebook", w: "1024px", icon: Laptop },
  { id: "tablet", label: "Tablet", w: "820px", icon: Tablet },
  { id: "mobile", label: "Mobile", w: "390px", icon: Smartphone },
] as const;

/** Preview isolado: iframe com sandbox sem allow-same-origin, carregado só quando a aba abre. */
export function PreviewFrame({
  name,
  previews,
  theme,
  height = 720,
}: {
  name: string;
  previews: Variant[];
  theme: "light" | "dark" | "both";
  height?: number;
}) {
  const [variant, setVariant] = React.useState(previews[0]?.variant);
  const [size, setSize] =
    React.useState<(typeof SIZES)[number]["id"]>("desktop");
  const [mode, setMode] = React.useState<"light" | "dark">(
    theme === "dark" ? "dark" : "light",
  );
  const [key, setKey] = React.useState(0);
  const [loaded, setLoaded] = React.useState(false);
  const current = previews.find((p) => p.variant === variant) ?? previews[0];
  const src = `${current.path}${theme === "both" ? `?theme=${mode}` : ""}`;
  const w = SIZES.find((s) => s.id === size)!.w;
  // No modo Desktop, se a área for estreita, o site é renderizado a 1280 px e reduzido para caber (visão real de desktop).
  const box = React.useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = React.useState(0);
  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scale = size === "desktop" && boxW > 0 && boxW < 1200 ? boxW / 1280 : 1;

  const seg = (on: boolean) =>
    cn(
      "inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-small",
      on ? "bg-surface-2 text-text" : "text-text-2 hover:text-text",
    );

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {previews.length > 1 && (
          <div
            role="group"
            aria-label="Variante"
            className="inline-flex rounded-control border border-border p-0.5"
          >
            {previews.map((p) => (
              <button
                key={p.variant}
                className={seg(p.variant === current.variant)}
                aria-pressed={p.variant === current.variant}
                onClick={() => (setVariant(p.variant), setLoaded(false))}
              >
                {VARIANT_LABEL[p.variant] ?? p.variant}
              </button>
            ))}
          </div>
        )}
        <div
          role="group"
          aria-label="Tamanho da tela"
          className="inline-flex rounded-control border border-border p-0.5"
        >
          {SIZES.map((s) => (
            <button
              key={s.id}
              className={seg(size === s.id)}
              aria-pressed={size === s.id}
              onClick={() => setSize(s.id)}
              title={s.label}
            >
              <s.icon className="size-4" aria-hidden />
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>
        {theme === "both" && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => (
              setMode((m) => (m === "light" ? "dark" : "light")),
              setLoaded(false)
            )}
            aria-label={`Mudar o preview para tema ${mode === "light" ? "escuro" : "claro"}`}
          >
            {mode === "light" ? <Moon aria-hidden /> : <Sun aria-hidden />}
            {mode === "light" ? "Escuro" : "Claro"}
          </Button>
        )}
        <div className="ml-auto flex gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => (setKey((k) => k + 1), setLoaded(false))}
            aria-label="Recarregar preview"
          >
            <RotateCw aria-hidden />
          </Button>
          <Button size="sm" asChild>
            <a href={src} target="_blank" rel="noopener">
              <ExternalLink aria-hidden />
              Tela cheia
            </a>
          </Button>
        </div>
      </div>
      <div
        ref={box}
        className="overflow-x-auto rounded-card border border-border bg-surface-2 p-2"
      >
        <div
          className="relative mx-auto overflow-hidden transition-[width] duration-[320ms] ease-out-soft"
          style={{
            width: w,
            maxWidth: "100%",
            height,
            minWidth:
              size === "desktop" ? undefined : Math.min(390, parseInt(w)),
          }}
        >
          {!loaded && <Skeleton className="absolute inset-0 rounded-control" />}
          <iframe
            key={`${src}-${key}`}
            src={src}
            title={`Preview do template ${name} (${VARIANT_LABEL[current.variant] ?? current.variant})`}
            sandbox="allow-scripts"
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className="block rounded-control bg-white"
            style={
              scale < 1
                ? {
                    width: 1280,
                    height: height / scale,
                    transform: `scale(${scale})`,
                    transformOrigin: "0 0",
                  }
                : { width: "100%", height }
            }
          />
        </div>
      </div>
      <p className="text-small text-text-3">
        O preview roda isolado: não acessa cookies nem dados desta página.
      </p>
    </div>
  );
}
