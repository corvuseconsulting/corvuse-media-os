import Link from "next/link";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";

export function BottleneckCard({
  label,
  why,
  fix,
  screen
}: {
  label: string;
  why: string;
  fix: string;
  screen: string;
}) {
  return (
    <SectionCard title="Current Bottleneck" subtitle="The main operational constraint right now.">
      <p className="text-xl text-white">{label}</p>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{why}</p>
      <div className="mt-4 rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Recommended fix</p>
        <p className="mt-2 text-sm leading-7 text-white">{fix}</p>
      </div>
      <Link href={"/" as any} className="mt-4 inline-block">
        <Button variant="secondary">Go to relevant screen</Button>
      </Link>
    </SectionCard>
  );
}
