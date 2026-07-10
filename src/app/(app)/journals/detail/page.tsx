"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { deleteJournalAction } from "@/lib/actions/journals";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { FormatBadge } from "@/components/ui/badge";
import { StarDisplay } from "@/components/journal/star-rating";
import { DeleteJournalButton } from "@/components/journal/delete-journal-button";
import { ChevronLeftIcon, EditIcon } from "@/components/ui/icons";
import { formatDate } from "@/lib/utils";
import { RATING_DISPLAY_FIELDS } from "@/lib/constants";
import type { EventFormat, Journal, Company } from "@/types/database";

interface JournalDetail extends Journal {
  company: Pick<Company, "id" | "name" | "industry">;
}

function TextBlock({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-xs font-medium text-text-secondary">{label}</p>
      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
        {value}
      </p>
    </div>
  );
}

function JournalDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") ?? "";

  const [journal, setJournal] = useState<JournalDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    const supabase = createClient();
    supabase
      .from("journals")
      .select("*, company:companies(id, name, industry)")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        setJournal((data as unknown as JournalDetail) ?? null);
        setLoading(false);
      });
  }, [id]);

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

  const hasContent =
    journal.content_summary || journal.learnings || journal.impression;

  return (
    <div className="max-w-2xl space-y-6">
      <ButtonLink
        href="/journals"
        variant="ghost"
        size="sm"
        className="-ml-2 px-2"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        記録一覧に戻る
      </ButtonLink>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-text-primary">
              {journal.company.name}
            </h1>
            <FormatBadge format={journal.format as EventFormat} />
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            {journal.company.industry ? `${journal.company.industry} ・ ` : ""}
            {formatDate(journal.event_date)}
          </p>
        </div>
        <div className="flex gap-2">
          <ButtonLink
            href={`/journals/edit?id=${journal.id}`}
            variant="secondary"
            size="sm"
          >
            <EditIcon className="h-4 w-4" />
            編集
          </ButtonLink>
          <DeleteJournalButton
            action={async () => {
              await deleteJournalAction(journal.id);
              router.push("/journals");
            }}
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>企業評価</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {RATING_DISPLAY_FIELDS.map((field) => (
            <div key={field.key}>
              <p className="text-xs font-medium text-text-secondary">
                {field.label}
              </p>
              <div className="mt-1.5">
                <StarDisplay value={journal[field.key]} size="md" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {hasContent && (
        <Card>
          <CardHeader>
            <CardTitle>内容の記録</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <TextBlock label="実施内容" value={journal.content_summary} />
            <TextBlock label="学んだこと" value={journal.learnings} />
            <TextBlock label="印象に残ったこと" value={journal.impression} />
          </CardContent>
        </Card>
      )}

      {journal.free_memo && (
        <Card>
          <CardHeader>
            <CardTitle>自由メモ</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
              {journal.free_memo}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function JournalDetailPage() {
  return (
    <Suspense fallback={null}>
      <JournalDetailContent />
    </Suspense>
  );
}
