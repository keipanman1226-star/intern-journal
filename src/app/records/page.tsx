"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRecords } from "@/hooks/useRecords";
import { RecordCard } from "@/components/records/RecordCard";
import {
  RecordFilters,
  type RecordFilterState,
} from "@/components/records/RecordFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { sortRecords } from "@/lib/utils";

const DEFAULT_FILTERS: RecordFilterState = {
  search: "",
  industry: "all",
  eventFormat: "all",
  eventMode: "all",
  sort: "eventDate_desc",
};

export default function RecordsListPage() {
  const { records } = useRecords();
  const [filters, setFilters] = useState<RecordFilterState>(DEFAULT_FILTERS);

  const industryOptions = useMemo(
    () =>
      Array.from(new Set(records.map((r) => r.industry).filter(Boolean))).sort(
        (a, b) => a.localeCompare(b, "ja")
      ),
    [records]
  );

  const filtered = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase();
    const result = records.filter((record) => {
      if (
        filters.industry !== "all" &&
        record.industry !== filters.industry
      )
        return false;
      if (
        filters.eventFormat !== "all" &&
        record.eventFormat !== filters.eventFormat
      )
        return false;
      if (filters.eventMode !== "all" && record.eventMode !== filters.eventMode)
        return false;
      if (!keyword) return true;
      const haystack = [
        record.companyName,
        record.industry,
        record.content,
        record.learnings,
        record.impression,
        record.memo,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(keyword);
    });
    return sortRecords(result, filters.sort);
  }, [records, filters]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">記録一覧</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {records.length} 件の記録
          </p>
        </div>
        <Link href="/records/new">
          <Button variant="primary">記録を作成</Button>
        </Link>
      </div>

      {records.length === 0 ? (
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
        <>
          <RecordFilters
            filters={filters}
            industryOptions={industryOptions}
            onChange={setFilters}
          />
          {filtered.length === 0 ? (
            <EmptyState
              title="条件に一致する記録がありません"
              description="検索条件やフィルターを変更してみてください。"
            />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filtered.map((record) => (
                <RecordCard key={record.id} record={record} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
