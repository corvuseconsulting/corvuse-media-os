"use client";

import { useMemo } from "react";
import { NextBestAssetCard } from "@/components/command-center/NextBestAssetCard";
import { BottleneckCard } from "@/components/command-center/BottleneckCard";
import { PortfolioHealthCard } from "@/components/command-center/PortfolioHealthCard";
import { RecommendationsCard } from "@/components/command-center/RecommendationsCard";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { EmptyState } from "@/components/shared/EmptyState";
import { MetricCard } from "@/components/shared/MetricCard";
import { SectionCard } from "@/components/shared/SectionCard";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { deriveDashboard } from "@/lib/data/selectors";
import { calculateSignalScore } from "@/lib/domain/scoring";
import { formatCurrency, formatPercent, titleCase } from "@/lib/utils/format";

export default function CommandCenterPage() {
  useDemoBootstrap();
  const store = useAppStore();

  const dashboard = useMemo(
    () =>
      deriveDashboard({
        profile: store.profile,
        activeOfferId: store.activeOfferId,
        signals: store.signals,
        offers: store.offers,
        assets: store.assets,
        assetSignals: store.assetSignals,
        derivatives: store.derivatives,
        proofItems: store.proofItems,
        revenueEvents: store.revenueEvents,
        energyLogs: store.energyLogs,
        recommendations: store.recommendations,
        decisionLogs: store.decisionLogs
      }),
    [store]
  );

  const candidate = dashboard.nextBestAsset;

  if (!store.hydrated) {
    return <div className="text-sm text-[var(--text-secondary)]">Loading demo workspace…</div>;
  }

  return (
    <PageShell
      eyebrow="Command Center"
      title="What is the highest-leverage asset to create next?"
      description="This cockpit ranks the next strategic asset using market signal strength, proof coverage, offer relevance, harvest potential, and founder energy."
      actions={
        <>
          <Button variant="secondary" onClick={() => store.resetDemoData()}>
            Reset demo data
          </Button>
          <Button onClick={() => store.createAssetFromSignal(candidate?.sourceSignalId ?? "")}>
            Create from recommendation
          </Button>
        </>
      }
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <NextBestAssetCard
          candidate={candidate}
          onCreateAsset={() => candidate?.sourceSignalId && store.createAssetFromSignal(candidate.sourceSignalId)}
          onGenerateDerivatives={() => {
            const topAsset = store.assets.find((asset) => asset.title === candidate?.title) ?? store.assets[0];
            if (topAsset) store.generateDerivatives(topAsset.id);
          }}
          onMarkInProgress={() => {
            const topAsset = store.assets.find((asset) => asset.title === candidate?.title);
            if (topAsset) store.updateAsset(topAsset.id, { status: "scripted" });
          }}
          onMarkComplete={() => {
            const topAsset = store.assets.find((asset) => asset.title === candidate?.title);
            if (topAsset) store.updateAsset(topAsset.id, { status: "published" });
          }}
        />

        <BottleneckCard {...dashboard.bottleneck} />
        <PortfolioHealthCard distribution={dashboard.pillarDistribution} />

        <SectionCard title="Production Harvest Rate" subtitle="Extraction performance from parent assets.">
          <div className="grid gap-4 md:grid-cols-2">
            <MetricCard label="Parent assets" value={store.assets.length} />
            <MetricCard label="Derivative assets" value={store.derivatives.length} />
            <MetricCard
              label="Average harvest rate"
              value={formatPercent(
                store.assets.reduce((sum, asset) => sum + asset.harvestRate, 0) / Math.max(1, store.assets.length)
              )}
              tone="accent"
            />
            <MetricCard
              label="Under-harvested"
              value={dashboard.underHarvestedAssets.length}
              detail={dashboard.underHarvestedAssets[0]?.title ?? "No parent asset flagged"}
            />
          </div>
        </SectionCard>

        <SectionCard title="Revenue Snapshot" subtitle="Commercial outcomes connected to assets and offers.">
          <div className="grid gap-4 md:grid-cols-2">
            <MetricCard label="Attributed revenue" value={formatCurrency(dashboard.revenueMetrics.revenue)} tone="accent" />
            <MetricCard label="Replies" value={dashboard.revenueMetrics.replies} />
            <MetricCard label="Applications" value={dashboard.revenueMetrics.applications} />
            <MetricCard label="Calls booked" value={dashboard.revenueMetrics.callsBooked} />
            <MetricCard label="Calls won" value={dashboard.revenueMetrics.callsWon} />
            <MetricCard
              label="Revenue per engaged lead"
              value={formatCurrency(dashboard.revenueMetrics.revenuePerEngagedLead)}
              detail={dashboard.topRevenueAsset?.title ?? "No top asset yet"}
            />
          </div>
        </SectionCard>

        <SectionCard title="Founder Energy" subtitle="Current operating mode.">
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard label="Latest score" value={dashboard.latestEnergy} tone="accent" />
            <MetricCard label="7-log average" value={dashboard.averageEnergy} />
            <MetricCard label="Recommended mode" value={dashboard.workMode} detail="Energy fit changes asset format bias." />
          </div>
        </SectionCard>

        <RecommendationsCard recommendations={dashboard.recommendations} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="High-signal queue" subtitle="Signals currently feeding the engine.">
          <div className="space-y-4">
            {store.signals
              .slice()
              .sort((a, b) => calculateSignalScore(b) - calculateSignalScore(a))
              .slice(0, 5)
              .map((signal) => (
                <div key={signal.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-white">{signal.rawText}</p>
                    <span className="text-xs text-[var(--accent)]">{calculateSignalScore(signal)}</span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {titleCase(signal.source)} · {titleCase(signal.pillar)} · {titleCase(signal.status)}
                  </p>
                </div>
              ))}
          </div>
        </SectionCard>

        {candidate ? (
          <SectionCard title="Why this recommendation wins" subtitle="The engine is deterministic, not vibe-based.">
            <div className="space-y-4 text-sm leading-7 text-[var(--text-secondary)]">
              <p>
                The system ranked this candidate because the source signal shows live demand and the current portfolio still needs better balance around
                <span className="text-white"> {candidate.pillar}</span> content.
              </p>
              <p>
                The recommended format is <span className="text-white">{candidate.format}</span>, which fits both harvest potential and current energy mode.
              </p>
              <p>
                The suggested CTA is <span className="text-white">{candidate.ctaType}</span>, so the asset can connect trust to a next action instead of dying as audience admiration.
              </p>
            </div>
          </SectionCard>
        ) : (
          <EmptyState
            title="No ranked recommendation yet"
            description="The engine needs usable signal, offer, and asset context before it can produce a strong next-best-asset result."
          />
        )}
      </div>
    </PageShell>
  );
}
