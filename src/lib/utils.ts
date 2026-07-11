import type { InternshipRecord, SortKey } from "./types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

export function formatDateShort(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatDateTime(isoStr: string): string {
  if (!isoStr) return "";
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return isoStr;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export function uniqueCompanyCount(records: InternshipRecord[]): number {
  return new Set(records.map((r) => r.companyName.trim().toLowerCase())).size;
}

export function sortRecords(
  records: InternshipRecord[],
  sortKey: SortKey
): InternshipRecord[] {
  const sorted = [...records];
  switch (sortKey) {
    case "eventDate_desc":
      return sorted.sort((a, b) => b.eventDate.localeCompare(a.eventDate));
    case "eventDate_asc":
      return sorted.sort((a, b) => a.eventDate.localeCompare(b.eventDate));
    case "createdAt_desc":
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "createdAt_asc":
      return sorted.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    case "interest_desc":
      return sorted.sort((a, b) => b.ratings.interest - a.ratings.interest);
    case "interest_asc":
      return sorted.sort((a, b) => a.ratings.interest - b.ratings.interest);
    case "companyName_asc":
      return sorted.sort((a, b) =>
        a.companyName.localeCompare(b.companyName, "ja")
      );
    default:
      return sorted;
  }
}
