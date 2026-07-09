"use client";

import { Sparkles } from "lucide-react";

type AiAdviceCardProps = {
  advice: string;
  className?: string;
};

export default function AiAdviceCard({ advice, className = "" }: AiAdviceCardProps) {
  return (
    <section className={`rounded-2xl bg-card p-5 shadow-card ${className}`}>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
        <Sparkles size={15} className="text-accent" />
        AI-VOWからのひとこと
      </h2>
      <p className="text-sm leading-relaxed text-sub">{advice}</p>
    </section>
  );
}
