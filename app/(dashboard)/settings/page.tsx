"use client";

import { useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { useDemoBootstrap } from "@/hooks/use-demo-bootstrap";
import { useAppStore } from "@/hooks/use-app-store";

export default function SettingsPage() {
  useDemoBootstrap();
  const store = useAppStore();
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState("");

  return (
    <PageShell
      eyebrow="Settings"
      title="Profile, Offers, and Demo Controls"
      description="Edit founder profile data, choose the active offer, and manage the local demo workspace."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <SectionCard title="Profile Settings" subtitle="Company language that shapes the system.">
          <form
            className="space-y-4"
            action={(formData) => {
              store.updateProfile({
                founderName: String(formData.get("founderName") || ""),
                companyName: String(formData.get("companyName") || ""),
                mechanismName: String(formData.get("mechanismName") || ""),
                whoStatement: String(formData.get("whoStatement") || ""),
                primaryPlatform: formData.get("primaryPlatform") as "youtube" | "linkedin" | "x" | "newsletter" | "other"
              });
            }}
          >
            <input name="founderName" defaultValue={store.profile.founderName} className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="companyName" defaultValue={store.profile.companyName} className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <input name="mechanismName" defaultValue={store.profile.mechanismName} className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <textarea name="whoStatement" defaultValue={store.profile.whoStatement} className="min-h-20 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm" />
            <select name="primaryPlatform" defaultValue={store.profile.primaryPlatform} className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm">
              {["youtube", "linkedin", "x", "newsletter", "other"].map((platform) => <option key={platform} value={platform}>{platform}</option>)}
            </select>
            <Button type="submit">Save profile</Button>
          </form>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Offers" subtitle="Assets need CTAs and revenue paths.">
            <div className="space-y-4">
              {store.offers.map((offer) => (
                <div key={offer.id} className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-white">{offer.name}</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{offer.promise}</p>
                    </div>
                    <Button
                      variant={store.activeOfferId === offer.id ? "primary" : "secondary"}
                      onClick={() => store.setActiveOffer(offer.id)}
                    >
                      {store.activeOfferId === offer.id ? "Active offer" : "Set active"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Local Data" subtitle="Reset, export, or import local state.">
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => store.resetDemoData()}>
                Reset demo data
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setImportText(store.exportData());
                  setMessage("Current data exported into the field below.");
                }}
              >
                Export data
              </Button>
            </div>
            <textarea
              value={importText}
              onChange={(event) => setImportText(event.target.value)}
              placeholder="Paste exported JSON here"
              className="mt-4 min-h-60 w-full rounded-xl border border-[var(--border-light)] bg-[var(--surface)] p-3 text-sm"
            />
            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={() => {
                  const result = store.importData(importText);
                  setMessage(result.message);
                }}
              >
                Import data
              </Button>
              {message ? <p className="text-sm text-[var(--text-secondary)]">{message}</p> : null}
            </div>
          </SectionCard>
        </div>
      </div>
    </PageShell>
  );
}
