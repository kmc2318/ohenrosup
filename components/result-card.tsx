"use client";

import { RescueResult } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PoiOptionCard } from "./poi-option-card";
import { FamilyMessageBox } from "./family-message-box";
import { Disclaimer } from "./disclaimer";
import { PilgrimageGuide } from "./pilgrimage-guide";

interface ResultCardProps {
  result: RescueResult;
  className?: string;
}

export function ResultCard({ result, className }: ResultCardProps) {
  const severityStyles = {
    red: "border-red-300 bg-red-50",
    yellow: "border-amber-200 bg-amber-50",
    green: "border-green-200 bg-green-50",
  };

  const severityTextStyles = {
    red: "text-red-900",
    yellow: "text-amber-900",
    green: "text-green-900",
  };

  return (
    <div className={cn("grid gap-6", className)}>
      {/* サンプルデータ警告 */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
        ⚠️ 現在表示されている施設情報は<strong>サンプルデータ</strong>
        です。実際の情報とは異なる場合があります。
      </div>

      {/* 安全確認 */}
      <section
        className={cn(
          "rounded-lg border p-4",
          severityStyles[result.severity]
        )}
      >
        <h2
          className={cn(
            "mb-3 text-lg font-bold",
            severityTextStyles[result.severity]
          )}
        >
          【まず安全確認】
        </h2>
        <div
          className={cn(
            "whitespace-pre-wrap text-sm leading-relaxed",
            severityTextStyles[result.severity]
          )}
        >
          {result.safetyFirst}
        </div>
      </section>

      {/* 今の状況 */}
      <section className="rounded-lg border border-border bg-card p-4">
        <h2 className="mb-3 text-lg font-bold text-foreground">【今の状況】</h2>
        <div className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
          {result.situationSummary}
        </div>
      </section>

      {/* 近くの選択肢 */}
      {result.recommendedOptions.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-foreground">
            【近くの選択肢】
          </h2>
          <div className="grid gap-4">
            {result.recommendedOptions.map((option) => (
              <PoiOptionCard key={option.poiId} option={option} />
            ))}
          </div>
        </section>
      )}

      {/* POIがない場合 */}
      {result.recommendedOptions.length === 0 && (
        <section className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <h2 className="mb-2 text-lg font-bold text-amber-900">
            【近くの候補】
          </h2>
          <p className="text-sm text-amber-800">
            現在のサンプルデータでは近くの候補を見つけられませんでした。
            <br />
            一般的な安全行動として、以下を参考にしてください：
          </p>
          <ul className="mt-2 list-inside list-disc text-sm text-amber-800">
            <li>大きな道路や明るい場所に移動する</li>
            <li>人のいる施設（コンビニ、駅など）を目指す</li>
            <li>無理に進まず、安全な場所で待機する</li>
          </ul>
        </section>
      )}

      {/* 参拝ガイド（作法・参拝が不安の場合） */}
      {result.category === "ritual_anxiety" && <PilgrimageGuide />}

      {/* 次の一手 */}
      <section className="rounded-lg border-2 border-primary bg-primary/5 p-4">
        <h2 className="mb-3 text-lg font-bold text-foreground">【次の一手】</h2>
        <p className="text-base leading-relaxed text-foreground">
          {result.nextAction}
        </p>
      </section>

      {/* 家族に送る文面 */}
      <FamilyMessageBox message={result.familyMessage} />

      {/* 注意書き */}
      <Disclaimer />
    </div>
  );
}
