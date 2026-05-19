import { cn } from "@/lib/utils";

interface DisclaimerProps {
  className?: string;
}

export function Disclaimer({ className }: DisclaimerProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-amber-200 bg-amber-50 p-4",
        className
      )}
    >
      <h4 className="mb-2 font-bold text-amber-900">⚠️ ご注意</h4>
      <p className="text-sm leading-relaxed text-amber-800">
        この案内は安全を保証するものではありません。
        <br />
        危険を感じる場合、体調不良が強い場合、道に迷った場合は、
        <strong>119/110</strong>や近くの人・施設に助けを求めてください。
      </p>
    </div>
  );
}
