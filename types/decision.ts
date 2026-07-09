export type DecisionAction =
  | "detail"
  | "delegate"
  | "research"
  | "snooze"
  | "done";

export type Decision = {
  id: string;
  agendaId: string;
  action: DecisionAction;
  note?: string;
  decidedBy: "kokuma" | "ai_board" | "ai_vow";
  createdAt: string;
};
