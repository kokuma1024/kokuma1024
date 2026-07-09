"use client";

import { CheckCircle2, ChevronRight } from "lucide-react";
import AgendaActionButtons from "@/components/AgendaActionButtons";
import { formatDueDate } from "@/lib/format";
import type { Agenda, AgendaPriority, AgendaStatus } from "@/types/agenda";

const priorityStyles: Record<
  AgendaPriority,
  { label: string; badgeClass: string }
> = {
  R: { label: "損失リスク", badgeClass: "bg-danger/15 text-danger" },
  S: { label: "最重要", badgeClass: "bg-danger/15 text-danger" },
  A: { label: "重要", badgeClass: "bg-warning/15 text-warning" },
  B: { label: "通常", badgeClass: "bg-caution/15 text-caution" },
  C: { label: "後回し可能", badgeClass: "bg-info/15 text-info" },
};

const statusFeedback: Partial<
  Record<AgendaStatus, { title: string; description: string }>
> = {
  delegated: {
    title: "委任済み",
    description: "AI取締役会に判断を依頼しました",
  },
  needs_research: {
    title: "再調査へ回しました",
    description: "AI-VOWが真因と追加情報を整理します",
  },
  snoozed: {
    title: "保留しました",
    description: "明日の朝に再表示します",
  },
};

type AgendaItemProps = {
  agenda: Agenda;
  onDetail: () => void;
  onDelegate: () => void;
  onResearch: () => void;
  onSnooze: () => void;
};

export default function AgendaItem({
  agenda,
  onDetail,
  onDelegate,
  onResearch,
  onSnooze,
}: AgendaItemProps) {
  const priority = priorityStyles[agenda.priority];
  const feedback = statusFeedback[agenda.status];
  const isOpen = agenda.status === "open";

  return (
    <li
      className={`rounded-xl bg-card-strong/50 p-4 transition-opacity ${
        isOpen ? "" : "opacity-70"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${priority.badgeClass}`}
          title={priority.label}
        >
          {agenda.priority}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">{agenda.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-sub">
            {agenda.reason}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-sub">
            <span className="rounded-full bg-card px-2 py-0.5">
              {priority.label}
            </span>
            <span className="rounded-full bg-card px-2 py-0.5">
              {agenda.urgencyLabel}
            </span>
            {agenda.dueAt && <span>期限 {formatDueDate(agenda.dueAt)}</span>}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="text-[11px] text-sub">
            リスク <span className="font-semibold text-ink">{agenda.riskLevel}</span>
          </span>
          <button
            type="button"
            onClick={onDetail}
            aria-label="詳細を開く"
            className="rounded-lg p-1 text-sub transition-colors hover:bg-card hover:text-ink"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="mt-3 pl-12">
        {isOpen ? (
          <AgendaActionButtons
            onDetail={onDetail}
            onDelegate={onDelegate}
            onResearch={onResearch}
            onSnooze={onSnooze}
          />
        ) : (
          feedback && (
            <div className="flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-xs">
              <CheckCircle2 size={14} className="shrink-0 text-positive" />
              <span className="font-semibold text-ink">{feedback.title}</span>
              <span className="text-sub">{feedback.description}</span>
            </div>
          )
        )}
      </div>
    </li>
  );
}
