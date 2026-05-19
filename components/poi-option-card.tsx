"use client";

import { RecommendedOption } from "@/lib/types";
import { getReliabilityDescription } from "@/lib/rescue-logic";
import { cn } from "@/lib/utils";

interface PoiOptionCardProps {
  option: RecommendedOption;
  className?: string;
}

export function PoiOptionCard({ option, className }: PoiOptionCardProps) {
  const distanceText =
    option.distanceMeters < 1000
      ? `約${option.distanceMeters}m`
      : `約${(option.distanceMeters / 1000).toFixed(1)}km`;

  return (
    <div
      className={cn("rounded-lg border border-border bg-card p-4", className)}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {option.rank}
          </span>
          <span className="text-lg font-bold text-foreground">
            {option.name}
          </span>
        </div>
        <span className="whitespace-nowrap rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
          {distanceText}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-2 text-sm">
        <span className="rounded bg-secondary px-2 py-1 text-secondary-foreground">
          {option.category}
        </span>
        <span
          className={cn(
            "rounded px-2 py-1",
            option.reliability === "A" && "bg-green-100 text-green-800",
            option.reliability === "B" && "bg-blue-100 text-blue-800",
            option.reliability === "C" && "bg-amber-100 text-amber-800",
            option.reliability === "D" && "bg-red-100 text-red-800"
          )}
        >
          信頼度{option.reliability}:{" "}
          {getReliabilityDescription(option.reliability)}
        </span>
      </div>

      <div className="grid gap-2 text-sm">
        <div>
          <span className="font-bold text-foreground">理由: </span>
          <span className="text-muted-foreground">{option.reason}</span>
        </div>
        <div className="rounded bg-muted/50 p-2">
          <span className="font-bold text-foreground">確認: </span>
          <span className="text-muted-foreground">{option.checkBeforeGo}</span>
        </div>
        <div className="rounded bg-amber-50 p-2 text-amber-900">
          <span className="font-bold">注意: </span>
          <span>{option.riskNote}</span>
        </div>
      </div>
    </div>
  );
}
