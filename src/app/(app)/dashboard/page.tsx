"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { JournalCard } from "@/components/journal/journal-card";
import { ButtonLink } from "@/components/ui/button";
import { PlusIcon } from "@/components/ui/icons";
import { average } from "@/lib/utils";
import type { JournalWithCompany } from "@/types/database";

export default function DashboardPage() {
  const { user } = useAuth();
  const [list, setList] = useState<JournalWithCompany[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    supabase
      .from("journals")
      .select("*, company:companies(id, name, industry)")
      .eq("user_id", user.id)
      .order("event_date", { ascending: false })
      .then(({ data }) => {
        setList((data ?? []) as unknown as JournalWithCompany[]);
        setLoading(false);
      });
  }, [user]);

  const companyCount = new Set(list.map((j) => j.company_id)).size;
  const journalCount = list.length;
  const avgAspiration = average(list.map((j) => j.aspiration_level));

  const recent = [...list]
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">
            ダッシュボード
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            就活の記録をひと目で確認できます
          </p>
        </div>
        <ButtonLink href="/journals/new">
          <PlusIcon className="h-4 w-4" />
          記録を追加
        </ButtonLink>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard label="参加企業数" value={`${companyCount}`} unit="社" />
        <KpiCard
          label="インターン参加回数"
          value={`${journalCount}`}
          unit="回"
        />
        <KpiCard
          label="平均志望度"
          value={avgAspiration !== null ? avgAspiration.toFixed(1) : "―"}
          unit={avgAspiration !== null ? "/ 5" : undefined}
        />
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">
            最近追加した記録
          </h2>
          {journalCount > 0 && (
            <Link
              href="/journals"
              className="text-xs font-medium text-accent hover:underline"
            >
              すべて見る
            </Link>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-text-muted">読み込み中...</p>
        ) : recent.length === 0 ? (
          <Card className="flex flex-col items-center justify-center gap-3 py-14 text-center">
            <p className="max-w-xs text-sm text-text-secondary">
              まだ記録がありません。最初のインターン・説明会の記録を追加しましょう。
            </p>
            <ButtonLink href="/journals/new" size="sm">
              <PlusIcon className="h-4 w-4" />
              記録を追加
            </ButtonLink>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((j) => (
              <JournalCard key={j.id} journal={j} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
