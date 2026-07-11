// 開催形式（何のイベントだったか）
export type EventFormat = "internship" | "briefing" | "seminar" | "other";

// 開催場所（オンライン・対面）
export type EventMode = "online" | "onsite" | "hybrid";

// 5段階評価
export type Rating = 1 | 2 | 3 | 4 | 5;

export interface EvaluationRatings {
  interest: Rating; // 志望度
  culture: Rating; // 社風
  jobContent: Rating; // 業務内容
  growth: Rating; // 成長環境
}

export interface InternshipRecord {
  id: string;
  companyName: string; // 企業名
  industry: string; // 業界
  eventDate: string; // 開催日 "YYYY-MM-DD"
  eventFormat: EventFormat;
  eventMode: EventMode;
  content: string; // 実施内容
  learnings: string; // 学んだこと
  impression: string; // 印象に残ったこと
  ratings: EvaluationRatings;
  memo: string; // 自由メモ
  createdAt: string; // ISO日時
  updatedAt: string; // ISO日時
}

export type InternshipRecordInput = Omit<
  InternshipRecord,
  "id" | "createdAt" | "updatedAt"
>;

export type ThemeMode = "light" | "dark" | "system";

export interface AppSettings {
  theme: ThemeMode;
}

export type SortKey =
  | "eventDate_desc"
  | "eventDate_asc"
  | "createdAt_desc"
  | "createdAt_asc"
  | "interest_desc"
  | "interest_asc"
  | "companyName_asc";
