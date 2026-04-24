import { detectBottleneck } from "@/lib/domain/bottlenecks";
import { computeRecommendations } from "@/lib/domain/recommendation-engine";
import { calculatePillarDistribution } from "@/lib/domain/scoring";
import { calculateRevenueMetrics } from "@/lib/domain/revenue-metrics";
import { getWorkMode } from "@/lib/domain/work-mode";
import { AppData } from "@/lib/domain/types";
import { average } from "@/lib/utils/safe-math";

export function deriveDashboard(data: AppData) {
  const recommendationEngine = computeRecommendations(data);
  const revenueMetrics = calculateRevenueMetrics(data.revenueEvents);
  const pillarDistribution = calculatePillarDistribution(data.assets);
  const latestEnergy = data.energyLogs.at(-1)?.score ?? 5;
  const averageEnergy = Math.round(average(data.energyLogs.map((log) => log.score)) * 10) / 10;
  const topRevenueAssetId = [...data.revenueEvents]
    .sort((a, b) => b.revenue - a.revenue)[0]?.assetId;

  return {
    ...recommendationEngine,
    bottleneck: detectBottleneck(data),
    pillarDistribution,
    revenueMetrics,
    latestEnergy,
    averageEnergy,
    workMode: getWorkMode(latestEnergy),
    underHarvestedAssets: data.assets.filter((asset) => asset.harvestRate <= 30),
    topRevenueAsset: data.assets.find((asset) => asset.id === topRevenueAssetId)
  };
}
