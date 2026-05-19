import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SafetyNotice } from "@/components/safety-notice";

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-screen-md px-4 py-8">
      <div className="flex flex-col items-center gap-8 text-center">
        {/* ヒーローセクション */}
        <div className="flex flex-col items-center gap-4">
          <span className="text-6xl" aria-hidden="true">
            🚶
          </span>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            お遍路AIレスキュー
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            お遍路中の「どうしよう」を、
            <br />
            現在地から整理します。
          </p>
        </div>

        {/* 注意書き */}
        <SafetyNotice className="w-full max-w-md" />

        {/* メインCTA */}
        <Link href="/rescue" className="w-full max-w-md">
          <Button size="lg" className="w-full text-lg py-6">
            困りごとを選ぶ
          </Button>
        </Link>

        {/* サブリンク */}
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <Link
            href="/history"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            📜 相談履歴を見る
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            📖 サービス説明
          </Link>
          <Link
            href="/data"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            🗺️ POIデータ
          </Link>
        </div>

        {/* MVP注記 */}
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          <p>
            <strong>🛠️ 0円MVP版</strong>
          </p>
          <p className="mt-1 text-xs">
            このサービスは無料APIのみで動作するプロトタイプです。
            <br />
            表示される施設情報はサンプルデータであり、実際の情報とは異なる場合があります。
          </p>
        </div>
      </div>
    </div>
  );
}
