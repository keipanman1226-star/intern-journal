"use client";

import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import type { ThemeMode } from "@/lib/types";

const OPTIONS: { value: ThemeMode; label: string; icon: string }[] = [
  { value: "light", label: "ライト", icon: "☀" },
  { value: "dark", label: "ダーク", icon: "☾" },
  { value: "system", label: "システム", icon: "◐" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="inline-flex items-center rounded-md border border-border bg-surface p-0.5">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setTheme(option.value)}
          aria-label={option.label}
          title={option.label}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded text-sm transition-colors cursor-pointer",
            theme === option.value
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}
