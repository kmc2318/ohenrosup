"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FamilyMessageBoxProps {
  message: string;
  className?: string;
}

export function FamilyMessageBox({ message, className }: FamilyMessageBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // フォールバック
      const textarea = document.createElement("textarea");
      textarea.value = message;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={cn("grid gap-3", className)}>
      <h3 className="text-lg font-bold text-foreground">
        📱 家族に送る文面
      </h3>
      <p className="text-sm text-muted-foreground">
        以下の文面をコピーして、LINEやメールで家族に送ってください。
      </p>
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-foreground font-sans">
          {message}
        </pre>
      </div>
      <Button
        onClick={handleCopy}
        size="lg"
        className={cn(
          "w-full",
          copied && "bg-green-600 hover:bg-green-700"
        )}
      >
        {copied ? "✅ コピーしました" : "📋 文面をコピー"}
      </Button>
    </div>
  );
}
