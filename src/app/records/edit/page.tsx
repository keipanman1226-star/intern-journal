"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRecords } from "@/hooks/useRecords";
import { RecordForm } from "@/components/records/RecordForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import type { InternshipRecordInput } from "@/lib/types";

function EditRecordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") ?? "";
  const { getById, editRecord } = useRecords();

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

  function handleSubmit(value: InternshipRecordInput) {
    editRecord(id, value);
    router.push(`/records/detail?id=${id}`);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">記録を編集</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {record.companyName}
        </p>
      </div>
      <RecordForm
        initialValue={record}
        submitLabel="更新する"
        onSubmit={handleSubmit}
        onCancel={() => router.push(`/records/detail?id=${id}`)}
      />
    </div>
  );
}

export default function EditRecordPage() {
  return (
    <Suspense fallback={null}>
      <EditRecordContent />
    </Suspense>
  );
}
