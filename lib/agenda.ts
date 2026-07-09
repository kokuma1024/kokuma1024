import type { Agenda, AgendaPriority, UrgencyLabel } from "@/types/agenda";

const priorityOrder: Record<AgendaPriority, number> = {
  R: 0,
  S: 1,
  A: 2,
  B: 3,
  C: 4,
};

export function sortAgendas(agendas: Agenda[]): Agenda[] {
  return [...agendas].sort((a, b) => {
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];

    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    if (a.dueAt && b.dueAt) {
      return new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime();
    }

    if (a.dueAt) return -1;
    if (b.dueAt) return 1;

    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
}

export function getTopAgendas(agendas: Agenda[], limit = 5): Agenda[] {
  return sortAgendas(
    agendas.filter((agenda) => agenda.status === "open")
  ).slice(0, limit);
}

/** 期限から緊急度ラベルを導出する（アジェンダ追加時に使用） */
export function deriveUrgencyLabel(
  dueAt: string | undefined,
  now: Date = new Date()
): UrgencyLabel {
  if (!dueAt) return "通常";

  const diffMs = new Date(dueAt).getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours <= 24) return "本日";
  if (diffHours <= 48) return "48h";
  if (diffHours <= 24 * 7) return "今週";
  return "通常";
}

/** 翌朝6:00（保留の再表示時刻） */
export function tomorrowMorning(now: Date = new Date()): string {
  const d = new Date(now);
  d.setDate(d.getDate() + 1);
  d.setHours(6, 0, 0, 0);
  return d.toISOString();
}
