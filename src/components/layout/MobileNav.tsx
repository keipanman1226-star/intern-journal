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

export function MobileNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 flex flex-col gap-2 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center justify-between">
        <span className="text-base font-semibold tracking-tight">
          Intern Journal
        </span>
        <ThemeToggle />
      </div>
      <nav className="flex gap-1 overflow-x-auto">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              isActive(pathname, item.href)
                ? "bg-accent/10 text-accent"
                : "text-muted-foreground hover:bg-surface-muted"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
