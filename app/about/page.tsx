import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Disclaimer } from "@/components/disclaimer";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-screen-md px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold text-foreground">
        📖 お遍路AIレスキューについて
      </h1>

      <div className="grid gap-6">
        {/* サービス概要 */}
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            このサービスは何ですか？
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            お遍路中に「どうしよう」と不安になった時、現在地周辺の情報を整理して、
            次の一手を考える手助けをするプロトタイプです。
          </p>
        </section>

        {/* 対象ユーザー */}
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            誰のためのサービスですか？
          </h2>
          <ul className="list-inside list-disc leading-relaxed text-muted-foreground">
            <li>お遍路初心者</li>
            <li>歩き遍路・ひとり遍路・区切り打ちの方</li>
            <li>道中で「どうしよう」と不安になった方</li>
          </ul>
        </section>

        {/* できること */}
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            何ができますか？
          </h2>
          <ul className="list-inside list-disc leading-relaxed text-muted-foreground">
            <li>困りごとのカテゴリを選択</li>
            <li>現在地を取得して周辺の候補を検索</li>
            <li>緊急度に応じた安全メッセージを表示</li>
            <li>次の一手を提案</li>
            <li>家族に送る文面を生成</li>
            <li>相談履歴を保存</li>
          </ul>
        </section>

        {/* できないこと */}
        <section className="rounded-lg border border-red-200 bg-red-50 p-4">
          <h2 className="mb-3 text-lg font-bold text-red-900">
            ⚠️ できないこと（重要）
          </h2>
          <ul className="list-inside list-disc leading-relaxed text-red-800">
            <li>
              <strong>救助サービスではありません</strong>
            </li>
            <li>安全を保証しません</li>
            <li>医療診断はできません</li>
            <li>宿の空室は保証しません</li>
            <li>「絶対ここへ行け」とは言いません</li>
          </ul>
        </section>

        {/* 技術について */}
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            🛠️ 技術について（0円MVP）
          </h2>
          <p className="mb-3 leading-relaxed text-muted-foreground">
            このサービスは外部の有料APIを使わずに動作するプロトタイプです。
          </p>
          <ul className="list-inside list-disc leading-relaxed text-muted-foreground">
            <li>外部AI API: 不使用（ルールベース）</li>
            <li>地図API: 不使用（Haversine距離計算）</li>
            <li>データベース: 不使用（localStorage）</li>
            <li>POIデータ: サンプルデータ</li>
          </ul>
        </section>

        {/* プライバシー */}
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            🔒 プライバシーについて
          </h2>
          <ul className="list-inside list-disc leading-relaxed text-muted-foreground">
            <li>位置情報はこの端末内でのみ使用します</li>
            <li>サーバーには位置情報を保存しません</li>
            <li>相談履歴はお使いの端末内（localStorage）に保存されます</li>
          </ul>
        </section>

        {/* サンプルデータについて */}
        <section className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h2 className="mb-3 text-lg font-bold text-blue-900">
            📍 サンプルデータについて
          </h2>
          <p className="leading-relaxed text-blue-800">
            現在表示される施設情報は<strong>サンプルデータ</strong>
            です。四国八十八ヶ所の1番〜17番周辺を想定していますが、
            実際の情報とは異なる場合があります。
            <br />
            <br />
            本番運用には、実データの整備、経験者によるレビュー、
            法務・プライバシー確認が必要です。
          </p>
        </section>

        {/* 緊急時の連絡先 */}
        <section className="rounded-lg border border-red-200 bg-red-50 p-4">
          <h2 className="mb-3 text-lg font-bold text-red-900">
            🆘 緊急時の連絡先
          </h2>
          <div className="grid gap-2 text-red-800">
            <p>
              <strong>救急:</strong> 119
            </p>
            <p>
              <strong>警察:</strong> 110
            </p>
            <p className="text-sm">
              危険を感じる場合、体調不良が強い場合、道に迷った場合は、
              このサービスではなく上記に連絡してください。
            </p>
          </div>
        </section>

        {/* 注意書き */}
        <Disclaimer />

        {/* CTAボタン */}
        <div className="grid gap-3">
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
    </div>
  );
}
