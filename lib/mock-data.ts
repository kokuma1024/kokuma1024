import type { Agenda, AgendaDetail } from "@/types/agenda";
import type { Memo } from "@/types/memo";
import type { Transaction } from "@/types/transaction";

// v0.1 のモック基準日（「今日」）。v0.2 で実データに置き換える。
export const referenceDate = "2026-07-09";

// AI-VOW が走査した全シグナル数のうち、表示対象外の件数（モック値）
export const otherSignalCount = 40;

// 目標月収（理想生活達成率の分母）
export const idealMonthlyIncome = 1_200_000;

// 前日比（前々日データがないため v0.1 ではモック値）
export const mockYesterdayDeltaLabel = "前日比 +12%";

export const aiVowAdvice =
  "損失リスクの高い案件を先に処理しましょう。迷う案件は再調査へ回し、公開判断は今日中に方向だけ決めるのが安全です。";

export const mockAgendas: Agenda[] = [
  {
    id: "agenda-risk-001",
    title: "損失リスクの対応を進める",
    reason: "Poki提出の期限が本日中。遅延で1週間の機会損失リスク。",
    priority: "R",
    riskLevel: "S",
    urgencyLabel: "本日",
    status: "open",
    productId: "poki-game",
    dueAt: "2026-07-09T23:59:00+09:00",
    createdAt: "2026-07-09T06:00:00+09:00",
    updatedAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "agenda-taskinoko-001",
    title: "タスキノコを今週公開するか検討する",
    reason: "完成度より市場反応の取得を優先すべきタイミング。",
    priority: "S",
    riskLevel: "S",
    urgencyLabel: "48h",
    status: "open",
    productId: "taskinoko",
    dueAt: "2026-07-11T23:59:00+09:00",
    createdAt: "2026-07-09T06:00:00+09:00",
    updatedAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "agenda-poki-001",
    title: "Pokiゲーム1本目を優先するか？",
    reason: "収益化までの距離が最短。検証サイクルを加速。",
    priority: "A",
    riskLevel: "A",
    urgencyLabel: "今週",
    status: "open",
    productId: "poki-game",
    createdAt: "2026-07-09T06:00:00+09:00",
    updatedAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "agenda-ai-vow-001",
    title: "AI-VOW構想の整理を今週やるか？",
    reason: "売上化まで遠く、思考リソースを奪う可能性あり。",
    priority: "B",
    riskLevel: "B",
    urgencyLabel: "通常",
    status: "open",
    productId: "ai-vow",
    createdAt: "2026-07-09T06:00:00+09:00",
    updatedAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "agenda-ui-001",
    title: "タスキノコのUI改善を進めるか？",
    reason: "現状のままでも検証は可能。後回しの選択肢もあり。",
    priority: "C",
    riskLevel: "C",
    urgencyLabel: "通常",
    status: "open",
    productId: "taskinoko",
    createdAt: "2026-07-09T06:00:00+09:00",
    updatedAt: "2026-07-09T06:00:00+09:00",
  },
];

// 詳細モーダル用の AI-VOW 推奨・選択肢（v0.1 はモック）
export const mockAgendaDetails: Record<string, AgendaDetail> = {
  "agenda-risk-001": {
    recommendation:
      "本日中の提出を最優先。完成度が不足していても、まず提出して審査キューに乗せることを推奨します。",
    options: [
      "今すぐ提出作業に着手する",
      "AI取締役会に提出可否の最終確認を委任する",
      "提出を見送り、1週間の機会損失を受け入れる",
    ],
  },
  "agenda-taskinoko-001": {
    recommendation:
      "完成度80%でも今週公開し、市場反応を先に取得することを推奨します。方向だけ今日中に決めましょう。",
    options: [
      "今週公開すると決める",
      "公開範囲を限定してソフトローンチする",
      "再調査に回して判断材料を増やす",
    ],
  },
  "agenda-poki-001": {
    recommendation:
      "収益化までの距離が最短のため、今週の主力リソースを割り当てることを推奨します。",
    options: ["主力タスクに昇格させる", "現状の優先度を維持する", "保留して明日再判断する"],
  },
  "agenda-ai-vow-001": {
    recommendation:
      "売上に直結しないため、今週は着手せず思考メモだけ残すことを推奨します。",
    options: ["今週は着手しない", "30分だけ構想メモを書く", "AI取締役会に構想整理を委任する"],
  },
  "agenda-ui-001": {
    recommendation:
      "検証に支障がない限り後回しで問題ありません。公開判断の後に再評価しましょう。",
    options: ["後回しにする", "公開前に最低限の修正だけ行う", "保留して明日再判断する"],
  },
};

export const defaultAgendaDetail: AgendaDetail = {
  recommendation:
    "AI-VOWの分析待ちです。判断に迷う場合は再調査に回してください。",
  options: ["自分で判断する", "AI取締役会に委任する", "再調査に回す", "保留する"],
};

export const mockTransactions: Transaction[] = [
  {
    id: "tx-revenue-001",
    type: "revenue",
    amount: 3240,
    category: "広告収益",
    source: "Poki",
    memo: "昨日売上",
    occurredAt: "2026-07-08T12:00:00+09:00",
    createdAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "tx-revenue-002",
    type: "revenue",
    amount: 39560,
    category: "その他収益",
    source: "manual",
    memo: "今月累計調整",
    occurredAt: "2026-07-01T12:00:00+09:00",
    createdAt: "2026-07-09T06:00:00+09:00",
  },
  {
    id: "tx-expense-001",
    type: "expense",
    amount: 16800,
    category: "AIツール費",
    source: "ChatGPT / Claude / Codex",
    memo: "今月AI関連固定費",
    occurredAt: "2026-07-01T09:00:00+09:00",
    createdAt: "2026-07-09T06:00:00+09:00",
  },
];

export const mockMemos: Memo[] = [
  {
    id: "memo-001",
    title: "Pokiゲームのビルドを提出前チェックまで完了",
    createdAt: "2026-07-08T22:40:00+09:00",
  },
  {
    id: "memo-002",
    title: "タスキノコのLPコピーを2案作成",
    createdAt: "2026-07-08T18:10:00+09:00",
  },
  {
    id: "memo-003",
    title: "AIツール費の棚卸し（解約候補なし）",
    createdAt: "2026-07-07T09:30:00+09:00",
  },
];
