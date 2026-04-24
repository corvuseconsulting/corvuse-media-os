import clsx from "clsx";

export function StatusBadge({
  label,
  tone = "neutral"
}: {
  label: string;
  tone?: "neutral" | "accent" | "warning" | "danger";
}) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em]",
        tone === "accent" && "border-[var(--accent)] text-[var(--accent)]",
        tone === "warning" && "border-[var(--warning)] text-[var(--warning)]",
        tone === "danger" && "border-[var(--danger)] text-[var(--danger)]",
        tone === "neutral" && "border-[var(--border-light)] text-[var(--text-secondary)]"
      )}
    >
      {label}
    </span>
  );
}
