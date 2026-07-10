"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label, FieldError } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RatingInput } from "@/components/journal/star-rating";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FORMAT_OPTIONS, INDUSTRY_SUGGESTIONS, RATING_FIELDS } from "@/lib/constants";
import type { JournalActionState } from "@/lib/actions/journals";
import type { EventFormat } from "@/types/database";

interface JournalFormValues {
  companyName: string;
  industry: string;
  eventDate: string;
  format: EventFormat;
  contentSummary: string;
  learnings: string;
  impression: string;
  freeMemo: string;
  aspirationLevel: number;
  cultureLevel: number;
  jobInterestLevel: number;
  growthEnvLevel: number;
}

const emptyValues: JournalFormValues = {
  companyName: "",
  industry: "",
  eventDate: new Date().toISOString().slice(0, 10),
  format: "offline",
  contentSummary: "",
  learnings: "",
  impression: "",
  freeMemo: "",
  aspirationLevel: 0,
  cultureLevel: 0,
  jobInterestLevel: 0,
  growthEnvLevel: 0,
};

const initialState: JournalActionState = {};

export function JournalForm({
  action,
  defaultValues,
  submitLabel,
  cancelHref,
  companyNames = [],
}: {
  action: (
    prevState: JournalActionState,
    formData: FormData
  ) => Promise<JournalActionState>;
  defaultValues?: Partial<JournalFormValues>;
  submitLabel: string;
  cancelHref: string;
  companyNames?: string[];
}) {
  const values = { ...emptyValues, ...defaultValues };
  const [state, formAction, pending] = useActionState(action, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.success && state.journalId) {
      router.push(`/journals/detail?id=${state.journalId}`);
    }
  }, [state.success, state.journalId, router]);

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-md bg-danger-soft px-4 py-3 text-sm text-danger">
          {state.error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>基本情報</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="companyName" required>
              企業名
            </Label>
            <Input
              id="companyName"
              name="companyName"
              required
              defaultValue={values.companyName}
              placeholder="例: 株式会社サンプル"
              list="company-suggestions"
              aria-invalid={Boolean(state.fieldErrors?.companyName)}
            />
            <datalist id="company-suggestions">
              {companyNames.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
            <FieldError message={state.fieldErrors?.companyName} />
          </div>

          <div>
            <Label htmlFor="industry">業界</Label>
            <Input
              id="industry"
              name="industry"
              defaultValue={values.industry}
              placeholder="例: IT・Web"
              list="industry-suggestions"
            />
            <datalist id="industry-suggestions">
              {INDUSTRY_SUGGESTIONS.map((i) => (
                <option key={i} value={i} />
              ))}
            </datalist>
          </div>

          <div>
            <Label htmlFor="eventDate" required>
              開催日
            </Label>
            <Input
              id="eventDate"
              name="eventDate"
              type="date"
              required
              defaultValue={values.eventDate}
              aria-invalid={Boolean(state.fieldErrors?.eventDate)}
            />
            <FieldError message={state.fieldErrors?.eventDate} />
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="format" required>
              開催形式
            </Label>
            <Select id="format" name="format" defaultValue={values.format}>
              {FORMAT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
            <FieldError message={state.fieldErrors?.format} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>内容の記録</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="contentSummary">実施内容</Label>
            <Textarea
              id="contentSummary"
              name="contentSummary"
              rows={3}
              defaultValue={values.contentSummary}
              placeholder="どんなプログラム・説明があったか"
            />
          </div>
          <div>
            <Label htmlFor="learnings">学んだこと</Label>
            <Textarea
              id="learnings"
              name="learnings"
              rows={3}
              defaultValue={values.learnings}
              placeholder="新しく得た知識やスキル"
            />
          </div>
          <div>
            <Label htmlFor="impression">印象に残ったこと</Label>
            <Textarea
              id="impression"
              name="impression"
              rows={3}
              defaultValue={values.impression}
              placeholder="社員の話や雰囲気など"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>企業評価</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          {RATING_FIELDS.map((field) => (
            <RatingInput
              key={field.key}
              name={field.key}
              label={field.label}
              defaultValue={values[field.key]}
            />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>自由メモ</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="freeMemo"
            rows={3}
            defaultValue={values.freeMemo}
            placeholder="持ち物、次のアクション、その他気づいたこと"
          />
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-3 pb-4">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push(cancelHref)}
        >
          キャンセル
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "保存中..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
