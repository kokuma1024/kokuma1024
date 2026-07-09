"use client";

import Modal from "@/components/Modal";
import { defaultAgendaDetail, mockAgendaDetails } from "@/lib/mock-data";
import { formatDueDate } from "@/lib/format";
import type { Agenda } from "@/types/agenda";

const priorityLabels: Record<Agenda["priority"], string> = {
  R: "R（損失リスク）",
  S: "S（最重要）",
  A: "A（重要）",
  B: "B（通常）",
  C: "C（後回し可能）",
};

type DetailModalProps = {
  agenda: Agenda;
  onClose: () => void;
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] text-sub">{label}</p>
      <div className="mt-1 text-sm text-ink">{children}</div>
    </div>
  );
}

export default function DetailModal({ agenda, onClose }: DetailModalProps) {
  const detail = mockAgendaDetails[agenda.id] ?? defaultAgendaDetail;

  return (
    <Modal title={agenda.title} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <Field label="理由">{agenda.reason}</Field>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Field label="優先度">{priorityLabels[agenda.priority]}</Field>
          <Field label="リスクレベル">{agenda.riskLevel}</Field>
          <Field label="期限">
            {agenda.dueAt ? formatDueDate(agenda.dueAt) : "-"}
          </Field>
        </div>

        <div className="rounded-xl bg-card p-4">
          <Field label="AI-VOWの推奨">
            <p className="leading-relaxed">{detail.recommendation}</p>
          </Field>
        </div>

        <Field label="想定される選択肢">
          <ul className="flex flex-col gap-1.5">
            {detail.options.map((option) => (
              <li key={option} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sub" />
                {option}
              </li>
            ))}
          </ul>
        </Field>
      </div>
    </Modal>
  );
}
