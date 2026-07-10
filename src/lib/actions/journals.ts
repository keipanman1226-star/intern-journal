import { createClient } from "@/lib/supabase/client";
import type { EventFormat } from "@/types/database";

export interface JournalActionState {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  journalId?: string;
}

type SupabaseBrowserClient = ReturnType<typeof createClient>;

function parseRating(formData: FormData, key: string): number | null {
  const raw = formData.get(key);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 1 && n <= 5 ? n : null;
}

function extractJournalFields(formData: FormData) {
  return {
    companyName: String(formData.get("companyName") ?? "").trim(),
    industry: String(formData.get("industry") ?? "").trim(),
    eventDate: String(formData.get("eventDate") ?? ""),
    format: String(formData.get("format") ?? "") as EventFormat,
    contentSummary: String(formData.get("contentSummary") ?? "").trim(),
    learnings: String(formData.get("learnings") ?? "").trim(),
    impression: String(formData.get("impression") ?? "").trim(),
    freeMemo: String(formData.get("freeMemo") ?? "").trim(),
    aspirationLevel: parseRating(formData, "aspirationLevel"),
    cultureLevel: parseRating(formData, "cultureLevel"),
    jobInterestLevel: parseRating(formData, "jobInterestLevel"),
    growthEnvLevel: parseRating(formData, "growthEnvLevel"),
  };
}

function validateJournalFields(fields: ReturnType<typeof extractJournalFields>) {
  const fieldErrors: Record<string, string> = {};
  if (!fields.companyName) fieldErrors.companyName = "企業名を入力してください";
  if (!fields.eventDate) fieldErrors.eventDate = "開催日を入力してください";
  if (fields.format !== "online" && fields.format !== "offline") {
    fieldErrors.format = "開催形式を選択してください";
  }
  return fieldErrors;
}

/** 企業名でユーザーの既存企業を検索し、なければ作成して company_id を返す */
async function upsertCompany(
  supabase: SupabaseBrowserClient,
  userId: string,
  name: string,
  industry: string
): Promise<string> {
  const { data: existing } = await supabase
    .from("companies")
    .select("id")
    .eq("user_id", userId)
    .eq("name", name)
    .maybeSingle();

  if (existing) {
    if (industry) {
      await supabase.from("companies").update({ industry }).eq("id", existing.id);
    }
    return existing.id as string;
  }

  const { data: created, error } = await supabase
    .from("companies")
    .insert({ user_id: userId, name, industry: industry || null })
    .select("id")
    .single();

  if (error || !created) {
    throw new Error(error?.message ?? "企業の登録に失敗しました");
  }
  return created.id as string;
}

export async function createJournalAction(
  _prevState: JournalActionState,
  formData: FormData
): Promise<JournalActionState> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "ログインが必要です" };

  const fields = extractJournalFields(formData);
  const fieldErrors = validateJournalFields(fields);
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  try {
    const companyId = await upsertCompany(
      supabase,
      user.id,
      fields.companyName,
      fields.industry
    );

    const { data, error } = await supabase
      .from("journals")
      .insert({
        user_id: user.id,
        company_id: companyId,
        event_date: fields.eventDate,
        format: fields.format,
        content_summary: fields.contentSummary || null,
        learnings: fields.learnings || null,
        impression: fields.impression || null,
        aspiration_level: fields.aspirationLevel,
        culture_level: fields.cultureLevel,
        job_interest_level: fields.jobInterestLevel,
        growth_env_level: fields.growthEnvLevel,
        free_memo: fields.freeMemo || null,
      })
      .select("id")
      .single();

    if (error || !data) throw new Error(error?.message ?? "記録の保存に失敗しました");
    return { success: true, journalId: data.id as string };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "記録の保存に失敗しました" };
  }
}

export async function updateJournalAction(
  id: string,
  _prevState: JournalActionState,
  formData: FormData
): Promise<JournalActionState> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "ログインが必要です" };

  const fields = extractJournalFields(formData);
  const fieldErrors = validateJournalFields(fields);
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  try {
    const companyId = await upsertCompany(
      supabase,
      user.id,
      fields.companyName,
      fields.industry
    );

    const { error } = await supabase
      .from("journals")
      .update({
        company_id: companyId,
        event_date: fields.eventDate,
        format: fields.format,
        content_summary: fields.contentSummary || null,
        learnings: fields.learnings || null,
        impression: fields.impression || null,
        aspiration_level: fields.aspirationLevel,
        culture_level: fields.cultureLevel,
        job_interest_level: fields.jobInterestLevel,
        growth_env_level: fields.growthEnvLevel,
        free_memo: fields.freeMemo || null,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) throw new Error(error.message);
    return { success: true, journalId: id };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "記録の更新に失敗しました" };
  }
}

export async function deleteJournalAction(id: string): Promise<void> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("ログインが必要です");

  const { error } = await supabase
    .from("journals")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
}
