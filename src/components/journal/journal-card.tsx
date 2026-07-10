import Link from "next/link";
import { Card } from "@/components/ui/card";
import { FormatBadge } from "@/components/ui/badge";
import { StarDisplay } from "@/components/journal/star-rating";
import { formatDateShort } from "@/lib/utils";
import type { JournalWithCompany } from "@/types/database";

export function JournalCard({ journal }: { journal: JournalWithCompany }) {
  const snippet = journal.impression || journal.learnings || journal.content_summary;

  return (
    <Link href={`/journals/detail?id=${journal.id}`} className="block h-full">
      <Card className="flex h-full flex-col gap-3 p-4 transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text-primary">
              {journal.company.name}
            </p>
            {journal.company.industry && (
              <p className="mt-0.5 truncate text-xs text-text-muted">
                {journal.company.industry}
              </p>
            )}
          </div>
          <FormatBadge format={journal.format} />
        </div>

        {snippet && (
          <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-text-secondary">
            {snippet}
          </p>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs tabular-nums text-text-muted">
            {formatDateShort(journal.event_date)}
          </span>
          <StarDisplay value={journal.aspiration_level} />
        </div>
      </Card>
    </Link>
  );
}
