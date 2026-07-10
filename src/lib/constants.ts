import type { EventFormat } from "@/types/database";

export const FORMAT_OPTIONS: { value: EventFormat; label: string }[] = [
  { value: "online", label: "オンライン" },
  { value: "offline", label: "対面" },
];

export const FORMAT_LABEL: Record<EventFormat, string> = {
  online: "オンライン",
  offline: "対面",
};

/** 業界の入力候補(datalist)。自由入力も可能 */
export const INDUSTRY_SUGGESTIONS = [
  "IT・Web",
  "メーカー",
  "商社",
  "金融",
  "コンサルティング",
  "広告・マスコミ",
  "小売・流通",
  "人材",
  "インフラ",
  "官公庁・公社",
  "その他",
];

export const RATING_FIELDS = [
  { key: "aspirationLevel", label: "志望度" },
  { key: "cultureLevel", label: "社風" },
  { key: "jobInterestLevel", label: "業務内容" },
  { key: "growthEnvLevel", label: "成長環境" },
] as const;

/** 詳細画面の表示用(DBのカラム名 = snake_case) */
export const RATING_DISPLAY_FIELDS = [
  { key: "aspiration_level", label: "志望度" },
  { key: "culture_level", label: "社風" },
  { key: "job_interest_level", label: "業務内容" },
  { key: "growth_env_level", label: "成長環境" },
] as const;

export type SortKey = "event_date_desc" | "event_date_asc" | "aspiration_desc" | "aspiration_asc";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "event_date_desc", label: "開催日が新しい順" },
  { value: "event_date_asc", label: "開催日が古い順" },
  { value: "aspiration_desc", label: "志望度が高い順" },
  { value: "aspiration_asc", label: "志望度が低い順" },
];
