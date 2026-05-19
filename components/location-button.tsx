"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Location } from "@/lib/types";
import { cn } from "@/lib/utils";

interface LocationButtonProps {
  onLocationObtained: (location: Location) => void;
  className?: string;
}

export function LocationButton({
  onLocationObtained,
  className,
}: LocationButtonProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error" | "manual"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [manualLat, setManualLat] = useState("");
  const [manualLng, setManualLng] = useState("");
  const [manualMemo, setManualMemo] = useState("");

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMessage(
        "お使いのブラウザは位置情報に対応していません。手動入力をお試しください。"
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setStatus("success");
        onLocationObtained({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          isManual: false,
        });
      },
      (error) => {
        setStatus("error");
        let message = "位置情報の取得に失敗しました。";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message =
              "位置情報の使用が許可されていません。設定から許可するか、手動入力をお試しください。";
            break;
          case error.POSITION_UNAVAILABLE:
            message =
              "位置情報が取得できませんでした。手動入力をお試しください。";
            break;
          case error.TIMEOUT:
            message =
              "位置情報の取得がタイムアウトしました。再度お試しください。";
            break;
        }
        setErrorMessage(message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleManualSubmit = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);

    if (!isNaN(lat) && !isNaN(lng)) {
      onLocationObtained({
        lat,
        lng,
        isManual: true,
        memo: manualMemo || undefined,
      });
      setStatus("success");
    } else if (manualMemo) {
      // 緯度経度なしでメモのみ
      onLocationObtained({
        lat: 0,
        lng: 0,
        isManual: true,
        memo: manualMemo,
      });
      setStatus("success");
    } else {
      setErrorMessage("緯度・経度または場所のメモを入力してください。");
    }
  };

  const showManualInput = () => {
    setStatus("manual");
    setErrorMessage("");
  };

  return (
    <div className={cn("grid gap-4", className)}>
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <h3 className="mb-2 font-bold text-foreground">現在地について</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          現在地を使って近くの候補を探します。
          <br />
          <strong>
            位置情報はこの端末内でのみ使います。サーバーには保存しません。
          </strong>
        </p>
      </div>

      {status === "idle" && (
        <div className="grid gap-3">
          <Button
            onClick={handleGetLocation}
            size="lg"
            className="w-full text-lg"
          >
            📍 現在地を取得する
          </Button>
          <Button
            onClick={showManualInput}
            variant="outline"
            size="lg"
            className="w-full"
          >
            手動で入力する
          </Button>
        </div>
      )}

      {status === "loading" && (
        <div className="flex items-center justify-center gap-2 py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
          <span className="text-muted-foreground">位置情報を取得中...</span>
        </div>
      )}

      {status === "success" && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-900">
          <p className="font-medium">✅ 位置情報を取得しました</p>
        </div>
      )}

      {status === "error" && (
        <div className="grid gap-3">
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-900">
            <p className="text-sm">{errorMessage}</p>
          </div>
          <Button onClick={handleGetLocation} variant="outline" size="lg">
            再度取得する
          </Button>
          <Button onClick={showManualInput} variant="outline" size="lg">
            手動で入力する
          </Button>
        </div>
      )}

      {status === "manual" && (
        <div className="grid gap-4 rounded-lg border border-border p-4">
          <h4 className="font-bold text-foreground">手動入力</h4>
          <p className="text-sm text-muted-foreground">
            緯度・経度がわかる場合は入力してください。わからない場合は「今いる場所のメモ」だけでも構いません。
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="manual-lat">緯度</Label>
              <Input
                id="manual-lat"
                type="number"
                step="any"
                placeholder="例: 34.1594"
                value={manualLat}
                onChange={(e) => setManualLat(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manual-lng">経度</Label>
              <Input
                id="manual-lng"
                type="number"
                step="any"
                placeholder="例: 134.5031"
                value={manualLng}
                onChange={(e) => setManualLng(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="manual-memo">今いる場所のメモ</Label>
            <Input
              id="manual-memo"
              type="text"
              placeholder="例: 1番札所の近く、コンビニの前"
              value={manualMemo}
              onChange={(e) => setManualMemo(e.target.value)}
            />
          </div>
          {errorMessage && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}
          <div className="flex gap-2">
            <Button onClick={handleManualSubmit} className="flex-1">
              確定
            </Button>
            <Button
              onClick={() => setStatus("idle")}
              variant="outline"
              className="flex-1"
            >
              戻る
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
