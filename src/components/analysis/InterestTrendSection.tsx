"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useIsDarkMode } from "@/hooks/useIsDarkMode";
import { getChartTones } from "@/lib/chartColors";
import { getInterestTrend } from "@/lib/analysis";
import { formatDateShort } from "@/lib/utils";
import type { InternshipRecord } from "@/lib/types";

// globals.cssの--accentと同じ値(CSS変数はrecharts側で直接使えないため複製)
const ACCENT_LIGHT = "#2383e2";
const ACCENT_DARK = "#4dabf7";

interface TrendTooltipPoint {
  companyName: string;
  eventDate: string;
  interest: number;
}

export function InterestTrendSection({
  records,
}: {
  records: InternshipRecord[];
}) {
  const isDark = useIsDarkMode();
  const tones = getChartTones(isDark);
  const accent = isDark ? ACCENT_DARK : ACCENT_LIGHT;

  const trend = getInterestTrend(records);

  if (trend.length < 2) {
    return (
      <EmptyState
        title="推移を見るには2件以上の記録が必要です"
        description="開催日を入力した記録が増えると、志望度の変化を折れ線グラフで確認できます。"
      />
    );
  }

  return (
    <Card className="px-4 py-5">
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={trend}
            margin={{ top: 8, right: 16, bottom: 0, left: -16 }}
          >
            <CartesianGrid stroke={tones.grid} vertical={false} />
            <XAxis
              dataKey="eventDate"
              tickFormatter={(value: string) => formatDateShort(value)}
              tick={{ fill: tones.textMuted, fontSize: 11 }}
              stroke={tones.axis}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[1, 5]}
              ticks={[1, 2, 3, 4, 5]}
              tick={{ fill: tones.textMuted, fontSize: 11 }}
              stroke={tones.axis}
              tickLine={false}
              width={24}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload as TrendTooltipPoint;
                return (
                  <div className="rounded-md border border-border bg-surface px-3 py-2 text-xs shadow-sm">
                    <p className="font-medium text-foreground">
                      {point.companyName}
                    </p>
                    <p className="text-muted-foreground">
                      {formatDateShort(point.eventDate)}
                    </p>
                    <p className="mt-1 font-semibold text-foreground">
                      志望度 {point.interest}
                    </p>
                  </div>
                );
              }}
            />
            <Line
              type="monotone"
              dataKey="interest"
              stroke={accent}
              strokeWidth={2}
              dot={{ r: 4, fill: accent, stroke: tones.surface, strokeWidth: 2 }}
              activeDot={{
                r: 5,
                fill: accent,
                stroke: tones.surface,
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
