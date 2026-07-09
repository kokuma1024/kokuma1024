"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { FormField, SubmitButton, inputClass } from "@/components/form";
import type { Agenda, AgendaPriority } from "@/types/agenda";

const priorityOptions: { value: AgendaPriority; label: string }[] = [
  { value: "R", label: "R（損失リスク）" },
  { value: "S", label: "S（最重要）" },
  { value: "A", label: "A（重要）" },
  { value: "B", label: "B（通常）" },
  { value: "C", label: "C（後回し可能）" },
];

const productOptions = [
  { value: "", label: "なし" },
  { value: "poki-game", label: "Pokiゲーム" },
  { value: "taskinoko", label: "タスキノコ" },
  { value: "ai-vow", label: "AI-VOW" },
];

type AgendaModalProps = {
  onSave: (
    input: Pick<Agenda, "title" | "reason" | "priority"> & {
      dueAt?: string;
      productId?: string;
    }
  ) => void;
  onClose: () => void;
};

export default function AgendaModal({ onSave, onClose }: AgendaModalProps) {
  const [title, setTitle] = useState("");
  const [reason, setReason] = useState("");
  const [priority, setPriority] = useState<AgendaPriority>("B");
  const [due, setDue] = useState("");
  const [productId, setProductId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      reason: reason.trim(),
      priority,
      dueAt: due ? `${due}T23:59:00+09:00` : undefined,
      productId: productId || undefined,
    });
    onClose();
  };

  return (
    <Modal title="アジェンダを追加" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <FormField label="タイトル">
          <input
            type="text"
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="判断すべきことを一行で"
            className={inputClass}
          />
        </FormField>

        <FormField label="理由">
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            placeholder="なぜ今日判断すべきか"
            className={inputClass}
          />
        </FormField>

        <FormField label="優先度">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as AgendaPriority)}
            className={inputClass}
          >
            {priorityOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="期限">
          <input
            type="date"
            value={due}
            onChange={(e) => setDue(e.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField label="関連プロダクト">
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className={inputClass}
          >
            {productOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </FormField>

        <SubmitButton label="アジェンダを追加" />
      </form>
    </Modal>
  );
}
