"use client";

import Link from "next/link";
import { useRecords } from "@/hooks/useRecords";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { CompanyComparisonSection } from "@/components/analysis/CompanyComparisonSection";
import { InterestTrendSection } from "@/components/analysis/InterestTrendSection";
import { KeywordFrequencySection } from "@/components/analysis/KeywordFrequencySection";

export default function AnalysisPage() {
  const { records } = useRecords();

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">分析</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          記録をもとに、振り返りに役立つ傾向を可視化します
        </p>
      </div>

      {records.length === 0 ? (
        <EmptyState
          title="まだ記録がありません"
          description="記録を作成すると、企業比較・志望度の推移・頻出キーワードを確認できるようになります。"
          action={
            <Link href="/records/new">
              <Button variant="primary">最初の記録を作成</Button>
            </Link>
          }
        />
      ) : (
        <>
          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                企業比較レーダーチャート
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                志望度・社風・業務内容・成長環境を企業ごとに重ねて比較します
              </p>
            </div>
            <CompanyComparisonSection records={records} />
          </section>

          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                志望度の推移
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                開催日順に志望度の変化をたどります
              </p>
            </div>
            <InterestTrendSection records={records} />
          </section>

          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                よく出てくるキーワード
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                「学んだこと」「印象に残ったこと」に書いた内容から頻出語を抽出します(簡易的な分かち書きのため参考程度にご利用ください)
              </p>
            </div>
            <KeywordFrequencySection records={records} />
          </section>
        </>
      )}
    </div>
  );
}
