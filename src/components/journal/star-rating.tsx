"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      strokeWidth={1.5}
      className={cn(
        "transition-colors",
        filled ? "fill-star stroke-star" : "fill-none stroke-text-muted",
        className
      )}
    >
      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.9l-5.2 2.6.99-5.79-4.21-4.1 5.82-.85L10 1.5z" />
    </svg>
  );
}

/** フォーム内で使う、クリックで選択する星評価。hidden input で FormData に値を渡す */
export function RatingInput({
  name,
  label,
  defaultValue = 0,
}: {
  name: string;
  label: string;
  defaultValue?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  const display = hover || value;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-text-primary">{label}</span>
        <span className="text-xs text-text-muted tabular-nums">
          {value > 0 ? `${value} / 5` : "未評価"}
        </span>
      </div>
      <input type="hidden" name={name} value={value || ""} />
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHover(star)}
            onClick={() => setValue((prev) => (prev === star ? 0 : star))}
            className="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={`${label} ${star}`}
          >
            <StarIcon filled={star <= display} className="h-6 w-6" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** 詳細画面・カードで使う読み取り専用の星表示 */
export function StarDisplay({
  value,
  size = "sm",
}: {
  value: number | null | undefined;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={(value ?? 0) >= star} className={dim} />
      ))}
    </div>
  );
}
