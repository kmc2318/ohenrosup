"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { SafetyNotice } from "@/components/safety-notice";
import { CategorySelector } from "@/components/category-selector";
import { LocationButton } from "@/components/location-button";
import { UserNoteInput } from "@/components/user-note-input";
import { ResultCard } from "@/components/result-card";
import { RescueCategory, Location, RescueResult } from "@/lib/types";
import { findNearbyPois, generateResult, getSeverity } from "@/lib/rescue-logic";
import { pois } from "@/data/pois";
import { saveToHistory } from "@/lib/storage";
import Link from "next/link";

type Step = "category" | "note" | "location" | "result";

export default function RescuePage() {
  const [step, setStep] = useState<Step>("category");
  const [selectedCategory, setSelectedCategory] =
    useState<RescueCategory | null>(null);
  const [userNote, setUserNote] = useState("");
  const [location, setLocation] = useState<Location | null>(null);
  const [result, setResult] = useState<RescueResult | null>(null);

  const handleCategorySelect = useCallback((category: RescueCategory) => {
    setSelectedCategory(category);
  }, []);

  const handleNext = useCallback(() => {
    if (step === "category" && selectedCategory) {
      setStep("note");
    } else if (step === "note") {
      setStep("location");
    }
  }, [step, selectedCategory]);

  const handleLocationObtained = useCallback(
    (loc: Location) => {
      setLocation(loc);

      if (!selectedCategory) return;

      // 結果を生成
      let nearbyPois: ReturnType<typeof findNearbyPois> = [];

      // 有効な位置情報がある場合のみ距離計算
      if (loc.lat !== 0 || loc.lng !== 0) {
        nearbyPois = findNearbyPois(loc.lat, loc.lng, selectedCategory, pois);
      }

      const generatedResult = generateResult({
        category: selectedCategory,
        userNote: userNote || undefined,
        location: loc,
        nearbyPois,
      });

      setResult(generatedResult);

      // 履歴に保存
      saveToHistory(generatedResult);

      setStep("result");
    },
    [selectedCategory, userNote]
  );

  const handleSkipLocation = useCallback(() => {
    if (!selectedCategory) return;

    // 位置情報なしで結果を生成
    const generatedResult = generateResult({
      category: selectedCategory,
      userNote: userNote || undefined,
      location: undefined,
      nearbyPois: [],
    });

    setResult(generatedResult);
    saveToHistory(generatedResult);
    setStep("result");
  }, [selectedCategory, userNote]);

  const handleReset = useCallback(() => {
    setStep("category");
    setSelectedCategory(null);
    setUserNote("");
    setLocation(null);
    setResult(null);
  }, []);

  const currentSeverity = selectedCategory
    ? getSeverity(selectedCategory, userNote)
    : undefined;

  return (
    <div className="container mx-auto max-w-screen-md px-4 py-6">
      {/* 緊急度が高い場合の警告 */}
      {currentSeverity === "red" && step !== "result" && (
        <SafetyNotice severity="red" className="mb-6" />
      )}

      {/* ステップ表示 */}
      {step !== "result" && (
        <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span
            className={
              step === "category" ? "font-bold text-foreground" : undefined
            }
          >
            1. 困りごと
          </span>
          <span>→</span>
          <span
            className={step === "note" ? "font-bold text-foreground" : undefined}
          >
            2. 状況入力
          </span>
          <span>→</span>
          <span
            className={
              step === "location" ? "font-bold text-foreground" : undefined
            }
          >
            3. 現在地
          </span>
        </div>
      )}

      {/* カテゴリ選択 */}
      {step === "category" && (
        <div className="grid gap-6">
          <CategorySelector
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
          {selectedCategory && (
            <Button onClick={handleNext} size="lg" className="w-full text-lg">
              次へ進む
            </Button>
          )}
        </div>
      )}

      {/* 状況入力 */}
      {step === "note" && (
        <div className="grid gap-6">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">
              選択した困りごと:{" "}
              <span className="font-bold text-foreground">
                {selectedCategory === "no_accommodation" && "宿がない"}
                {selectedCategory === "path_anxiety" && "道が不安"}
                {selectedCategory === "physical_trouble" && "足・体調がつらい"}
                {selectedCategory === "weather_trouble" && "雨・暑さ・寒さ"}
                {selectedCategory === "no_battery" && "充電・通信がない"}
                {selectedCategory === "ritual_anxiety" && "作法・参拝が不安"}
              </span>
            </p>
          </div>

          <UserNoteInput value={userNote} onChange={setUserNote} />

          <div className="grid gap-3">
            <Button onClick={handleNext} size="lg" className="w-full text-lg">
              次へ進む
            </Button>
            <Button
              onClick={() => setStep("category")}
              variant="outline"
              size="lg"
            >
              戻る
            </Button>
          </div>
        </div>
      )}

      {/* 位置情報取得 */}
      {step === "location" && (
        <div className="grid gap-6">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">
              選択した困りごと:{" "}
              <span className="font-bold text-foreground">
                {selectedCategory === "no_accommodation" && "宿がない"}
                {selectedCategory === "path_anxiety" && "道が不安"}
                {selectedCategory === "physical_trouble" && "足・体調がつらい"}
                {selectedCategory === "weather_trouble" && "雨・暑さ・寒さ"}
                {selectedCategory === "no_battery" && "充電・通信がない"}
                {selectedCategory === "ritual_anxiety" && "作法・参拝が不安"}
              </span>
              {userNote && (
                <>
                  <br />
                  状況メモ:{" "}
                  <span className="text-foreground">{userNote}</span>
                </>
              )}
            </p>
          </div>

          <LocationButton onLocationObtained={handleLocationObtained} />

          <div className="grid gap-3">
            <Button
              onClick={handleSkipLocation}
              variant="outline"
              size="lg"
              className="w-full"
            >
              位置情報なしで続ける
            </Button>
            <Button
              onClick={() => setStep("note")}
              variant="outline"
              size="lg"
            >
              戻る
            </Button>
          </div>
        </div>
      )}

      {/* 結果表示 */}
      {step === "result" && result && (
        <div className="grid gap-6">
          <ResultCard result={result} />

          <div className="grid gap-3">
            <Button onClick={handleReset} size="lg" className="w-full text-lg">
              新しい相談を始める
            </Button>
            <Link href="/history">
              <Button variant="outline" size="lg" className="w-full">
                📜 相談履歴を見る
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
