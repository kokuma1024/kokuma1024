import type { Agenda } from "@/types/agenda";
import type { Decision } from "@/types/decision";
import type { Memo } from "@/types/memo";
import type { Transaction } from "@/types/transaction";

// v0.2 で Supabase に移行するまでの暫定永続化（ブラウザ localStorage）
const STORAGE_KEY = "kokuma-cockpit-v0.1";

export type PersistedState = {
  agendas: Agenda[];
  transactions: Transaction[];
  decisions: Decision[];
  memos: Memo[];
};

export function loadState(): PersistedState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (!Array.isArray(parsed.agendas) || !Array.isArray(parsed.transactions)) {
      return null;
    }
    return {
      agendas: parsed.agendas,
      transactions: parsed.transactions,
      decisions: Array.isArray(parsed.decisions) ? parsed.decisions : [],
      memos: Array.isArray(parsed.memos) ? parsed.memos : [],
    };
  } catch {
    return null;
  }
}

export function saveState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 容量超過・プライベートモード等では永続化を諦める（画面動作は継続）
  }
}
