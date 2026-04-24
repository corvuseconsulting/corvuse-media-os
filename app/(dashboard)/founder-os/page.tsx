"use client";

import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { MetricCard } from "@/components/shared/MetricCard";
import { SectionCard } from "@/components/shared/SectionCard";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { getWorkMode } from "@/lib/domain/work-mode";

export default function FounderOSPage() {
  useDemoBootstrap();
  const store = useAppStore();
  const latestEnergy = store.energyLogs[0]?.score ?? 5;
  const averageEnergy =
    store.energyLogs.reduce((sum, item) => sum + item.score, 0) / Math.max(1, store.energyLogs.length);

  return (
    <PageShell
      eyebrow="Founder OS"
      title="Operator Protection"
      description="Track energy, align the work mode to current capacity, and keep an explicit decision log so founder judgment does not leak away."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="space-y-6">
          <SectionCard title="Energy Log" subtitle="Work mode changes with capacity, not ambition.">
            <form
              className="space-y-4"
              action={(formData) => {
                store.addEnergyLog({
                  score: Number(formData.get("score") || 5),
                  note: String(formData.get("note") || "")
                });
              }}
            >
              <input name="score" type="number" min={1} max={10} defaultValue={7} className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <textarea name="note" placeholder="Optional note" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <Button type="submit">Log energy</Button>
            </form>
          </SectionCard>

          <SectionCard title="Decision Log" subtitle="Capture decisions, reasons, and review dates.">
            <form
              className="space-y-4"
              action={(formData) => {
                store.addDecisionLog({
                  decision: String(formData.get("decision") || ""),
                  domain: String(formData.get("domain") || ""),
                  reason: String(formData.get("reason") || ""),
                  reviewDate: String(formData.get("reviewDate") || ""),
                  status: formData.get("status") as "active" | "reviewed" | "reversed" | "archived"
                });
              }}
            >
              <input name="decision" placeholder="Decision" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="domain" placeholder="Domain" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <textarea name="reason" placeholder="Reason" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="reviewDate" type="date" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <select name="status" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
                {["active", "reviewed", "reversed", "archived"].map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
              <Button type="submit">Create decision log</Button>
            </form>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Energy State" subtitle="Latest score, average score, and current work mode.">
            <div className="grid gap-4 md:grid-cols-3">
              <MetricCard label="Latest score" value={latestEnergy} tone="accent" />
              <MetricCard label="Average score" value={averageEnergy.toFixed(1)} />
              <MetricCard label="Recommended mode" value={getWorkMode(latestEnergy)} />
            </div>
          </SectionCard>

          <SectionCard title="Decision Records" subtitle="Strategic choices worth revisiting.">
            <div className="space-y-4">
              {store.decisionLogs.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                  <p className="text-sm text-white">{item.decision}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{item.reason}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    <span>{item.domain}</span>
                    <span>{item.status}</span>
                    {item.reviewDate ? <span>Review {item.reviewDate}</span> : null}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </PageShell>
  );
}
