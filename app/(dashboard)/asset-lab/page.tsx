"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { computeRecommendations } from "@/lib/domain/recommendation-engine";
import { calculateScriptReadiness } from "@/lib/domain/script-readiness";
import { generateHooks } from "@/lib/domain/hooks";
import { AssetFormat, AssetStatus, CTAType, FunnelStage, Pillar } from "@/lib/domain/types";
import { titleCase } from "@/lib/utils/format";

const formats: AssetFormat[] = ["youtube", "short", "email", "carousel", "thread", "newsletter", "sales_asset", "landing_section"];
const statuses: AssetStatus[] = ["idea", "brief", "scripted", "recorded", "edited", "published", "measured", "archived"];
const ctas: CTAType[] = ["lead_magnet", "reply", "book_call", "apply", "buy_entry", "consume_more", "none"];
const pillars: Pillar[] = ["problem", "mechanism", "proof", "philosophy", "offer"];
const stages: FunnelStage[] = ["awareness", "consideration", "conversion", "loyalty"];

export default function AssetLabPage() {
  useDemoBootstrap();
  const store = useAppStore();
  const [selectedId, setSelectedId] = useState<string>(store.assets[0]?.id ?? "");

  const selectedAsset = useMemo(
    () => store.assets.find((asset) => asset.id === selectedId) ?? store.assets[0],
    [selectedId, store.assets]
  );

  const recommendationDraft = useMemo(
    () =>
      computeRecommendations({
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
      }).assetDraft,
    [store]
  );

  const readiness = selectedAsset ? calculateScriptReadiness(selectedAsset) : null;
  const hooks = selectedAsset ? generateHooks(selectedAsset, store.profile.mechanismName) : null;

  return (
    <PageShell
      eyebrow="Asset Lab"
      title="Strategic Asset Builder"
      description="Turn signals into parent assets, generate deterministic briefs, score script readiness, and prepare assets for derivative extraction."
      actions={
        <Button
          onClick={() => {
            if (!recommendationDraft) return;
            store.addAsset({
              ...recommendationDraft,
              status: "brief"
            });
          }}
        >
          Create recommended brief
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <SectionCard title="Assets" subtitle="Parent assets ranked and tracked here.">
          <div className="space-y-4">
            {store.assets.map((asset) => (
              <button
                type="button"
                key={asset.id}
                onClick={() => setSelectedId(asset.id)}
                className={`w-full rounded-2xl border p-4 text-left ${selectedId === asset.id ? "border-[var(--accent)] bg-[var(--accent-glow)]" : "border-[var(--border-light)] bg-[var(--surface)]"}`}
              >
                <p className="text-sm text-white">{asset.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge label={titleCase(asset.format)} />
                  <StatusBadge label={titleCase(asset.status)} />
                  <StatusBadge label={`${asset.harvestRate}% harvest`} tone={asset.harvestRate <= 30 ? "warning" : "accent"} />
                </div>
              </button>
            ))}
          </div>
        </SectionCard>

        {selectedAsset ? (
          <div className="space-y-6">
            <SectionCard title="Asset Editor" subtitle="Edit the strategic parent asset directly.">
              <form
                className="grid gap-4"
                action={(formData) => {
                  store.updateAsset(selectedAsset.id, {
                    title: String(formData.get("title") || ""),
                    format: formData.get("format") as AssetFormat,
                    pillar: formData.get("pillar") as Pillar,
                    funnelStage: formData.get("funnelStage") as FunnelStage,
                    status: formData.get("status") as AssetStatus,
                    ctaType: formData.get("ctaType") as CTAType,
                    audiencePain: String(formData.get("audiencePain") || ""),
                    promise: String(formData.get("promise") || ""),
                    enemy: String(formData.get("enemy") || ""),
                    mechanism: String(formData.get("mechanism") || ""),
                    proof: String(formData.get("proof") || ""),
                    hook: String(formData.get("hook") || ""),
                    cta: String(formData.get("cta") || ""),
                    successMetric: String(formData.get("successMetric") || ""),
                    whyNow: String(formData.get("whyNow") || ""),
                    outline: String(formData.get("outline") || "")
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean)
                  });
                }}
              >
                <input name="title" defaultValue={selectedAsset.title} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <div className="grid gap-3 md:grid-cols-4">
                  <select name="format" defaultValue={selectedAsset.format} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">{formats.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}</select>
                  <select name="pillar" defaultValue={selectedAsset.pillar} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">{pillars.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}</select>
                  <select name="funnelStage" defaultValue={selectedAsset.funnelStage} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">{stages.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}</select>
                  <select name="status" defaultValue={selectedAsset.status} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">{statuses.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}</select>
                </div>
                <select name="ctaType" defaultValue={selectedAsset.ctaType} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">{ctas.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}</select>
                <textarea name="audiencePain" defaultValue={selectedAsset.audiencePain} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="promise" defaultValue={selectedAsset.promise} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="enemy" defaultValue={selectedAsset.enemy} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="mechanism" defaultValue={selectedAsset.mechanism} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="proof" defaultValue={selectedAsset.proof} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="hook" defaultValue={selectedAsset.hook} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="outline" defaultValue={selectedAsset.outline.join("\n")} className="min-h-28 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="cta" defaultValue={selectedAsset.cta} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <input name="successMetric" defaultValue={selectedAsset.successMetric} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <textarea name="whyNow" defaultValue={selectedAsset.whyNow} className="min-h-20 rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
                <div className="flex flex-wrap gap-3">
                  <Button type="submit">Save asset</Button>
                  <Button type="button" variant="secondary" onClick={() => store.generateDerivatives(selectedAsset.id)}>
                    Create derivatives
                  </Button>
                </div>
              </form>
            </SectionCard>

            <div className="grid gap-6 lg:grid-cols-2">
              <SectionCard title="Hook Lab" subtitle="Five deterministic hooks from the asset fields.">
                <div className="space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {hooks ? Object.entries(hooks).map(([key, value]) => (
                    <div key={key} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{titleCase(key)}</p>
                      <p className="mt-2 text-white">{value}</p>
                    </div>
                  )) : null}
                </div>
              </SectionCard>

              <SectionCard title="Script Readiness" subtitle="Score the asset before recording or shipping.">
                {readiness ? (
                  <div className="space-y-4">
                    <p className="font-display text-6xl text-[var(--accent)]">{readiness.score}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{readiness.label}</p>
                    <div className="space-y-3">
                      {Object.entries(readiness.breakdown).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-white">{titleCase(key)}</span>
                            <span className="text-[var(--text-secondary)]">{value}</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-[var(--surface)]">
                            <div className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${Math.min(100, value * 6)}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </SectionCard>
            </div>
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
