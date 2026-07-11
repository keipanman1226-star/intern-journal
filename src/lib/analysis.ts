import type { EvaluationRatings, InternshipRecord } from "./types";
import { average } from "./utils";

export interface CompanyAggregate {
  companyName: string;
  count: number;
  averages: Record<keyof EvaluationRatings, number>;
}

export function getCompanyAggregates(
  records: InternshipRecord[]
): CompanyAggregate[] {
  const byCompany = new Map<string, InternshipRecord[]>();
  for (const record of records) {
    const key = record.companyName.trim();
    if (!key) continue;
    const list = byCompany.get(key) ?? [];
    list.push(record);
    byCompany.set(key, list);
  }

  return Array.from(byCompany.entries())
    .map(([companyName, list]) => ({
      companyName,
      count: list.length,
      averages: {
        interest: average(list.map((r) => r.ratings.interest)),
        culture: average(list.map((r) => r.ratings.culture)),
        jobContent: average(list.map((r) => r.ratings.jobContent)),
        growth: average(list.map((r) => r.ratings.growth)),
      },
    }))
    .sort((a, b) => b.averages.interest - a.averages.interest);
}

export interface InterestTrendPoint {
  recordId: string;
  companyName: string;
  eventDate: string;
  interest: number;
}

export function getInterestTrend(
  records: InternshipRecord[]
): InterestTrendPoint[] {
  return [...records]
    .filter((r) => r.eventDate)
    .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
    .map((r) => ({
      recordId: r.id,
      companyName: r.companyName,
      eventDate: r.eventDate,
      interest: r.ratings.interest,
    }));
}
