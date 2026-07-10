export type EventFormat = "online" | "offline";

export interface Company {
  id: string;
  user_id: string;
  name: string;
  industry: string | null;
  created_at: string;
  updated_at: string;
}

export interface Journal {
  id: string;
  user_id: string;
  company_id: string;
  event_date: string;
  format: EventFormat;
  content_summary: string | null;
  learnings: string | null;
  impression: string | null;
  aspiration_level: number | null;
  culture_level: number | null;
  job_interest_level: number | null;
  growth_env_level: number | null;
  free_memo: string | null;
  created_at: string;
  updated_at: string;
}

/** journals に companies を JOIN した際の表示用の形 */
export interface JournalWithCompany extends Journal {
  company: Pick<Company, "id" | "name" | "industry">;
}

export interface JournalFormInput {
  companyName: string;
  industry: string;
  eventDate: string;
  format: EventFormat;
  contentSummary: string;
  learnings: string;
  impression: string;
  aspirationLevel: number;
  cultureLevel: number;
  jobInterestLevel: number;
  growthEnvLevel: number;
  freeMemo: string;
}
