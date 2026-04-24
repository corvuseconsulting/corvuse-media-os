"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { calculateSignalScore } from "@/lib/domain/scoring";
import { SignalSource, PersonType, Pillar, FunnelStage, SignalStatus } from "@/lib/domain/types";
import { titleCase } from "@/lib/utils/format";

const sources: SignalSource[] = ["client_call", "comment", "dm", "email_reply", "founder_insight", "competitor", "testimonial", "objection", "question"];
const personTypes: PersonType[] = ["founder", "buyer", "audience", "client", "unknown"];
const pillars: Pillar[] = ["problem", "mechanism", "proof", "philosophy", "offer"];
const stages: FunnelStage[] = ["awareness", "consideration", "conversion", "loyalty"];
const statuses: SignalStatus[] = ["unprocessed", "idea_created", "asset_created", "used", "archived"];

export default function MarketIntelligencePage() {
  useDemoBootstrap();
  const store = useAppStore();
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredSignals = useMemo(() => {
    return store.signals.filter((signal) => {
      if (sourceFilter !== "all" && signal.source !== sourceFilter) return false;
      if (pillarFilter !== "all" && signal.pillar !== pillarFilter) return false;
      if (statusFilter !== "all" && signal.status !== statusFilter) return false;
      if (search && !signal.rawText.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [pillarFilter, search, sourceFilter, statusFilter, store.signals]);

  return (
    <PageShell
      eyebrow="Market Intelligence"
      title="Signal Inbox"
      description="Capture raw market language, rank signal strength, and promote strong evidence into strategic assets."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <SectionCard title="Create Signal" subtitle="Raw market inputs are the strongest fuel for the engine.">
          <form
            className="space-y-4"
            action={(formData) => {
              store.addSignal({
                rawText: String(formData.get("rawText") || ""),
                source: formData.get("source") as SignalSource,
                personType: formData.get("personType") as PersonType,
                pillar: formData.get("pillar") as Pillar,
                funnelStage: formData.get("funnelStage") as FunnelStage,
                painIntensity: Number(formData.get("painIntensity") || 5),
                buyingIntent: Number(formData.get("buyingIntent") || 5),
                proofStrength: Number(formData.get("proofStrength") || 1),
                offerRelevance: Number(formData.get("offerRelevance") || 5),
                tags: String(formData.get("tags") || "")
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
                notes: String(formData.get("notes") || "")
              });
            }}
          >
            <textarea name="rawText" required placeholder="Paste the live market language here…" className="min-h-28 w-full rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4 text-sm text-white outline-none" />
            <div className="grid gap-3 md:grid-cols-2">
              <select name="source" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
                {sources.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
              </select>
              <select name="personType" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
                {personTypes.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
              </select>
              <select name="pillar" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
                {pillars.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
              </select>
              <select name="funnelStage" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
                {stages.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
              </select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input name="painIntensity" type="number" min={1} max={10} defaultValue={7} placeholder="Pain intensity" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="buyingIntent" type="number" min={1} max={10} defaultValue={7} placeholder="Buying intent" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="proofStrength" type="number" min={1} max={10} defaultValue={4} placeholder="Proof strength" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="offerRelevance" type="number" min={1} max={10} defaultValue={8} placeholder="Offer relevance" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            </div>
            <input name="tags" placeholder="Tags, comma separated" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <textarea name="notes" placeholder="Operator notes" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <Button type="submit">Create signal</Button>
          </form>
        </SectionCard>

        <SectionCard title="Signal Queue" subtitle="Filter the inbox and move strong signals into assets.">
          <div className="mb-5 grid gap-3 md:grid-cols-4">
            <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              <option value="all">All sources</option>
              {sources.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
            </select>
            <select value={pillarFilter} onChange={(event) => setPillarFilter(event.target.value)} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              <option value="all">All pillars</option>
              {pillars.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
            </select>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              <option value="all">All statuses</option>
              {statuses.map((item) => <option key={item} value={item}>{titleCase(item)}</option>)}
            </select>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search signal text" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
          </div>

          <div className="space-y-4">
            {filteredSignals
              .slice()
              .sort((a, b) => calculateSignalScore(b) - calculateSignalScore(a))
              .map((signal) => (
                <div key={signal.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-3xl">
                      <p className="text-sm leading-7 text-white">{signal.rawText}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <StatusBadge label={titleCase(signal.source)} />
                        <StatusBadge label={titleCase(signal.pillar)} />
                        <StatusBadge label={titleCase(signal.status)} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-4xl text-[var(--accent)]">{calculateSignalScore(signal)}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Signal score</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button variant="secondary" onClick={() => store.createAssetFromSignal(signal.id)}>
                      Convert to asset
                    </Button>
                    <Button variant="ghost" onClick={() => store.updateSignal(signal.id, { status: "used" })}>
                      Mark used
                    </Button>
                    <Button variant="ghost" onClick={() => store.deleteSignal(signal.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </SectionCard>
      </div>
    </PageShell>
  );
}
