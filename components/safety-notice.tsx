import { cn } from "@/lib/utils";
import { Severity } from "@/lib/types";

interface SafetyNoticeProps {
  severity?: Severity;
  className?: string;
}

export function SafetyNotice({
  severity = "yellow",
  className,
}: SafetyNoticeProps) {
  const isEmergency = severity === "red";

  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        isEmergency
          ? "border-red-300 bg-red-50 text-red-900"
          : "border-amber-200 bg-amber-50 text-amber-900",
        className
      )}
    >
      <p className="text-sm font-medium leading-relaxed">
        {isEmergency ? (
          <>
            ⚠️{" "}
            <strong>
              緊急性がある場合は119（救急）または110（警察）に連絡してください。
            </strong>
          </>
        ) : (
          <>
            このサービスは救助・医療・安全保証を行うものではありません。
            <br />
            危険を感じる場合や体調不良が強い場合は、
            <strong>119/110</strong>
            や近くの人・施設に助けを求めてください。
          </>
        )}
      </p>
    </div>
  );
}
