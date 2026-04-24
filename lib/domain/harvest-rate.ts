import { Derivative } from "@/lib/domain/types";
import { safeDivide } from "@/lib/utils/safe-math";

export function calculateHarvestRate(derivatives: Derivative[]) {
  const completed = derivatives.filter(
    (derivative) => derivative.status === "published"
  ).length;

  return Math.round(safeDivide(completed, Math.max(1, derivatives.length)) * 100);
}

export function getHarvestLabel(harvestRate: number) {
  if (harvestRate <= 30) return "Under-harvested";
  if (harvestRate <= 60) return "Partially harvested";
  if (harvestRate <= 85) return "Strong extraction";
  return "Fully harvested";
}
