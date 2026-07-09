"use client";

import { Banknote, ListChecks, Scale, Sunrise } from "lucide-react";
import SummaryCard from "@/components/SummaryCard";
import { formatYen } from "@/lib/format";
import type { FinancialMonthly } from "@/types/finance";

type SummaryCardsProps = {
  yesterdayRevenue: number;
  yesterdayDeltaLabel: string;
  finance: FinancialMonthly;
  agendaCount: number;
  totalSignalCount: number;
};

export default function SummaryCards({
  yesterdayRevenue,
  yesterdayDeltaLabel,
  finance,
  agendaCount,
  totalSignalCount,
}: SummaryCardsProps) {
  const hasExpense = finance.expenseTotal > 0;
  const remaining = Math.max(
    finance.idealMonthlyIncome - finance.revenueTotal,
    0
  );

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        label="昨日売上"
        value={formatYen(yesterdayRevenue)}
        icon={Banknote}
        iconClassName="text-positive"
        lines={[{ text: yesterdayDeltaLabel, className: "text-positive" }]}
      />
      <SummaryCard
        label="今月採算"
        value={
          hasExpense ? `達成率 ${finance.profitabilityRate}%` : "達成率 -"
        }
        icon={Scale}
        iconClassName="text-info"
        lines={[
          { text: `報酬 ${formatYen(finance.revenueTotal)}` },
          {
            text: hasExpense
              ? `出費 ${formatYen(finance.expenseTotal)}`
              : "出費なし",
          },
        ]}
      />
      <SummaryCard
        label="理想生活達成率"
        value={`${finance.idealLifeRate}%`}
        icon={Sunrise}
        iconClassName="text-accent"
        lines={[
          { text: `目標月収 ${formatYen(finance.idealMonthlyIncome)}` },
          { text: `残り ${formatYen(remaining)}` },
        ]}
      />
      <SummaryCard
        label="本日の最重要アジェンダ"
        value={`${agendaCount} / ${totalSignalCount}`}
        icon={ListChecks}
        iconClassName="text-warning"
        lines={[
          { text: "AI-VOWが全シグナルから今日の判断対象を抽出しました" },
        ]}
      />
    </section>
  );
}
