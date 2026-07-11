import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { EVENT_FORMAT_LABELS, EVENT_MODE_LABELS } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils";
import type { InternshipRecord } from "@/lib/types";

export function RecordCard({ record }: { record: InternshipRecord }) {
  return (
    <Link href={`/records/detail?id=${record.id}`}>
      <Card className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-surface-muted">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium text-foreground">
              {record.companyName}
            </p>
            <p className="text-sm text-muted-foreground">{record.industry}</p>
          </div>
          <StarRating value={record.ratings.interest} readOnly size="sm" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="muted">{formatDateShort(record.eventDate)}</Badge>
          <Badge>{EVENT_FORMAT_LABELS[record.eventFormat]}</Badge>
          <Badge tone="accent">{EVENT_MODE_LABELS[record.eventMode]}</Badge>
        </div>
      </Card>
    </Link>
  );
}
