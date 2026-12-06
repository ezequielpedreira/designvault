import * as React from "react";

export function PageHeader({
  title,
  children,
  aside,
}: {
  title: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="grid max-w-2xl gap-3">
        <h1 className="text-[clamp(32px,4.4vw,48px)] font-semibold leading-[1.05]">
          {title}
        </h1>
        {children && <p className="text-[16px] text-text-2">{children}</p>}
      </div>
      {aside}
    </header>
  );
}
