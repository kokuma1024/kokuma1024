"use client";

import { Bot } from "lucide-react";

type AppHeaderProps = {
  lastUpdatedLabel: string;
};

export default function AppHeader({ lastUpdatedLabel }: AppHeaderProps) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-wide text-ink">
          KOKUMA CEO
        </h1>
        <p className="mt-1 text-sm text-sub">
          AI駆動の小さな会社を育てる、今日という一日。
        </p>
      </div>
      <div className="flex items-center gap-4 text-xs text-sub">
        <span>最終更新 {lastUpdatedLabel}</span>
        <span className="flex items-center gap-1.5 rounded-full bg-card-strong px-3 py-1.5 text-ink">
          <Bot size={14} className="text-accent" />
          AI-VOW 稼働中
        </span>
      </div>
    </header>
  );
}
