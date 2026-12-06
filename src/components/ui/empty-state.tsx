import * as React from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon,
  title,
  children,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid justify-items-center gap-3 rounded-card border border-dashed border-border px-6 py-14 text-center",
        className,
      )}
    >
      {icon && <span className="text-text-3 [&_svg]:size-5">{icon}</span>}
      <h3 className="text-h3 font-semibold">{title}</h3>
      {children && <p className="max-w-md text-text-2">{children}</p>}
      {action}
    </div>
  );
}
