"use client";

import { useTransition } from "react";
import { TrashIcon } from "@/components/ui/icons";

export function DeleteJournalButton({
  action,
}: {
  action: () => Promise<void>;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={() => {
        if (window.confirm("この記録を削除しますか？この操作は取り消せません。")) {
          startTransition(() => {
            action();
          });
        }
      }}
    >
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-medium text-danger transition-colors hover:bg-danger-soft disabled:opacity-50"
      >
        <TrashIcon className="h-4 w-4" />
        {pending ? "削除中..." : "削除"}
      </button>
    </form>
  );
}
