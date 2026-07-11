"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRecords } from "@/hooks/useRecords";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  EVENT_FORMAT_LABELS,
  EVENT_MODE_LABELS,
  RATING_FIELDS,
} from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/utils";

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
        {value || "(記入なし)"}
      </p>
    </div>
  );
}

function RecordDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") ?? "";
  const { getById, removeRecord } = useRecords();

  const record = getById(id);

  if (!record) {
    return (
      <EmptyState
        title="記録が見つかりませんでした"
        description="削除されたか、URLが正しくない可能性があります。"
        action={
          <Link href="/records">
            <Button variant="primary">一覧に戻る</Button>
          </Link>
        }
      />
    );
  }

  function handleDelete() {
    if (!record) return;
    if (window.confirm("この記録を削除します。よろしいですか？")) {
      removeRecord(record.id);
      router.push("/records");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            {record.companyName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {record.industry} ・ {formatDate(record.eventDate)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>{EVENT_FORMAT_LABELS[record.eventFormat]}</Badge>
            <Badge tone="accent">{EVENT_MODE_LABELS[record.eventMode]}</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/records/edit?id=${record.id}`}>
            <Button variant="secondary">編集</Button>
          </Link>
          <Button variant="danger" onClick={handleDelete}>
            削除
          </Button>
        </div>
      </div>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">評価</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RATING_FIELDS.map((field) => (
            <div
              key={field.key}
              className="flex items-center justify-between rounded-md border border-border px-3 py-2.5"
            >
              <span className="text-sm text-foreground">{field.label}</span>
              <StarRating value={record.ratings[field.key]} readOnly />
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">振り返り</h2>
        <DetailField label="実施内容" value={record.content} />
        <DetailField label="学んだこと" value={record.learnings} />
        <DetailField label="印象に残ったこと" value={record.impression} />
      </Card>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">自由メモ</h2>
        <p className="whitespace-pre-wrap text-sm text-foreground">
          {record.memo || "(記入なし)"}
        </p>
      </Card>

      <p className="text-xs text-muted-foreground">
        作成: {formatDateTime(record.createdAt)} / 更新:{" "}
        {formatDateTime(record.updatedAt)}
      </p>
    </div>
  );
}

export default function RecordDetailPage() {
  return (
    <Suspense fallback={null}>
      <RecordDetailContent />
    </Suspense>
  );
}
