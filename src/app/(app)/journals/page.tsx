"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth/auth-provider";
import { JournalCard } from "@/components/journal/journal-card";
import { JournalFilters } from "@/components/journal/journal-filters";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlusIcon } from "@/components/ui/icons";
import type { JournalWithCompany } from "@/types/database";

function JournalsList() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const industry = searchParams.get("industry") ?? "";
  const format = searchParams.get("format") ?? "";
  const sort = searchParams.get("sort") ?? "event_date_desc";

  const [list, setList] = useState<JournalWithCompany[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setLoading(true);

    async function load() {
      const supabase = createClient();

      let query = supabase
        .from("journals")
        .select("*, company:companies!inner(id, name, industry)")
        .eq("user_id", user!.id);

      if (q) query = query.ilike("company.name", `%${q}%`);
      if (industry) query = query.eq("company.industry", industry);
      if (format === "online" || format === "offline") {
        query = query.eq("format", format);
      }

      const [sortColumn, ascending] =
        sort === "aspiration_desc"
          ? (["aspiration_level", false] as const)
          : sort === "aspiration_asc"
            ? (["aspiration_level", true] as const)
            : sort === "event_date_asc"
              ? (["event_date", true] as const)
              : (["event_date", false] as const);

      query = query.order(sortColumn, { ascending, nullsFirst: false });

      const { data: journals } = await query;

      const { data: companyRows } = await supabase
        .from("companies")
        .select("industry")
        .eq("user_id", user!.id)
        .not("industry", "is", null);

      if (cancelled) return;
      setList((journals ?? []) as unknown as JournalWithCompany[]);
      setIndustries(
        Array.from(
          new Set(
            (companyRows ?? [])
              .map((c) => c.industry)
              .filter((v): v is string => Boolean(v))
          )
        ).sort()
      );
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user, q, industry, format, sort]);

  const hasActiveFilter = Boolean(q || industry || format);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">記録一覧</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {loading ? "読み込み中..." : `${list.length}件の記録`}
          </p>
        </div>
        <ButtonLink href="/journals/new">
          <PlusIcon className="h-4 w-4" />
          記録を追加
        </ButtonLink>
      </div>

      <JournalFilters industries={industries} />

      {!loading && list.length === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-3 py-14 text-center">
          <p className="max-w-xs text-sm text-text-secondary">
            {hasActiveFilter
              ? "条件に一致する記録が見つかりませんでした。"
              : "まだ記録がありません。最初のインターン・説明会の記録を追加しましょう。"}
          </p>
          {!hasActiveFilter && (
            <ButtonLink href="/journals/new" size="sm">
              <PlusIcon className="h-4 w-4" />
              記録を追加
            </ButtonLink>
          )}
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((j) => (
            <JournalCard key={j.id} journal={j} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function JournalsPage() {
  return (
    <Suspense fallback={null}>
      <JournalsList />
    </Suspense>
  );
}
