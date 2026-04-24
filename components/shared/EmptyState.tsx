export function EmptyState({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--border-light)] bg-[var(--surface)] p-6 text-sm leading-7 text-[var(--text-secondary)]">
      <p className="font-display text-xl text-white">{title}</p>
      <p className="mt-2">{description}</p>
    </div>
  );
}
