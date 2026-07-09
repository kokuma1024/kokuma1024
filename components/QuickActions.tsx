"use client";

import {
  CheckCheck,
  CirclePlus,
  PiggyBank,
  ReceiptText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type QuickActionsProps = {
  onAddAgenda: () => void;
  onReportDone: () => void;
  onAddRevenue: () => void;
  onAddExpense: () => void;
};

function QuickActionButton({
  label,
  icon: Icon,
  iconClassName,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  iconClassName: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-xl bg-card-strong/60 px-3 py-4 text-xs text-sub transition-colors hover:bg-card-strong hover:text-ink"
    >
      <Icon size={18} className={iconClassName} />
      {label}
    </button>
  );
}

export default function QuickActions({
  onAddAgenda,
  onReportDone,
  onAddRevenue,
  onAddExpense,
}: QuickActionsProps) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-card">
      <h2 className="mb-4 text-sm font-semibold text-ink">クイックアクション</h2>
      <div className="grid grid-cols-2 gap-3">
        <QuickActionButton
          label="アジェンダ追加"
          icon={CirclePlus}
          iconClassName="text-info"
          onClick={onAddAgenda}
        />
        <QuickActionButton
          label="完了報告"
          icon={CheckCheck}
          iconClassName="text-positive"
          onClick={onReportDone}
        />
        <QuickActionButton
          label="売上記録"
          icon={PiggyBank}
          iconClassName="text-positive"
          onClick={onAddRevenue}
        />
        <QuickActionButton
          label="出費記録"
          icon={ReceiptText}
          iconClassName="text-warning"
          onClick={onAddExpense}
        />
      </div>
    </section>
  );
}
