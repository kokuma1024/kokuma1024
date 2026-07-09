"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { FormField, SubmitButton, inputClass } from "@/components/form";
import type { Agenda } from "@/types/agenda";

type CompletionModalProps = {
  agendas: Agenda[];
  onSave: (input: {
    title: string;
    body?: string;
    relatedAgendaId?: string;
  }) => void;
  onClose: () => void;
};

export default function CompletionModal({
  agendas,
  onSave,
  onClose,
}: CompletionModalProps) {
  const [title, setTitle] = useState("");
  const [relatedAgendaId, setRelatedAgendaId] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      body: body.trim() || undefined,
      relatedAgendaId: relatedAgendaId || undefined,
    });
    onClose();
  };

  return (
    <Modal title="完了報告" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <FormField label="完了内容">
          <input
            type="text"
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="完了したことを一行で"
            className={inputClass}
          />
        </FormField>

        <FormField label="関連アジェンダ">
          <select
            value={relatedAgendaId}
            onChange={(e) => setRelatedAgendaId(e.target.value)}
            className={inputClass}
          >
            <option value="">なし</option>
            {agendas.map((agenda) => (
              <option key={agenda.id} value={agenda.id}>
                {agenda.title}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="メモ">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={2}
            className={inputClass}
          />
        </FormField>

        <SubmitButton label="直近メモに追加" />
      </form>
    </Modal>
  );
}
