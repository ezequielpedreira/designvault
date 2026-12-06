"use client";
import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button, type ButtonProps } from "./button";

type Props = Omit<ButtonProps, "onClick"> & {
  text: string;
  label?: string;
  copiedLabel?: string;
};

export function CopyButton({
  text,
  label = "Copiar",
  copiedLabel = "Copiado",
  ...props
}: Props) {
  const [state, setState] = React.useState<"idle" | "copied" | "error">("idle");
  React.useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <Button onClick={copy} {...props}>
        {state === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
        {state === "copied"
          ? copiedLabel
          : state === "error"
            ? "Não deu para copiar"
            : label}
      </Button>
      <span className="sr-only" aria-live="polite">
        {state === "copied"
          ? copiedLabel
          : state === "error"
            ? "Não foi possível copiar"
            : ""}
      </span>
    </>
  );
}
