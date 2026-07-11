"use client";

import { useRouter } from "next/navigation";
import { RecordForm } from "@/components/records/RecordForm";
import { useRecords } from "@/hooks/useRecords";
import type { InternshipRecordInput } from "@/lib/types";

export default function NewRecordPage() {
  const router = useRouter();
  const { addRecord } = useRecords();

  function handleSubmit(value: InternshipRecordInput) {
    const record = addRecord(value);
    router.push(`/records/${record.id}`);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">記録を作成</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          参加したインターン・説明会の内容を記録しましょう
        </p>
      </div>
      <RecordForm
        submitLabel="作成する"
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
      />
    </div>
  );
}
