"use client";

import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { getHarvestLabel } from "@/lib/domain/harvest-rate";

export default function ProductionWaterfallPage() {
  useDemoBootstrap();
  const store = useAppStore();

  return (
    <PageShell
      eyebrow="Production Waterfall"
      title="Derivative Extraction"
      description="Generate default derivatives from parent assets, update statuses, and track harvest rate so no high-quality asset dies as a one-off."
    >
      <div className="space-y-6">
        {store.assets.map((asset) => {
          const derivatives = store.derivatives.filter((item) => item.parentAssetId === asset.id);
          return (
            <SectionCard key={asset.id} title={asset.title} subtitle={`${asset.harvestRate}% harvest · ${getHarvestLabel(asset.harvestRate)}`}>
              <div className="mb-4 flex flex-wrap gap-3">
                <StatusBadge label={asset.format} />
                <StatusBadge label={`${derivatives.length} derivatives`} />
                <Button variant="secondary" onClick={() => store.generateDerivatives(asset.id)}>
                  Generate defaults
                </Button>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {derivatives.map((derivative) => (
                  <div key={derivative.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                    <p className="text-sm text-white">{derivative.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{derivative.type}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(["not_started", "drafted", "edited", "published"] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => store.updateDerivative(derivative.id, { status })}
                          className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${derivative.status === status ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--border-light)] text-[var(--text-secondary)]"}`}
                        >
                          {status.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        })}
      </div>
    </PageShell>
  );
}
