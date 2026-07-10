import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  unit,
  className,
}: {
  label: string;
  value: string;
  unit?: string;
  className?: string;
}) {
  return (
    <Card className={cn("p-5", className)}>
      <p className="text-xs font-medium text-text-secondary">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tabular-nums text-text-primary">
          {value}
        </span>
        {unit && (
          <span className="text-sm font-medium text-text-muted">{unit}</span>
        )}
      </p>
    </Card>
  );
}
