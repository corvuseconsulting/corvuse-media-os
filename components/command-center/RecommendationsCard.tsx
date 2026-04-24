import Link from "next/link";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Recommendation } from "@/lib/domain/types";

export function RecommendationsCard({
  recommendations
}: {
  recommendations: Recommendation[];
}) {
  return (
    <SectionCard title="Top 3 Recommendations" subtitle="Secondary actions that improve the loop.">
      <div className="space-y-4">
        {recommendations.map((recommendation) => (
          <Link
            key={recommendation.id}
            href={"/" as any}
            className="block rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4 transition hover:border-[var(--accent)]"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-white">{recommendation.title}</p>
              <StatusBadge
                label={recommendation.priority}
                tone={
                  recommendation.priority === "critical"
                    ? "danger"
                    : recommendation.priority === "high"
                      ? "warning"
                      : "neutral"
                }
              />
            </div>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
              {recommendation.explanation}
            </p>
          </Link>
        ))}
      </div>
    </SectionCard>
  );
}
