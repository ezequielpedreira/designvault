"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV, NAV_FOOTER, type NavItem } from "./nav";

function Item({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate?: () => void;
}) {
  const path = usePathname();
  const active = path === item.href || path.startsWith(item.href + "/");
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-9 items-center gap-3 rounded-control px-3 text-[14px] text-text-2 transition-colors duration-[120ms] hover:bg-surface-2 hover:text-text",
        active && "bg-accent-soft text-text [&_svg]:text-accent",
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="flex-1 truncate">{item.label}</span>
      {item.soon && (
        <span
          className="rounded-chip border border-border px-1.5 font-mono text-[11px] text-text-3"
          title={`Chega na ${item.soon}`}
        >
          {item.soon}
        </span>
      )}
    </Link>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col gap-6 p-3">
      <Link
        href="/explore"
        onClick={onNavigate}
        className="flex h-10 items-center gap-2 px-3 font-semibold tracking-tight"
      >
        <span
          aria-hidden
          className="grid size-6 place-items-center rounded-[6px] bg-primary text-[12px] font-bold text-primary-fg"
        >
          D
        </span>
        DesignVault
      </Link>
      <nav aria-label="Principal" className="grid gap-0.5">
        {NAV.map((i) => (
          <Item key={i.href} item={i} onNavigate={onNavigate} />
        ))}
      </nav>
      <nav
        aria-label="Rodapé"
        className="mt-auto grid gap-0.5 border-t border-border pt-3"
      >
        {NAV_FOOTER.map((i) => (
          <Item key={i.href} item={i} onNavigate={onNavigate} />
        ))}
      </nav>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-60 shrink-0 border-r border-border bg-bg lg:block">
      <SidebarContent />
    </aside>
  );
}
