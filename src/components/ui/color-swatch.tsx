"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function ColorSwatch({
  name,
  value,
  className,
}: {
  name: string;
  value: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        } catch {}
      }}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-control p-1 text-left hover:bg-surface-2",
        className,
      )}
      aria-label={`${name} ${value}, copiar hex`}
    >
      <span
        className="size-10 shrink-0 rounded-control border border-border"
        style={{ background: value }}
      />
      <span className="grid">
        <span className="text-small text-text">{name}</span>
        <span className="font-mono text-small text-text-3" aria-live="polite">
          {copied ? "copiado" : value.toUpperCase()}
        </span>
      </span>
    </button>
  );
}
