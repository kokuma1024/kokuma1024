import { supabase } from "@/lib/supabase";
import type { Agenda } from "@/types/agenda";
import type { Decision } from "@/types/decision";
import type { Memo } from "@/types/memo";
import type { Transaction } from "@/types/transaction";

// Supabase の snake_case 行と TypeScript の camelCase 型の相互変換を担うデータ層。
// supabase が未設定の環境では呼ばれない（page.tsx 側で分岐する）。

type AgendaRow = {
  id: string;
  title: string;
  reason: string;
  priority: Agenda["priority"];
  risk_level: Agenda["riskLevel"];
  urgency_label: Agenda["urgencyLabel"];
  status: Agenda["status"];
  product_id: string | null;
  due_at: string | null;
  snooze_until: string | null;
  created_at: string;
  updated_at: string;
};

type TransactionRow = {
  id: string;
  type: Transaction["type"];
  amount: number;
  category: string;
  source: string | null;
  memo: string | null;
  occurred_at: string;
  created_at: string;
};

type MemoRow = {
  id: string;
  title: string;
  body: string | null;
  related_agenda_id: string | null;
  created_at: string;
};

function toAgenda(row: AgendaRow): Agenda {
  return {
    id: row.id,
    title: row.title,
    reason: row.reason,
    priority: row.priority,
    riskLevel: row.risk_level,
    urgencyLabel: row.urgency_label,
    status: row.status,
    productId: row.product_id ?? undefined,
    dueAt: row.due_at ?? undefined,
    snoozeUntil: row.snooze_until ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toTransaction(row: TransactionRow): Transaction {
  return {
    id: row.id,
    type: row.type,
    amount: row.amount,
    category: row.category,
    source: row.source ?? undefined,
    memo: row.memo ?? undefined,
    occurredAt: row.occurred_at,
    createdAt: row.created_at,
  };
}

function toMemo(row: MemoRow): Memo {
  return {
    id: row.id,
    title: row.title,
    body: row.body ?? undefined,
    relatedAgendaId: row.related_agenda_id ?? undefined,
    createdAt: row.created_at,
  };
}

export async function fetchAll(): Promise<{
  agendas: Agenda[];
  transactions: Transaction[];
  memos: Memo[];
}> {
  const [agendasRes, transactionsRes, memosRes] = await Promise.all([
    supabase!.from("agendas").select("*"),
    supabase!.from("transactions").select("*"),
    supabase!.from("memos").select("*").order("created_at", { ascending: false }),
  ]);

  if (agendasRes.error) throw agendasRes.error;
  if (transactionsRes.error) throw transactionsRes.error;
  if (memosRes.error) throw memosRes.error;

  return {
    agendas: (agendasRes.data as AgendaRow[]).map(toAgenda),
    transactions: (transactionsRes.data as TransactionRow[]).map(toTransaction),
    memos: (memosRes.data as MemoRow[]).map(toMemo),
  };
}

export async function updateAgendaStatusRemote(
  id: string,
  status: Agenda["status"],
  snoozeUntil?: string
): Promise<void> {
  const { error } = await supabase!
    .from("agendas")
    .update({
      status,
      snooze_until: snoozeUntil ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw error;
}

export async function insertAgendaRemote(agenda: Agenda): Promise<void> {
  const { error } = await supabase!.from("agendas").insert({
    id: agenda.id,
    title: agenda.title,
    reason: agenda.reason,
    priority: agenda.priority,
    risk_level: agenda.riskLevel,
    urgency_label: agenda.urgencyLabel,
    status: agenda.status,
    product_id: agenda.productId ?? null,
    due_at: agenda.dueAt ?? null,
    snooze_until: agenda.snoozeUntil ?? null,
    created_at: agenda.createdAt,
    updated_at: agenda.updatedAt,
  });
  if (error) throw error;
}

export async function insertTransactionRemote(tx: Transaction): Promise<void> {
  const { error } = await supabase!.from("transactions").insert({
    id: tx.id,
    type: tx.type,
    amount: tx.amount,
    category: tx.category,
    source: tx.source ?? null,
    memo: tx.memo ?? null,
    occurred_at: tx.occurredAt,
    created_at: tx.createdAt,
  });
  if (error) throw error;
}

export async function insertDecisionRemote(decision: Decision): Promise<void> {
  const { error } = await supabase!.from("decisions").insert({
    id: decision.id,
    agenda_id: decision.agendaId,
    action: decision.action,
    note: decision.note ?? null,
    decided_by: decision.decidedBy,
    created_at: decision.createdAt,
  });
  if (error) throw error;
}

export async function insertMemoRemote(memo: Memo): Promise<void> {
  const { error } = await supabase!.from("memos").insert({
    id: memo.id,
    title: memo.title,
    body: memo.body ?? null,
    related_agenda_id: memo.relatedAgendaId ?? null,
    created_at: memo.createdAt,
  });
  if (error) throw error;
}
