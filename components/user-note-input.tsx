"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface UserNoteInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function UserNoteInput({ value, onChange }: UserNoteInputProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor="user-note" className="text-base font-bold">
        今の状況を少し書いてください（任意）
      </Label>
      <p className="text-sm text-muted-foreground">
        空欄でも大丈夫です。書いていただくとより適切な案内ができます。
      </p>
      <Textarea
        id="user-note"
        placeholder="例：足が痛い、暗くなってきた、宿が見つからない、スマホの電池が少ない"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[100px] text-base"
      />
    </div>
  );
}
