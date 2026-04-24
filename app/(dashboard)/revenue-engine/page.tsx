"use client";

import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { MetricCard } from "@/components/shared/MetricCard";
import { SectionCard } from "@/components/shared/SectionCard";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { calculateRevenueMetrics } from "@/lib/domain/revenue-metrics";
import { formatCurrency, formatPercent } from "@/lib/utils/format";

export default function RevenueEnginePage() {
  useDemoBootstrap();
  const store = useAppStore();
  const metrics = calculateRevenueMetrics(store.revenueEvents);
  const assetsWithoutCta = store.assets.filter((asset) => asset.ctaType === "none");
  const activeOfferIds = new Set(store.assets.map((asset) => asset.offerId).filter(Boolean));
  const offersWithoutSupport = store.offers.filter((offer) => !activeOfferIds.has(offer.id));

  return (
    <PageShell
      eyebrow="Revenue Engine"
      title="Manual Attribution"
      description="Track which assets and offers generate replies, applications, calls, and revenue without external integrations."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <SectionCard title="Log Revenue Event" subtitle="Manual attribution is enough for v1.">
          <form
            className="space-y-4"
            action={(formData) => {
              store.addRevenueEvent({
                assetId: String(formData.get("assetId") || "") || undefined,
                offerId: String(formData.get("offerId") || "") || undefined,
                leadSource: String(formData.get("leadSource") || ""),
                subscribers: Number(formData.get("subscribers") || 0),
                replies: Number(formData.get("replies") || 0),
                applications: Number(formData.get("applications") || 0),
                callsBooked: Number(formData.get("callsBooked") || 0),
                callsWon: Number(formData.get("callsWon") || 0),
                revenue: Number(formData.get("revenue") || 0),
                notes: String(formData.get("notes") || "")
              });
            }}
          >
            <select name="assetId" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              <option value="">No asset</option>
              {store.assets.map((asset) => <option key={asset.id} value={asset.id}>{asset.title}</option>)}
            </select>
            <select name="offerId" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              <option value="">No offer</option>
              {store.offers.map((offer) => <option key={offer.id} value={offer.id}>{offer.name}</option>)}
            </select>
            <input name="leadSource" placeholder="Lead source" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <div className="grid gap-3 md:grid-cols-2">
              <input name="subscribers" type="number" placeholder="Subscribers" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="replies" type="number" placeholder="Replies" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="applications" type="number" placeholder="Applications" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="callsBooked" type="number" placeholder="Calls booked" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="callsWon" type="number" placeholder="Calls won" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
              <input name="revenue" type="number" placeholder="Revenue" className="rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            </div>
            <textarea name="notes" placeholder="Notes" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <Button type="submit">Log revenue event</Button>
          </form>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Revenue Dashboard" subtitle="Safe math only. No NaN, Infinity, or broken ratios.">
            <div className="grid gap-4 md:grid-cols-3">
              <MetricCard label="Total revenue" value={formatCurrency(metrics.revenue)} tone="accent" />
              <MetricCard label="Subscribers" value={metrics.subscribers} />
              <MetricCard label="Replies" value={metrics.replies} />
              <MetricCard label="Applications" value={metrics.applications} />
              <MetricCard label="Calls booked" value={metrics.callsBooked} />
              <MetricCard label="Calls won" value={metrics.callsWon} />
              <MetricCard label="Reply rate" value={formatPercent(metrics.replyRate)} />
              <MetricCard label="Application rate" value={formatPercent(metrics.applicationRate)} />
              <MetricCard label="Booking rate" value={formatPercent(metrics.bookingRate)} />
              <MetricCard label="Close rate" value={formatPercent(metrics.closeRate)} />
              <MetricCard label="Revenue per engaged lead" value={formatCurrency(metrics.revenuePerEngagedLead)} />
            </div>
          </SectionCard>

          <SectionCard title="Coverage Gaps" subtitle="Commercial blind spots the Command Center should detect.">
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Assets with no CTA</p>
                <div className="space-y-3">
                  {assetsWithoutCta.map((asset) => (
                    <div key={asset.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4 text-sm text-white">
                      {asset.title}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Offers with no supporting assets</p>
                <div className="space-y-3">
                  {offersWithoutSupport.map((offer) => (
                    <div key={offer.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4 text-sm text-white">
                      {offer.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </PageShell>
  );
}
