"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { SearchIcon } from "@/components/ui/icons";
import { FORMAT_OPTIONS, SORT_OPTIONS } from "@/lib/constants";

export function JournalFilters({ industries }: { industries: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [q, setQ] = useState(searchParams.get("q") ?? "");

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`);
      });
    },
    [pathname, router, searchParams, startTransition]
  );

  useEffect(() => {
    const handle = setTimeout(() => {
      if (q !== (searchParams.get("q") ?? "")) updateParam("q", q);
    }, 300);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="企業名で検索"
          className="pl-9"
          aria-label="企業名で検索"
        />
      </div>
      <Select
        defaultValue={searchParams.get("industry") ?? ""}
        onChange={(e) => updateParam("industry", e.target.value)}
        className="sm:w-40"
        aria-label="業界で絞り込み"
      >
        <option value="">すべての業界</option>
        {industries.map((i) => (
          <option key={i} value={i}>
            {i}
          </option>
        ))}
      </Select>
      <Select
        defaultValue={searchParams.get("format") ?? ""}
        onChange={(e) => updateParam("format", e.target.value)}
        className="sm:w-36"
        aria-label="開催形式で絞り込み"
      >
        <option value="">すべての形式</option>
        {FORMAT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
      <Select
        defaultValue={searchParams.get("sort") ?? "event_date_desc"}
        onChange={(e) => updateParam("sort", e.target.value)}
        className="sm:w-48"
        aria-label="並び替え"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
