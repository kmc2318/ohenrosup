"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HistoryItem } from "@/lib/types";
import { getHistory, deleteHistoryItem, clearHistory } from "@/lib/storage";
import { categoryNames } from "@/lib/rescue-logic";
import { cn } from "@/lib/utils";

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setHistory(getHistory());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm("この履歴を削除しますか？")) {
      deleteHistoryItem(id);
      setHistory(getHistory());
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm("すべての履歴を削除しますか？この操作は取り消せません。")) {
      clearHistory();
      setHistory([]);
      setSelectedItem(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const severityLabel = {
    red: { text: "緊急", className: "bg-red-100 text-red-800" },
    yellow: { text: "注意", className: "bg-amber-100 text-amber-800" },
    green: { text: "通常", className: "bg-green-100 text-green-800" },
  };

  if (!isClient) {
    return (
      <div className="container mx-auto max-w-screen-md px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-screen-md px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">📜 相談履歴</h1>
        {history.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleClearAll}>
            すべて削除
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <p className="mb-4 text-muted-foreground">
            まだ相談履歴がありません。
          </p>
          <Link href="/rescue">
            <Button>相談を始める</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {/* 履歴一覧 */}
          {!selectedItem && (
            <div className="grid gap-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={cn(
                          "inline-block rounded px-2 py-0.5 text-xs font-medium",
                          severityLabel[item.severity].className
                        )}
                      >
                        {severityLabel[item.severity].text}
                      </span>
                      <h3 className="mt-1 font-bold text-foreground">
                        {categoryNames[item.category]}
                      </h3>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(item.createdAt)}
                    </span>
                  </div>

                  {item.userNote && (
                    <p className="mb-3 text-sm text-muted-foreground line-clamp-2">
                      {item.userNote}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedItem(item)}
                      className="flex-1"
                    >
                      詳細を見る
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      削除
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 詳細表示 */}
          {selectedItem && (
            <div className="grid gap-4">
              <Button
                variant="outline"
                onClick={() => setSelectedItem(null)}
                className="w-fit"
              >
                ← 一覧に戻る
              </Button>

              <div className="rounded-lg border border-border bg-card p-4">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded px-2 py-0.5 text-xs font-medium",
                        severityLabel[selectedItem.severity].className
                      )}
                    >
                      {severityLabel[selectedItem.severity].text}
                    </span>
                    <h2 className="mt-1 text-xl font-bold text-foreground">
                      {categoryNames[selectedItem.category]}
                    </h2>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(selectedItem.createdAt)}
                  </span>
                </div>

                {selectedItem.userNote && (
                  <div className="mb-4">
                    <h3 className="mb-1 font-bold text-foreground">状況メモ</h3>
                    <p className="text-muted-foreground">
                      {selectedItem.userNote}
                    </p>
                  </div>
                )}

                {selectedItem.lat && selectedItem.lng && (
                  <div className="mb-4">
                    <h3 className="mb-1 font-bold text-foreground">位置情報</h3>
                    <p className="text-sm text-muted-foreground">
                      緯度: {selectedItem.lat}, 経度: {selectedItem.lng}
                    </p>
                    <a
                      href={`https://www.google.com/maps?q=${selectedItem.lat},${selectedItem.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary underline"
                    >
                      Google Mapで開く
                    </a>
                  </div>
                )}

                {selectedItem.recommendedPois.length > 0 && (
                  <div className="mb-4">
                    <h3 className="mb-2 font-bold text-foreground">
                      表示された候補
                    </h3>
                    <ul className="grid gap-2 text-sm">
                      {selectedItem.recommendedPois.map((poi) => (
                        <li
                          key={poi.poiId}
                          className="rounded bg-muted p-2 text-muted-foreground"
                        >
                          {poi.rank}. {poi.name}（{poi.category}、約
                          {poi.distanceMeters}m）
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="mb-2 font-bold text-foreground">
                    家族に送った文面
                  </h3>
                  <pre className="whitespace-pre-wrap rounded bg-muted p-3 text-sm text-muted-foreground font-sans">
                    {selectedItem.familyMessage}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-6">
        <Link href="/rescue">
          <Button size="lg" className="w-full">
            新しい相談を始める
          </Button>
        </Link>
      </div>
    </div>
  );
}
