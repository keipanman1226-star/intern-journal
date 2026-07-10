"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth/auth-provider";
import { updateJournalAction } from "@/lib/actions/journals";
import { JournalForm } from "@/components/journal/journal-form";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import type { EventFormat, Journal, Company } from "@/types/database";

interface JournalDetail extends Journal {
  company: Pick<Company, "id" | "name" | "industry">;
}

function EditJournalContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const id = searchParams.get("id") ?? "";

  const [journal, setJournal] = useState<JournalDetail | null>(null);
  const [companyNames, setCompanyNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id || !user) return;
    const supabase = createClient();
    let cancelled = false;

    async function load() {
      const { data: journalData } = await supabase
        .from("journals")
        .select("*, company:companies(id, name, industry)")
        .eq("id", id)
        .single();

      const { data: companies } = await supabase
        .from("companies")
        .select("name")
        .eq("user_id", user!.id)
        .order("name");

      if (cancelled) return;
      setJournal((journalData as unknown as JournalDetail) ?? null);
      setCompanyNames(companies?.map((c) => c.name) ?? []);
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id, user]);

  if (loading) {
    return <p className="text-sm text-text-muted">読み込み中...</p>;
  }

  if (!journal) {
    return (
      <Card className="flex flex-col items-center gap-3 py-14 text-center">
        <p className="text-sm text-text-secondary">記録が見つかりませんでした。</p>
        <ButtonLink href="/journals" size="sm">
          記録一覧に戻る
        </ButtonLink>
      </Card>
    );
  }

  const action = updateJournalAction.bind(null, id);

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-text-primary">記録を編集</h1>
        <p className="mt-1 text-sm text-text-secondary">
          {journal.company.name} の記録を更新します
        </p>
      </div>

      <JournalForm
        action={action}
        submitLabel="変更を保存"
        cancelHref={`/journals/detail?id=${id}`}
        companyNames={companyNames}
        defaultValues={{
          companyName: journal.company.name,
          industry: journal.company.industry ?? "",
          eventDate: journal.event_date,
          format: journal.format as EventFormat,
          contentSummary: journal.content_summary ?? "",
          learnings: journal.learnings ?? "",
          impression: journal.impression ?? "",
          freeMemo: journal.free_memo ?? "",
          aspirationLevel: journal.aspiration_level ?? 0,
          cultureLevel: journal.culture_level ?? 0,
          jobInterestLevel: journal.job_interest_level ?? 0,
          growthEnvLevel: journal.growth_env_level ?? 0,
        }}
      />
    </div>
  );
}

export default function EditJournalPage() {
  return (
    <Suspense fallback={null}>
      <EditJournalContent />
    </Suspense>
  );
}
