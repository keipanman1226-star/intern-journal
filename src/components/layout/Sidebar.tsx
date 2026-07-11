"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "ダッシュボード" },
  { href: "/records", label: "記録一覧" },
  { href: "/records/new", label: "新規作成" },
  { href: "/analysis", label: "分析" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface-muted/40 md:flex">
      <div className="px-5 pt-6 pb-4">
        <span className="text-base font-semibold tracking-tight">
          Intern Journal
        </span>
        <p className="mt-0.5 text-xs text-muted-foreground">
          インターン・説明会の記録
        </p>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive(pathname, item.href)
                ? "bg-accent/10 text-accent"
                : "text-foreground hover:bg-surface-muted"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border px-3 py-4">
        <ThemeToggle />
      </div>
    </aside>
  );
}
