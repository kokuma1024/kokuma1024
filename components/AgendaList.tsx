"use client";

import AgendaItem from "@/components/AgendaItem";
import type { Agenda } from "@/types/agenda";

type AgendaListProps = {
  agendas: Agenda[];
  otherCount: number;
  onDetail: (agenda: Agenda) => void;
  onDelegate: (agenda: Agenda) => void;
  onResearch: (agenda: Agenda) => void;
  onSnooze: (agenda: Agenda) => void;
};

export default function AgendaList({
  agendas,
  otherCount,
  onDetail,
  onDelegate,
  onResearch,
  onSnooze,
}: AgendaListProps) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-card">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-sm font-semibold text-ink">
          本日の最重要アジェンダ
        </h2>
        <span className="text-xs text-sub">最大5件</span>
      </div>

      {agendas.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {agendas.map((agenda) => (
            <AgendaItem
              key={agenda.id}
              agenda={agenda}
              onDetail={() => onDetail(agenda)}
              onDelegate={() => onDelegate(agenda)}
              onResearch={() => onResearch(agenda)}
              onSnooze={() => onSnooze(agenda)}
            />
          ))}
        </ul>
      ) : (
        <p className="py-8 text-center text-sm text-sub">
          本日の判断はすべて完了しました。
        </p>
      )}

      {otherCount > 0 && (
        <p className="mt-4 text-center text-xs text-sub">
          その他 {otherCount}件
        </p>
      )}
    </section>
  );
}
