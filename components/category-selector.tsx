"use client";

import { cn } from "@/lib/utils";
import { RescueCategory, CategoryInfo } from "@/lib/types";

const categories: CategoryInfo[] = [
  {
    id: "no_accommodation",
    title: "宿がない",
    description: "今夜の宿・退避先・交通手段を整理します。",
    icon: "🏠",
  },
  {
    id: "path_anxiety",
    title: "道が不安",
    description: "現在地周辺の安心できる場所を探します。",
    icon: "🛤️",
  },
  {
    id: "physical_trouble",
    title: "足・体調がつらい",
    description: "休憩・交通手段・薬局・病院候補を整理します。",
    icon: "🩹",
  },
  {
    id: "weather_trouble",
    title: "雨・暑さ・寒さ",
    description: "屋内退避・休憩・無理しない判断を助けます。",
    icon: "🌧️",
  },
  {
    id: "no_battery",
    title: "充電・通信がない",
    description: "コンビニ・駅・公共施設などを探します。",
    icon: "🔋",
  },
  {
    id: "ritual_anxiety",
    title: "作法・参拝が不安",
    description: "初心者向けに参拝の流れを確認できます。",
    icon: "🙏",
  },
];

interface CategoryCardProps {
  category: CategoryInfo;
  isSelected: boolean;
  onSelect: (category: RescueCategory) => void;
}

function CategoryCard({ category, isSelected, onSelect }: CategoryCardProps) {
  return (
    <button
      onClick={() => onSelect(category.id)}
      className={cn(
        "flex w-full flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all",
        isSelected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl" aria-hidden="true">
          {category.icon}
        </span>
        <span className="text-lg font-bold text-foreground">
          {category.title}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {category.description}
      </p>
    </button>
  );
}

interface CategorySelectorProps {
  selectedCategory: RescueCategory | null;
  onSelectCategory: (category: RescueCategory) => void;
}

export function CategorySelector({
  selectedCategory,
  onSelectCategory,
}: CategorySelectorProps) {
  return (
    <div className="grid gap-3">
      <h2 className="text-lg font-bold text-foreground">
        どんなことで困っていますか？
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            isSelected={selectedCategory === cat.id}
            onSelect={onSelectCategory}
          />
        ))}
      </div>
    </div>
  );
}

export { categories };
