"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth/auth-provider";
import { createJournalAction } from "@/lib/actions/journals";
import { JournalForm } from "@/components/journal/journal-form";

export default function NewJournalPage() {
  const { user } = useAuth();
  const [companyNames, setCompanyNames] = useState<string[]>([]);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    supabase
      .from("companies")
      .select("name")
      .eq("user_id", user.id)
      .order("name")
      .then(({ data }) => {
        setCompanyNames(data?.map((c) => c.name) ?? []);
      });
  }, [user]);

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-text-primary">
          記録を追加
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          インターン・説明会・座談会などの参加記録を残しましょう
        </p>
      </div>

      <JournalForm
        action={createJournalAction}
        submitLabel="記録を保存"
        cancelHref="/journals"
        companyNames={companyNames}
      />
    </div>
  );
}
