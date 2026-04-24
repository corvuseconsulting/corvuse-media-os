"use client";

import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";
import { titleCase } from "@/lib/utils/format";

export default function ProofEnginePage() {
  useDemoBootstrap();
  const store = useAppStore();

  return (
    <PageShell
      eyebrow="Proof Engine"
      title="Proof Inventory"
      description="Store client wins, calculate proof strength, and convert trust material into reusable proof assets."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <SectionCard title="Create Proof Item" subtitle="Proof must be reusable, not trapped in memory or old DMs.">
          <form
            className="space-y-4"
            action={(formData) => {
              store.addProofItem({
                clientName: String(formData.get("clientName") || ""),
                beforeState: String(formData.get("beforeState") || ""),
                afterState: String(formData.get("afterState") || ""),
                measurableResult: String(formData.get("measurableResult") || ""),
                timeframe: String(formData.get("timeframe") || ""),
                quote: String(formData.get("quote") || ""),
                mechanismUsed: String(formData.get("mechanismUsed") || ""),
                objectionOvercome: String(formData.get("objectionOvercome") || ""),
                permissionStatus: formData.get("permissionStatus") as "unknown" | "requested" | "approved" | "denied",
                linkedAssetIds: []
              });
            }}
          >
            <input name="clientName" required placeholder="Client name" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <textarea name="beforeState" required placeholder="Before state" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <textarea name="afterState" required placeholder="After state" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="measurableResult" placeholder="Measurable result" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="timeframe" placeholder="Timeframe" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <textarea name="quote" placeholder="Client quote" className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="mechanismUsed" placeholder="Mechanism used" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="objectionOvercome" placeholder="Objection overcome" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <select name="permissionStatus" className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              {["unknown", "requested", "approved", "denied"].map((status) => <option key={status} value={status}>{titleCase(status)}</option>)}
            </select>
            <Button type="submit">Create proof item</Button>
          </form>
        </SectionCard>

        <SectionCard title="Proof Library" subtitle="Proof strength influences the recommendation engine and conversion assets.">
          <div className="space-y-4">
            {store.proofItems.map((proof) => (
              <div key={proof.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-white">{proof.clientName}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                      {proof.beforeState} → {proof.afterState}
                    </p>
                  </div>
                  <p className="font-display text-4xl text-[var(--accent)]">{proof.strength}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge label={proof.permissionStatus} />
                  <StatusBadge label={proof.mechanismUsed || "No mechanism"} />
                </div>
                <div className="mt-4 rounded-2xl border border-[var(--border-light)] bg-[#0b1117] p-4 text-sm leading-7 text-[var(--text-secondary)]">
                  <p><span className="text-white">Proof asset ideas:</span> YouTube proof segment, short clip, email, carousel, thread, sales call story, landing page proof block, objection response.</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </PageShell>
  );
}
