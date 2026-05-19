import { pois, poiCategoryNames, reliabilityDescriptions } from "@/data/pois";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DataPage() {
  return (
    <div className="container mx-auto max-w-screen-md px-4 py-6">
      <h1 className="mb-2 text-2xl font-bold text-foreground">
        🗺️ POIデータ一覧
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        開発用ページです。登録されているサンプルPOIデータを表示しています。
      </p>

      {/* 警告 */}
      <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>⚠️ サンプルデータです</strong>
        <br />
        以下のデータは開発用のサンプルであり、実際の情報とは異なる場合があります。
      </div>

      {/* 統計 */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <div className="text-2xl font-bold text-foreground">{pois.length}</div>
          <div className="text-xs text-muted-foreground">登録POI数</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <div className="text-2xl font-bold text-foreground">
            {new Set(pois.map((p) => p.category)).size}
          </div>
          <div className="text-xs text-muted-foreground">カテゴリ数</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <div className="text-2xl font-bold text-foreground">
            {pois.filter((p) => p.reliability === "A").length}
          </div>
          <div className="text-xs text-muted-foreground">信頼度A</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <div className="text-2xl font-bold text-foreground">
            {pois.filter((p) => p.reliability === "B").length}
          </div>
          <div className="text-xs text-muted-foreground">信頼度B</div>
        </div>
      </div>

      {/* 信頼度の説明 */}
      <div className="mb-6 rounded-lg border border-border bg-card p-4">
        <h2 className="mb-2 font-bold text-foreground">信頼度の意味</h2>
        <div className="grid gap-1 text-sm">
          {Object.entries(reliabilityDescriptions).map(([key, desc]) => (
            <div key={key} className="flex gap-2">
              <span
                className={cn(
                  "inline-block w-6 rounded text-center font-bold",
                  key === "A" && "bg-green-100 text-green-800",
                  key === "B" && "bg-blue-100 text-blue-800",
                  key === "C" && "bg-amber-100 text-amber-800",
                  key === "D" && "bg-red-100 text-red-800"
                )}
              >
                {key}
              </span>
              <span className="text-muted-foreground">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* POI一覧 */}
      <div className="grid gap-3">
        {pois.map((poi) => (
          <div
            key={poi.id}
            className="rounded-lg border border-border bg-card p-4"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <h3 className="font-bold text-foreground">{poi.name}</h3>
              <span
                className={cn(
                  "shrink-0 rounded px-2 py-0.5 text-xs font-medium",
                  poi.reliability === "A" && "bg-green-100 text-green-800",
                  poi.reliability === "B" && "bg-blue-100 text-blue-800",
                  poi.reliability === "C" && "bg-amber-100 text-amber-800",
                  poi.reliability === "D" && "bg-red-100 text-red-800"
                )}
              >
                信頼度{poi.reliability}
              </span>
            </div>

            <div className="grid gap-1 text-sm text-muted-foreground">
              <div className="flex flex-wrap gap-2">
                <span className="rounded bg-secondary px-2 py-0.5 text-secondary-foreground">
                  {poiCategoryNames[poi.category] || poi.category}
                </span>
                {poi.sourceType && (
                  <span className="rounded bg-muted px-2 py-0.5">
                    {poi.sourceType}
                  </span>
                )}
              </div>

              <div>
                📍 {poi.lat.toFixed(4)}, {poi.lng.toFixed(4)}
                {poi.address && ` (${poi.address})`}
              </div>

              {poi.phone && <div>📞 {poi.phone}</div>}
              {poi.openingHours && <div>🕐 {poi.openingHours}</div>}
              {poi.notes && <div>📝 {poi.notes}</div>}
              {poi.safetyNotes && (
                <div className="rounded bg-amber-50 p-1 text-amber-800">
                  ⚠️ {poi.safetyNotes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 戻るボタン */}
      <div className="mt-6 grid gap-3">
        <Link href="/rescue">
          <Button size="lg" className="w-full">
            相談を始める
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline" size="lg" className="w-full">
            トップに戻る
          </Button>
        </Link>
      </div>
    </div>
  );
}
