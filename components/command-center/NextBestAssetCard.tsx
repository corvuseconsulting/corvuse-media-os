"use client";

import Link from "next/link";
import { RecommendationCandidate } from "@/lib/domain/types";
import { Button } from "@/components/shared/Buttons";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { titleCase } from "@/lib/utils/format";

export function NextBestAssetCard({
  candidate,
  onCreateAsset,
  onGenerateDerivatives,
  onMarkInProgress,
  onMarkComplete
}: {
  candidate?: RecommendationCandidate | null;
  onCreateAsset: () => void;
  onGenerateDerivatives: () => void;
  onMarkInProgress: () => void;
  onMarkComplete: () => void;
}) {
  if (!candidate) {
    return (
      <SectionCard
        title="Next Best Asset"
        subtitle="The system needs more signal quality before it can rank a clear strategic asset."
        className="lg:col-span-2"
      >
        <p className="text-sm leading-7 text-[var(--text-secondary)]">
          Capture more market signals or activate an offer so the engine has enough context to rank the next move.
        </p>
        <div className="mt-4">
          <Link href="/market-intelligence">
            <Button>Add signal</Button>
          </Link>
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="Next Best Asset"
      subtitle="The Command Center’s primary recommendation."
      className="lg:col-span-2"
    >
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge label={titleCase(candidate.format)} tone="accent" />
            <StatusBadge label={titleCase(candidate.pillar)} />
            <StatusBadge label={titleCase(candidate.funnelStage)} />
          </div>
          <div>
            <h3 className="font-display text-4xl leading-tight text-white">{candidate.title}</h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              {candidate.explanation}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Why this asset now</p>
              <p className="mt-3 text-sm leading-7 text-white">{candidate.whyNow}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Suggested CTA</p>
              <p className="mt-3 text-sm leading-7 text-white">{titleCase(candidate.ctaType)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-[var(--border-light)] bg-[var(--surface-2)] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">Leverage score</p>
          <p className="mt-3 font-display text-7xl text-[var(--accent)]">{candidate.score}</p>
          <div className="mt-6 space-y-3">
            <Button className="w-full justify-center" onClick={onCreateAsset}>
              Create Asset Brief
            </Button>
            <Link href="/asset-lab" className="block">
              <Button className="w-full justify-center" variant="secondary">
                Open in Asset Lab
              </Button>
            </Link>
            <Button className="w-full justify-center" variant="secondary" onClick={onGenerateDerivatives}>
              Create Derivatives
            </Button>
            <Button className="w-full justify-center" variant="secondary" onClick={onMarkInProgress}>
              Mark as In Progress
            </Button>
            <Button className="w-full justify-center" variant="ghost" onClick={onMarkComplete}>
              Mark as Complete
            </Button>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
