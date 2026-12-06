import * as React from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

export function CodeBlock({
  filename,
  code,
  className,
}: {
  filename: string;
  code: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-card border border-border bg-surface-2",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <span className="truncate font-mono text-small text-text-2">
          {filename}
        </span>
        <CopyButton text={code} variant="ghost" size="sm" />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-small leading-relaxed text-text">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
