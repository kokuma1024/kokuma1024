"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { FormField, SubmitButton, inputClass } from "@/components/form";
import type { Transaction, TransactionType } from "@/types/transaction";

const config: Record<
  TransactionType,
  { title: string; sourceLabel: string; categories: string[]; submit: string }
> = {
  revenue: {
    title: "売上を記録",
    sourceLabel: "発生元",
    categories: ["広告収益", "販売収益", "受託収益", "その他収益"],
    submit: "売上を保存",
  },
  expense: {
    title: "出費を記録",
    sourceLabel: "用途",
    categories: ["AIツール費", "サーバー費", "外注費", "広告費", "その他出費"],
    submit: "出費を保存",
  },
};

type TransactionModalProps = {
  type: TransactionType;
  onSave: (
    tx: Omit<Transaction, "id" | "createdAt" | "type">
  ) => void;
  onClose: () => void;
};

export default function TransactionModal({
  type,
  onSave,
  onClose,
}: TransactionModalProps) {
  const c = config[type];
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(c.categories[0]);
  const [source, setSource] = useState("");
  const [memo, setMemo] = useState("");
  const [date, setDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) return;

    onSave({
      amount: Math.round(value),
      category,
      source: source.trim() || undefined,
      memo: memo.trim() || undefined,
      occurredAt: `${date}T12:00:00+09:00`,
    });
    onClose();
  };

  return (
    <Modal title={c.title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <FormField label="金額（円）">
          <input
            type="number"
            min={1}
            required
            autoFocus
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="3240"
            className={inputClass}
          />
        </FormField>

        <FormField label="カテゴリ">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            {c.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label={c.sourceLabel}>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder={type === "revenue" ? "Poki" : "ChatGPT / Claude"}
            className={inputClass}
          />
        </FormField>

        <FormField label="メモ">
          <input
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField label="日付">
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </FormField>

        <SubmitButton label={c.submit} />
      </form>
    </Modal>
  );
}
