"use client";

import { Clock, FileSearch, Search, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type AgendaActionButtonsProps = {
  onDetail: () => void;
  onDelegate: () => void;
  onResearch: () => void;
  onSnooze: () => void;
};

function ActionButton({
  label,
  icon: Icon,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-lg bg-card-strong px-3 py-1.5 text-xs text-sub transition-colors hover:bg-card-strong/70 hover:text-ink"
    >
      <Icon size={13} />
      {label}
    </button>
  );
}

export default function AgendaActionButtons({
  onDetail,
  onDelegate,
  onResearch,
  onSnooze,
}: AgendaActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <ActionButton label="詳細" icon={FileSearch} onClick={onDetail} />
      <ActionButton label="委任" icon={Users} onClick={onDelegate} />
      <ActionButton label="再調査" icon={Search} onClick={onResearch} />
      <ActionButton label="保留" icon={Clock} onClick={onSnooze} />
    </div>
  );
}
