import { targetPillarRatios } from "@/lib/domain/constants";
import { Pillar } from "@/lib/domain/types";
import { SectionCard } from "@/components/shared/SectionCard";

function getStatus(current: number, target: number) {
  if (current < target - 5) return "Underweight";
  if (current > target + 5) return "Overweight";
  return "Healthy";
}

export function PortfolioHealthCard({
  distribution
}: {
  distribution: Record<Pillar, number>;
}) {
  return (
    <SectionCard title="Content Portfolio Health" subtitle="Current asset mix vs target ratios.">
      <div className="space-y-4">
        {(Object.keys(targetPillarRatios) as Pillar[]).map((pillar) => {
          const current = distribution[pillar] ?? 0;
          const target = targetPillarRatios[pillar];
          return (
            <div key={pillar} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="capitalize text-white">{pillar}</span>
                <span className="text-[var(--text-secondary)]">
                  {current}% / {target}% · {getStatus(current, target)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface)]">
                <div
                  className="h-2 rounded-full bg-[var(--accent)]"
                  style={{ width: `${Math.min(100, current)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
