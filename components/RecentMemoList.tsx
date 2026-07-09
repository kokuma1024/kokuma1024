"use client";

import { StickyNote } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { Memo } from "@/types/memo";

type RecentMemoListProps = {
  memos: Memo[];
  className?: string;
};

export default function RecentMemoList({
  memos,
  className = "",
}: RecentMemoListProps) {
  return (
    <section className={`rounded-2xl bg-card p-5 shadow-card ${className}`}>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
        <StickyNote size={15} className="text-caution" />
        直近メモ
      </h2>
      {memos.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {memos.map((memo) => (
            <li key={memo.id} className="text-xs">
              <p className="text-ink">{memo.title}</p>
              {memo.body && <p className="mt-0.5 text-sub">{memo.body}</p>}
              <p className="mt-0.5 text-[11px] text-sub">
                {formatDateTime(memo.createdAt)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-sub">メモはまだありません。</p>
      )}
    </section>
  );
}
