import type { EventFormat, EventMode } from "./types";

export const STORAGE_KEYS = {
  records: "intern-journal:records",
  settings: "intern-journal:settings",
} as const;

export const EVENT_FORMAT_LABELS: Record<EventFormat, string> = {
  internship: "インターンシップ",
  briefing: "企業説明会",
  seminar: "座談会・OB訪問",
  other: "その他",
};

export const EVENT_MODE_LABELS: Record<EventMode, string> = {
  online: "オンライン",
  onsite: "対面",
  hybrid: "ハイブリッド",
};

export const INDUSTRY_OPTIONS = [
  "IT・通信",
  "メーカー",
  "商社",
  "金融",
  "コンサルティング",
  "広告・マスコミ",
  "小売・流通",
  "サービス",
  "医療・福祉",
  "官公庁・公社・団体",
  "その他",
] as const;

export const RATING_FIELDS = [
  { key: "interest", label: "志望度" },
  { key: "culture", label: "社風" },
  { key: "jobContent", label: "業務内容" },
  { key: "growth", label: "成長環境" },
] as const;

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "eventDate_desc", label: "開催日が新しい順" },
  { value: "eventDate_asc", label: "開催日が古い順" },
  { value: "createdAt_desc", label: "追加日が新しい順" },
  { value: "createdAt_asc", label: "追加日が古い順" },
  { value: "interest_desc", label: "志望度が高い順" },
  { value: "interest_asc", label: "志望度が低い順" },
  { value: "companyName_asc", label: "企業名順" },
];
