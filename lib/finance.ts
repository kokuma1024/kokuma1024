import type { FinancialMonthly } from "@/types/finance";
import type { Transaction } from "@/types/transaction";

/** ISO文字列を閲覧環境のローカル日付（YYYY-MM-DD）にする */
export function localDateString(iso: string): string {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function calculateMonthlyFinance(
  transactions: Transaction[],
  idealMonthlyIncome: number,
  month: string
): FinancialMonthly {
  // 対象月に発生した取引のみ集計する（データが月をまたいで蓄積されるため）
  const monthly = transactions.filter((tx) =>
    localDateString(tx.occurredAt).startsWith(month)
  );

  const revenueTotal = monthly
    .filter((tx) => tx.type === "revenue")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const expenseTotal = monthly
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);

  // 出費0円のときは Infinity を扱わず 0 とし、UI側で「-」を表示する
  const profitabilityRate =
    expenseTotal > 0 ? Math.round((revenueTotal / expenseTotal) * 100) : 0;

  const idealLifeRate =
    idealMonthlyIncome > 0
      ? Math.round((revenueTotal / idealMonthlyIncome) * 1000) / 10
      : 0;

  return {
    id: "current-month",
    month,
    revenueTotal,
    expenseTotal,
    profitabilityRate,
    idealMonthlyIncome,
    idealLifeRate,
    updatedAt: new Date().toISOString(),
  };
}

/** 指定日（YYYY-MM-DD）に発生した売上の合計 */
export function sumRevenueOnDate(
  transactions: Transaction[],
  date: string
): number {
  return transactions
    .filter(
      (tx) => tx.type === "revenue" && localDateString(tx.occurredAt) === date
    )
    .reduce((sum, tx) => sum + tx.amount, 0);
}

/** YYYY-MM-DD の前日を返す */
export function previousDate(date: string): string {
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
