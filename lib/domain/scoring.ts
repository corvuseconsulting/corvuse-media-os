import {
  harvestPotentialScores,
  sourceBoosts,
  targetPillarRatios
} from "@/lib/domain/constants";
import {
  AppData,
  Asset,
  AssetFormat,
  Offer,
  Pillar,
  Signal
} from "@/lib/domain/types";
import { average, clamp } from "@/lib/utils/safe-math";

export function calculateSignalScore(signal: Signal) {
  const base =
    average([signal.painIntensity, signal.buyingIntent, signal.offerRelevance]) * 10;
  return clamp(base + sourceBoosts[signal.source]);
}

export function calculatePillarDistribution(assets: Asset[]) {
  const total = Math.max(1, assets.length);
  return Object.fromEntries(
    Object.entries(targetPillarRatios).map(([pillar]) => {
      const count = assets.filter((asset) => asset.pillar === pillar).length;
      return [pillar, Math.round((count / total) * 100)];
    })
  ) as Record<Pillar, number>;
}

export function calculatePillarGapScore(pillar: Pillar, assets: Asset[]) {
  const actualRatio = calculatePillarDistribution(assets)[pillar];
  return clamp((targetPillarRatios[pillar] - actualRatio) * 4);
}

export function calculateOfferRelevanceScore(signal: Signal, offer?: Offer) {
  return clamp(signal.offerRelevance * 10 + (offer && ["core", "acceleration"].includes(offer.rung) && offer.status === "active" ? 10 : 0));
}

export function calculateProofScore(
  asset: Pick<Asset, "pillar" | "proof" | "funnelStage"> & { id?: string },
  data: AppData
) {
  let score = 20;
  if (asset.pillar === "proof") score += 20;
  if (asset.proof) score += 15;
  if (
    data.proofItems.some((proof) =>
      proof.linkedAssetIds.includes(asset.id ?? "")
    )
  ) {
    score += 20;
  }
  if ((asset.pillar === "offer" || asset.funnelStage === "conversion") && !asset.proof) {
    score -= 10;
  }
  return clamp(score);
}

const highEnergyFit: Record<AssetFormat, number> = {
  youtube: 90,
  sales_asset: 80,
  newsletter: 75,
  email: 70,
  landing_section: 70,
  carousel: 65,
  thread: 65,
  short: 60
};

const mediumEnergyFit: Record<AssetFormat, number> = {
  email: 85,
  carousel: 80,
  thread: 80,
  newsletter: 75,
  short: 70,
  sales_asset: 65,
  landing_section: 65,
  youtube: 55
};

const lowEnergyFit: Record<AssetFormat, number> = {
  sales_asset: 65,
  carousel: 60,
  thread: 60,
  email: 55,
  newsletter: 50,
  landing_section: 50,
  short: 45,
  youtube: 30
};

export function calculateEnergyFitScore(format: AssetFormat, energyScore: number) {
  if (energyScore >= 7) return highEnergyFit[format];
  if (energyScore >= 5) return mediumEnergyFit[format];
  return lowEnergyFit[format];
}

export function calculateLeverageScore(input: {
  signal: Signal;
  pillar: Pillar;
  format: AssetFormat;
  offer?: Offer;
  proofScore: number;
  assets: Asset[];
  energyScore: number;
}) {
  const signalScore = calculateSignalScore(input.signal);
  const pillarGapScore = calculatePillarGapScore(input.pillar, input.assets);
  const offerRelevanceScore = calculateOfferRelevanceScore(input.signal, input.offer);
  const harvestPotentialScore = harvestPotentialScores[input.format];
  const energyFitScore = calculateEnergyFitScore(input.format, input.energyScore);

  return Math.round(
    signalScore * 0.25 +
      pillarGapScore * 0.2 +
      offerRelevanceScore * 0.2 +
      input.proofScore * 0.15 +
      harvestPotentialScore * 0.1 +
      energyFitScore * 0.1
  );
}
