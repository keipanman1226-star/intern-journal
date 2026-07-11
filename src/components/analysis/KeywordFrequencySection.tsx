"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useIsDarkMode } from "@/hooks/useIsDarkMode";
import { getChartTones } from "@/lib/chartColors";
import { extractKeywords } from "@/lib/keywords";
import type { InternshipRecord } from "@/lib/types";

// globals.cssの--accentと同じ値(CSS変数はrecharts側で直接使えないため複製)
const ACCENT_LIGHT = "#2383e2";
const ACCENT_DARK = "#4dabf7";

export function KeywordFrequencySection({
  records,
}: {
  records: InternshipRecord[];
}) {
  const isDark = useIsDarkMode();
  const tones = getChartTones(isDark);
  const accent = isDark ? ACCENT_DARK : ACCENT_LIGHT;

  const texts = records.flatMap((r) => [r.learnings, r.impression]);
  const keywords = extractKeywords(texts, 15);

  if (keywords.length === 0) {
    return (
      <EmptyState
        title="キーワードを抽出できる記録がありません"
        description="「学んだこと」「印象に残ったこと」を記入すると、よく使われている言葉を集計します。"
      />
    );
  }

  // 横棒グラフは配列の先頭が下に描画されるため、頻度の高い語を上にするため反転する
  const chartData = [...keywords].reverse();

  return (
    <Card className="px-4 py-5">
      <div
        style={{ height: Math.max(chartData.length * 32, 200) }}
        className="w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 4, right: 24, bottom: 4, left: 8 }}
            barCategoryGap={4}
          >
            <CartesianGrid stroke={tones.grid} horizontal={false} />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fill: tones.textMuted, fontSize: 11 }}
              stroke={tones.axis}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="word"
              tick={{ fill: tones.textSecondary, fontSize: 12 }}
              stroke={tones.axis}
              tickLine={false}
              width={96}
            />
            <Tooltip
              cursor={{ fill: tones.grid }}
              contentStyle={{
                background: tones.surface,
                border: `1px solid ${tones.grid}`,
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(value) => [`${value}回`, "出現回数"]}
            />
            <Bar dataKey="count" fill={accent} radius={[0, 4, 4, 0]} maxBarSize={22} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
