"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/ui/StarRating";
import {
  EVENT_FORMAT_LABELS,
  EVENT_MODE_LABELS,
  INDUSTRY_OPTIONS,
  RATING_FIELDS,
} from "@/lib/constants";
import type {
  EventFormat,
  EventMode,
  InternshipRecordInput,
  Rating,
} from "@/lib/types";

const DEFAULT_VALUE: InternshipRecordInput = {
  companyName: "",
  industry: "",
  eventDate: "",
  eventFormat: "internship",
  eventMode: "online",
  content: "",
  learnings: "",
  impression: "",
  ratings: { interest: 3, culture: 3, jobContent: 3, growth: 3 },
  memo: "",
};

interface RecordFormProps {
  initialValue?: InternshipRecordInput;
  submitLabel: string;
  onSubmit: (value: InternshipRecordInput) => void;
  onCancel?: () => void;
}

export function RecordForm({
  initialValue,
  submitLabel,
  onSubmit,
  onCancel,
}: RecordFormProps) {
  const [value, setValue] = useState<InternshipRecordInput>(
    initialValue ?? DEFAULT_VALUE
  );

  function update<K extends keyof InternshipRecordInput>(
    key: K,
    fieldValue: InternshipRecordInput[K]
  ) {
    setValue((prev) => ({ ...prev, [key]: fieldValue }));
  }

  function updateRating(
    key: keyof InternshipRecordInput["ratings"],
    rating: Rating
  ) {
    setValue((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [key]: rating },
    }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">基本情報</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="companyName">企業名</Label>
            <Input
              id="companyName"
              required
              value={value.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              placeholder="株式会社サンプル"
            />
          </div>
          <div>
            <Label htmlFor="industry">業界</Label>
            <Input
              id="industry"
              list="industry-options"
              required
              value={value.industry}
              onChange={(e) => update("industry", e.target.value)}
              placeholder="IT・通信 など"
            />
            <datalist id="industry-options">
              {INDUSTRY_OPTIONS.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>
          </div>
          <div>
            <Label htmlFor="eventDate">開催日</Label>
            <Input
              id="eventDate"
              type="date"
              required
              value={value.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="eventFormat">開催形式</Label>
            <Select
              id="eventFormat"
              value={value.eventFormat}
              onChange={(e) =>
                update("eventFormat", e.target.value as EventFormat)
              }
            >
              {Object.entries(EVENT_FORMAT_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="eventMode">オンライン・対面</Label>
            <Select
              id="eventMode"
              value={value.eventMode}
              onChange={(e) => update("eventMode", e.target.value as EventMode)}
            >
              {Object.entries(EVENT_MODE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </Card>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">振り返り</h2>
        <div>
          <Label htmlFor="content">実施内容</Label>
          <Textarea
            id="content"
            value={value.content}
            onChange={(e) => update("content", e.target.value)}
            placeholder="ワークの内容、社員との座談会の様子など"
          />
        </div>
        <div>
          <Label htmlFor="learnings">学んだこと</Label>
          <Textarea
            id="learnings"
            value={value.learnings}
            onChange={(e) => update("learnings", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="impression">印象に残ったこと</Label>
          <Textarea
            id="impression"
            value={value.impression}
            onChange={(e) => update("impression", e.target.value)}
          />
        </div>
      </Card>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">評価</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {RATING_FIELDS.map((field) => (
            <div
              key={field.key}
              className="flex items-center justify-between rounded-md border border-border px-3 py-2.5"
            >
              <span className="text-sm text-foreground">{field.label}</span>
              <StarRating
                value={value.ratings[field.key]}
                onChange={(rating) => updateRating(field.key, rating)}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex flex-col gap-4 px-5 py-5">
        <h2 className="text-sm font-semibold text-foreground">自由メモ</h2>
        <Textarea
          value={value.memo}
          onChange={(e) => update("memo", e.target.value)}
          placeholder="次回に向けてのメモ、ESで使えそうなエピソードなど"
        />
      </Card>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            キャンセル
          </Button>
        )}
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
