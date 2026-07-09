# KOKUMA CEO Cockpit v0.2

AI駆動の小さな会社を**朝5分で確認・判断**するためのダッシュボード。

画面名: **Morning Decision Dashboard（朝の5分判断）**

## v0.1 でできること

- 今日見るべき最大5件の最重要アジェンダを表示（損失リスク案件 `R` は必ず最上位）
- 各アジェンダに対して「詳細」「委任」「再調査」「保留」の4アクション
- 今月採算 / 昨日売上 / 理想生活達成率 / 本日のアジェンダ数のサマリーカード
- 売上・出費の手動記録と今月採算の再計算
- AI-VOWからのひとことアドバイス表示
- アジェンダ追加・完了報告（直近メモへ追加）
- レスポンシブ対応（スマホは1カラム）
- 保留したアジェンダは翌朝6:00を過ぎると自動で再表示

## v0.2: Supabase 永続化

環境変数が設定されていれば **Supabase** をデータストアとして使用し、未設定なら **localStorage** にフォールバックします（`lib/supabase.ts` / `lib/repo.ts` / `lib/storage.ts`）。

テーブル: `agendas` / `transactions` / `decisions` / `memos`（マイグレーション `create_cockpit_tables` 適用済み）。

認証は未導入のため、RLSは有効化しつつ anon キーに全操作を許可する暫定ポリシーです。認証導入時に `user_id` ベースのポリシーへ差し替えてください。

## 起動方法

```bash
npm install
cp .env.example .env.local   # Supabase接続情報を記入（省略時はlocalStorageモード）
npm run dev
```

http://localhost:3000 を開く。

## 技術スタック

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- lucide-react

## ディレクトリ構成

```
app/          ページ（page.tsx がダッシュボード本体）
components/   UIコンポーネント
lib/          モックデータ・採算計算・ソートロジック
types/        Agenda / Transaction / FinancialMonthly / Decision 型定義
```
