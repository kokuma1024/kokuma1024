export type AgendaPriority = "R" | "S" | "A" | "B" | "C";

export type AgendaStatus =
  | "open"
  | "delegated"
  | "needs_research"
  | "snoozed"
  | "done"
  | "archived";

export type UrgencyLabel = "本日" | "48h" | "今週" | "通常" | "保留";

export type Agenda = {
  id: string;
  title: string;
  reason: string;
  priority: AgendaPriority;
  riskLevel: "S" | "A" | "B" | "C";
  urgencyLabel: UrgencyLabel;
  status: AgendaStatus;
  productId?: string;
  dueAt?: string;
  snoozeUntil?: string;
  createdAt: string;
  updatedAt: string;
};

export type AgendaDetail = {
  recommendation: string;
  options: string[];
};
