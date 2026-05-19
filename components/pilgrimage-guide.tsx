import { PILGRIMAGE_GUIDE } from "@/lib/rescue-logic";
import { cn } from "@/lib/utils";

interface PilgrimageGuideProps {
  className?: string;
}

export function PilgrimageGuide({ className }: PilgrimageGuideProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-4",
        className
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-foreground">
        🙏 参拝の基本的な流れ
      </h3>
      <p className="mb-4 text-sm text-muted-foreground">
        完璧でなくても大丈夫です。落ち着いて、周囲の参拝者の流れに合わせて行動してください。
      </p>
      <ol className="grid gap-3">
        {PILGRIMAGE_GUIDE.map((step) => (
          <li key={step.step} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {step.step}
            </span>
            <div>
              <span className="font-bold text-foreground">{step.title}</span>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
