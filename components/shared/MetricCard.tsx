import { ReactNode } from "react";

export function MetricCard({
  label,
  value,
  detail,
  tone = "default"
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  tone?: "default" | "accent" | "warning";
}) {
  return (
    <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
      <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">{label}</p>
      <p className={`mt-3 text-3xl ${tone === "accent" ? "text-[var(--accent)]" : tone === "warning" ? "text-[var(--warning)]" : "text-white"}`}>
        {value}
      </p>
      {detail ? <div className="mt-2 text-sm text-[var(--text-secondary)]">{detail}</div> : null}
    </div>
  );
}
