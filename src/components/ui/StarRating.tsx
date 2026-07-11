"use client";

import { cn } from "@/lib/utils";
import type { Rating } from "@/lib/types";

interface StarRatingProps {
  value: Rating;
  onChange?: (value: Rating) => void;
  readOnly?: boolean;
  size?: "sm" | "md";
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      className="h-full w-full"
    >
      <path d="M10 1.5l2.59 5.25 5.79.84-4.19 4.08.99 5.77L10 14.77l-5.18 2.67.99-5.77L1.62 7.59l5.79-.84L10 1.5z" />
    </svg>
  );
}

export function StarRating({
  value,
  onChange,
  readOnly = false,
  size = "md",
}: StarRatingProps) {
  const sizeClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className={cn("flex items-center", readOnly ? "gap-1" : "-mx-2")}>
      {([1, 2, 3, 4, 5] as Rating[]).map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => onChange?.(star)}
          className={cn(
            "flex items-center justify-center text-accent transition-transform",
            !readOnly && "cursor-pointer p-2 hover:scale-110 active:scale-95",
            readOnly && "cursor-default"
          )}
          aria-label={`${star}点`}
        >
          <span className={sizeClass}>
            <StarIcon filled={star <= value} />
          </span>
        </button>
      ))}
    </div>
  );
}
