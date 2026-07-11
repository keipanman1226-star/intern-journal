"use client";

import { useState } from "react";
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useIsDarkMode } from "@/hooks/useIsDarkMode";
import { getCategoricalPalette, getChartTones } from "@/lib/chartColors";
import { getCompanyAggregates } from "@/lib/analysis";
import { RATING_FIELDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { InternshipRecord } from "@/lib/types";

const MAX_SELECTED = 6;

export function CompanyComparisonSection({
  records,
}: {
  records: InternshipRecord[];
}) {
  const aggregates = getCompanyAggregates(records);
  const isDark = useIsDarkMode();
  const palette = getCategoricalPalette(isDark);
  const tones = getChartTones(isDark);

  const [selected, setSelected] = useState<string[]>(() =>
    aggregates.slice(0, 3).map((a) => a.companyName)
  );
  const validSelected = selected.filter((name) =>
    aggregates.some((a) => a.companyName === name)
  );

  function toggle(name: string) {
    setSelected((prev) => {
      if (prev.includes(name)) return prev.filter((n) => n !== name);
      if (prev.length >= MAX_SELECTED) return prev;
      return [...prev, name];
    });
  }

  if (aggregates.length < 2) {
    return (
      <EmptyState
        title="比較には2社以上の記録が必要です"
        description="複数の企業を記録すると、評価をレーダーチャートで重ねて比較できます。"
      />
    );
  }

  const chartData = RATING_FIELDS.map((field) => {
    const point: Record<string, string | number> = { axis: field.label };
    for (const name of validSelected) {
      const aggregate = aggregates.find((a) => a.companyName === name);
      point[name] = aggregate ? Number(aggregate.averages[field.key].toFixed(2)) : 0;
    }
    return point;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {aggregates.map((aggregate) => {
          const isSelected = validSelected.includes(aggregate.companyName);
          const disabled = !isSelected && validSelected.length >= MAX_SELECTED;
          return (
            <button
              key={aggregate.companyName}
              type="button"
              disabled={disabled}
              onClick={() => toggle(aggregate.companyName)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                isSelected
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-foreground hover:bg-surface-muted"
              )}
            >
              {aggregate.companyName}
              <span className="ml-1 text-xs text-muted-foreground">
                ({aggregate.count}件)
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        最大{MAX_SELECTED}社まで選択できます(複数記録がある企業は平均値を表示します)
      </p>

      {validSelected.length === 0 ? (
        <EmptyState title="比較する企業を選んでください" />
      ) : (
        <>
          <Card className="px-4 py-5">
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={chartData} outerRadius="70%">
                  <PolarGrid stroke={tones.grid} />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{ fill: tones.textSecondary, fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    domain={[0, 5]}
                    tickCount={6}
                    tick={{ fill: tones.textMuted, fontSize: 11 }}
                    stroke={tones.axis}
                  />
                  {validSelected.map((name, index) => (
                    <Radar
                      key={name}
                      name={name}
                      dataKey={name}
                      stroke={palette[index % palette.length]}
                      fill={palette[index % palette.length]}
                      fillOpacity={0.12}
                      strokeWidth={2}
                    />
                  ))}
                  {validSelected.length > 1 && (
                    <Legend
                      wrapperStyle={{ fontSize: 12, color: tones.textSecondary }}
                    />
                  )}
                  <Tooltip
                    contentStyle={{
                      background: tones.surface,
                      border: `1px solid ${tones.grid}`,
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="overflow-x-auto px-4 py-4">
            <table className="w-full min-w-max text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="py-2 pr-4 font-medium">企業</th>
                  {RATING_FIELDS.map((field) => (
                    <th key={field.key} className="py-2 pr-4 font-medium">
                      {field.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {validSelected.map((name, index) => {
                  const aggregate = aggregates.find(
                    (a) => a.companyName === name
                  );
                  if (!aggregate) return null;
                  return (
                    <tr key={name} className="border-b border-border last:border-0">
                      <td className="py-2 pr-4">
                        <span
                          className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                          style={{
                            backgroundColor: palette[index % palette.length],
                          }}
                        />
                        {name}
                      </td>
                      {RATING_FIELDS.map((field) => (
                        <td key={field.key} className="py-2 pr-4 tabular-nums">
                          {aggregate.averages[field.key].toFixed(1)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </div>
  );
}
