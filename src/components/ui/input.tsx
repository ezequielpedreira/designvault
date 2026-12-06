import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-control border border-border-strong bg-surface-2 px-3 text-[15px] text-text placeholder:text-text-3 transition-colors focus-visible:border-accent",
        className,
      )}
      {...props}
    />
  );
}
