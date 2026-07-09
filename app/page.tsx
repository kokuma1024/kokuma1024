"use client";

import { useEffect, useMemo, useState } from "react";
import AgendaList from "@/components/AgendaList";
import AgendaModal from "@/components/AgendaModal";
import AiAdviceCard from "@/components/AiAdviceCard";
import AppHeader from "@/components/AppHeader";
import CompletionModal from "@/components/CompletionModal";
import DetailModal from "@/components/DetailModal";
import QuickActions from "@/components/QuickActions";
import RecentMemoList from "@/components/RecentMemoList";
import SummaryCards from "@/components/SummaryCards";
import TransactionModal from "@/components/TransactionModal";
import { deriveUrgencyLabel, sortAgendas, tomorrowMorning } from "@/lib/agenda";
import {
  calculateMonthlyFinance,
  localDateString,
  previousDate,
  sumRevenueOnDate,
} from "@/lib/finance";
import { formatClock } from "@/lib/format";
import {
  fetchAll,
  insertAgendaRemote,
  insertDecisionRemote,
  insertMemoRemote,
  insertTransactionRemote,
  updateAgendaStatusRemote,
} from "@/lib/repo";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  aiVowAdvice,
  idealMonthlyIncome,
  mockAgendas,
  mockMemos,
  mockTransactions,
  mockYesterdayDeltaLabel,
  otherSignalCount,
  referenceDate,
} from "@/lib/mock-data";
import { loadState, saveState } from "@/lib/storage";
import type { Agenda, AgendaStatus } from "@/types/agenda";
import type { Decision, DecisionAction } from "@/types/decision";
import type { Memo } from "@/types/memo";
import type { Transaction, TransactionType } from "@/types/transaction";

const MAX_AGENDAS = 5;

export default function Home() {
  const [agendas, setAgendas] = useState<Agenda[]>(mockAgendas);
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [memos, setMemos] = useState<Memo[]>(mockMemos);

  // このセッション中に判断済みのアジェンダは、フィードバック表示のため一覧に残す
  const [actedIds, setActedIds] = useState<Set<string>>(new Set());

  const [detailAgenda, setDetailAgenda] = useState<Agenda | null>(null);
  const [transactionType, setTransactionType] =
    useState<TransactionType | null>(null);
  const [showAgendaModal, setShowAgendaModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  // SSRとのハイドレーション不一致を避けるため、時刻はマウント後に設定する
  const [lastUpdated, setLastUpdated] = useState("--:--");
  const touchLastUpdated = () => setLastUpdated(formatClock(new Date()));

  // 「今日」の基準日。SSRとの不一致を避けるため初期値はモック基準日とし、マウント後に実日付へ更新
  const [today, setToday] = useState(referenceDate);

  // 保存済み状態の復元はSSR後にしか行えないため、マウント時にまとめて実行する。
  // Supabase設定済みならDBから、未設定ならlocalStorageから読み込む。
   
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    // 保留期限（翌朝）を過ぎたアジェンダは open に戻して再表示する
    const reopenExpired = (items: Agenda[], onReopen?: (id: string) => void) => {
      const now = Date.now();
      return items.map((agenda) => {
        if (
          agenda.status === "snoozed" &&
          agenda.snoozeUntil &&
          new Date(agenda.snoozeUntil).getTime() <= now
        ) {
          onReopen?.(agenda.id);
          return {
            ...agenda,
            status: "open" as const,
            snoozeUntil: undefined,
            updatedAt: new Date().toISOString(),
          };
        }
        return agenda;
      });
    };

    async function load() {
      if (isSupabaseConfigured) {
        try {
          const data = await fetchAll();
          setAgendas(
            reopenExpired(data.agendas, (id) => {
              updateAgendaStatusRemote(id, "open").catch(console.error);
            })
          );
          setTransactions(data.transactions);
          setMemos(data.memos);
        } catch (error) {
          console.error("Supabaseからの読み込みに失敗しました", error);
        }
      } else {
        const stored = loadState();
        if (stored) {
          setAgendas(reopenExpired(stored.agendas));
          setTransactions(stored.transactions);
          setDecisions(stored.decisions);
          setMemos(stored.memos);
        }
      }
      setToday(localDateString(new Date().toISOString()));
      setRestored(true);
      setLastUpdated(formatClock(new Date()));
    }

    load();
  }, []);
   

  // localStorageモードのみ: 復元完了後は変更のたびに保存する
  useEffect(() => {
    if (!restored || isSupabaseConfigured) return;
    saveState({ agendas, transactions, decisions, memos });
  }, [restored, agendas, transactions, decisions, memos]);

  const finance = useMemo(
    () =>
      calculateMonthlyFinance(transactions, idealMonthlyIncome, today.slice(0, 7)),
    [transactions, today]
  );

  const yesterdayRevenue = useMemo(
    () => sumRevenueOnDate(transactions, previousDate(today)),
    [transactions, today]
  );

  const displayedAgendas = useMemo(
    () =>
      sortAgendas(
        agendas.filter(
          (agenda) => agenda.status === "open" || actedIds.has(agenda.id)
        )
      ).slice(0, MAX_AGENDAS),
    [agendas, actedIds]
  );

  const totalSignalCount = otherSignalCount + agendas.length;
  const otherCount = totalSignalCount - displayedAgendas.length;

  function recordDecision(agendaId: string, action: DecisionAction) {
    const decision: Decision = {
      id: `decision-${Date.now()}-${agendaId}`,
      agendaId,
      action,
      decidedBy: "kokuma",
      createdAt: new Date().toISOString(),
    };
    setDecisions((prev) => [...prev, decision]);
    if (isSupabaseConfigured) {
      insertDecisionRemote(decision).catch(console.error);
    }
  }

  function updateAgendaStatus(
    id: string,
    status: AgendaStatus,
    extra: Partial<Agenda> = {}
  ) {
    setAgendas((prev) =>
      prev.map((agenda) =>
        agenda.id === id
          ? {
              ...agenda,
              ...extra,
              status,
              updatedAt: new Date().toISOString(),
            }
          : agenda
      )
    );
    setActedIds((prev) => new Set(prev).add(id));
    if (isSupabaseConfigured) {
      updateAgendaStatusRemote(id, status, extra.snoozeUntil).catch(
        console.error
      );
    }
    touchLastUpdated();
  }

  function handleDelegate(agenda: Agenda) {
    updateAgendaStatus(agenda.id, "delegated");
    recordDecision(agenda.id, "delegate");
  }

  function handleResearch(agenda: Agenda) {
    updateAgendaStatus(agenda.id, "needs_research");
    recordDecision(agenda.id, "research");
  }

  function handleSnooze(agenda: Agenda) {
    updateAgendaStatus(agenda.id, "snoozed", {
      snoozeUntil: tomorrowMorning(),
    });
    recordDecision(agenda.id, "snooze");
  }

  function handleAddAgenda(
    input: Pick<Agenda, "title" | "reason" | "priority"> & {
      dueAt?: string;
      productId?: string;
    }
  ) {
    const now = new Date().toISOString();
    const agenda: Agenda = {
      id: `agenda-${Date.now()}`,
      title: input.title,
      reason: input.reason,
      priority: input.priority,
      riskLevel: input.priority === "R" ? "S" : input.priority,
      urgencyLabel: deriveUrgencyLabel(input.dueAt),
      status: "open",
      productId: input.productId,
      dueAt: input.dueAt,
      createdAt: now,
      updatedAt: now,
    };
    setAgendas((prev) => [...prev, agenda]);
    if (isSupabaseConfigured) {
      insertAgendaRemote(agenda).catch(console.error);
    }
    touchLastUpdated();
  }

  function handleAddTransaction(
    type: TransactionType,
    input: Omit<Transaction, "id" | "createdAt" | "type">
  ) {
    const tx: Transaction = {
      ...input,
      id: `tx-${type}-${Date.now()}`,
      type,
      createdAt: new Date().toISOString(),
    };
    setTransactions((prev) => [...prev, tx]);
    if (isSupabaseConfigured) {
      insertTransactionRemote(tx).catch(console.error);
    }
    touchLastUpdated();
  }

  function handleAddMemo(input: {
    title: string;
    body?: string;
    relatedAgendaId?: string;
  }) {
    const memo: Memo = {
      id: `memo-${Date.now()}`,
      title: input.title,
      body: input.body,
      relatedAgendaId: input.relatedAgendaId,
      createdAt: new Date().toISOString(),
    };
    setMemos((prev) => [memo, ...prev]);
    if (isSupabaseConfigured) {
      insertMemoRemote(memo).catch(console.error);
    }
    touchLastUpdated();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-8">
      <AppHeader lastUpdatedLabel={lastUpdated} />

      <SummaryCards
        yesterdayRevenue={yesterdayRevenue}
        yesterdayDeltaLabel={mockYesterdayDeltaLabel}
        finance={finance}
        agendaCount={displayedAgendas.length}
        totalSignalCount={totalSignalCount}
      />

      {/*
        デスクトップ: 左2カラムにアジェンダ、右にクイックアクション / AI-VOW / 直近メモ
        スマホ: AI-VOW → アジェンダ → クイックアクション → 直近メモ の1カラム
      */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* スマホでのみアジェンダの上に表示 */}
        <AiAdviceCard advice={aiVowAdvice} className="lg:hidden" />

        <div className="lg:col-span-2">
          <AgendaList
            agendas={displayedAgendas}
            otherCount={otherCount}
            onDetail={setDetailAgenda}
            onDelegate={handleDelegate}
            onResearch={handleResearch}
            onSnooze={handleSnooze}
          />
        </div>

        <div className="flex flex-col gap-6">
          <QuickActions
            onAddAgenda={() => setShowAgendaModal(true)}
            onReportDone={() => setShowCompletionModal(true)}
            onAddRevenue={() => setTransactionType("revenue")}
            onAddExpense={() => setTransactionType("expense")}
          />
          <AiAdviceCard advice={aiVowAdvice} className="hidden lg:block" />
          <RecentMemoList memos={memos} />
        </div>
      </div>

      {detailAgenda && (
        <DetailModal
          agenda={detailAgenda}
          onClose={() => setDetailAgenda(null)}
        />
      )}

      {transactionType && (
        <TransactionModal
          type={transactionType}
          onSave={(input) => handleAddTransaction(transactionType, input)}
          onClose={() => setTransactionType(null)}
        />
      )}

      {showAgendaModal && (
        <AgendaModal
          onSave={handleAddAgenda}
          onClose={() => setShowAgendaModal(false)}
        />
      )}

      {showCompletionModal && (
        <CompletionModal
          agendas={agendas}
          onSave={handleAddMemo}
          onClose={() => setShowCompletionModal(false)}
        />
      )}
    </main>
  );
}
