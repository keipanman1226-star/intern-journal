"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  EVENT_FORMAT_LABELS,
  EVENT_MODE_LABELS,
  SORT_OPTIONS,
} from "@/lib/constants";
import type { EventFormat, EventMode, SortKey } from "@/lib/types";

export interface RecordFilterState {
  search: string;
  industry: string;
  eventFormat: EventFormat | "all";
  eventMode: EventMode | "all";
  sort: SortKey;
}

interface RecordFiltersProps {
  filters: RecordFilterState;
  industryOptions: string[];
  onChange: (filters: RecordFilterState) => void;
}

export function RecordFilters({
  filters,
  industryOptions,
  onChange,
}: RecordFiltersProps) {
  function set<K extends keyof RecordFilterState>(
    key: K,
    value: RecordFilterState[K]
  ) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <Input
        value={filters.search}
        onChange={(e) => set("search", e.target.value)}
        placeholder="企業名・キーワードで検索"
        className="sm:max-w-xs"
      />
      <Select
        value={filters.industry}
        onChange={(e) => set("industry", e.target.value)}
        className="sm:w-44"
      >
        <option value="all">業界: すべて</option>
        {industryOptions.map((industry) => (
          <option key={industry} value={industry}>
            {industry}
          </option>
        ))}
      </Select>
      <Select
        value={filters.eventFormat}
        onChange={(e) =>
          set("eventFormat", e.target.value as RecordFilterState["eventFormat"])
        }
        className="sm:w-44"
      >
        <option value="all">開催形式: すべて</option>
        {Object.entries(EVENT_FORMAT_LABELS).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </Select>
      <Select
        value={filters.eventMode}
        onChange={(e) =>
          set("eventMode", e.target.value as RecordFilterState["eventMode"])
        }
        className="sm:w-40"
      >
        <option value="all">形態: すべて</option>
        {Object.entries(EVENT_MODE_LABELS).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </Select>
      <Select
        value={filters.sort}
        onChange={(e) => set("sort", e.target.value as SortKey)}
        className="sm:w-48 sm:ml-auto"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
