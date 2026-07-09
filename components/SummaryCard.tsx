import type { LucideIcon } from "lucide-react";

type SummaryCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconClassName?: string;
  /** 値の下に添える補足行 */
  lines?: { text: string; className?: string }[];
};

export default function SummaryCard({
  label,
  value,
  icon: Icon,
  iconClassName = "text-info",
  lines = [],
}: SummaryCardProps) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs text-sub">{label}</span>
        <Icon size={16} className={iconClassName} />
      </div>
      <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
      {lines.map((line) => (
        <p
          key={line.text}
          className={`mt-1 text-xs ${line.className ?? "text-sub"}`}
        >
          {line.text}
        </p>
      ))}
    </div>
  );
}
