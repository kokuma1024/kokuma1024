"use client";

// モーダル内フォームの共通スタイル
export const inputClass =
  "w-full rounded-lg bg-card px-3 py-2 text-sm text-ink placeholder:text-sub/60 outline-none ring-1 ring-transparent transition focus:ring-info";

export function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] text-sub">{label}</span>
      {children}
    </label>
  );
}

export function SubmitButton({ label }: { label: string }) {
  return (
    <button
      type="submit"
      className="mt-2 w-full rounded-lg bg-info px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-info/85"
    >
      {label}
    </button>
  );
}
