"use client";

import Link from "next/link";
import { useRecords } from "@/hooks/useRecords";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecordCard } from "@/components/records/RecordCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { average, sortRecords, uniqueCompanyCount } from "@/lib/utils";

export default function DashboardPage() {
  const { records } = useRecords();

  const companyCount = uniqueCompanyCount(records);
  const internshipCount = records.filter(
    (r) => r.eventFormat === "internship"
  ).length;
  const averageInterest = average(records.map((r) => r.ratings.interest));
  const recent = sortRecords(records, "createdAt_desc").slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            ダッシュボード
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            これまでの参加状況をひと目で振り返れます
          </p>
        </div>
        <Link href="/records/new">
          <Button variant="primary">記録を作成</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="参加企業数" value={`${companyCount} 社`} />
        <StatCard
          label="インターン参加回数"
          value={`${internshipCount} 回`}
          hint="開催形式が「インターンシップ」の記録数"
        />
        <StatCard
          label="平均志望度"
          value={records.length > 0 ? `${averageInterest.toFixed(1)} / 5` : "-"}
        />
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            最近追加した記録
          </h2>
          {records.length > 0 && (
            <Link
              href="/records"
              className="text-sm text-accent hover:underline"
            >
              すべて見る
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <EmptyState
            title="まだ記録がありません"
            description="インターンや企業説明会に参加したら、記録を作成して振り返りに活用しましょう。"
            action={
              <Link href="/records/new">
                <Button variant="primary">最初の記録を作成</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recent.map((record) => (
              <RecordCard key={record.id} record={record} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
