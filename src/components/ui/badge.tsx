import { cn } from "@/lib/utils";
import { FORMAT_LABEL } from "@/lib/constants";
import type { EventFormat } from "@/types/database";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        className
      )}
      {...props}
    />
  );
}

export function FormatBadge({ format }: { format: EventFormat }) {
  const isOnline = format === "online";
  return (
    <Badge
      className={
        isOnline
          ? "bg-online-soft text-online"
          : "bg-offline-soft text-offline"
      }
    >
      {FORMAT_LABEL[format]}
    </Badge>
  );
}
