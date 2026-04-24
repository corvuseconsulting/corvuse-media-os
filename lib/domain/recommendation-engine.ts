import { generateAssetBrief } from "@/lib/domain/brief-generator";
import { calculatePillarDistribution, calculateLeverageScore, calculateSignalScore } from "@/lib/domain/scoring";
import { calculateScriptReadiness } from "@/lib/domain/script-readiness";
import { calculateProofStrength } from "@/lib/domain/proof-strength";
import { getWorkMode } from "@/lib/domain/work-mode";
import { AppData, Asset, AssetFormat, Recommendation, RecommendationCandidate, Signal } from "@/lib/domain/types";
import { createId } from "@/lib/utils/ids";

function formatForPillar(signal: Signal): AssetFormat {
  if (signal.pillar === "proof") return "carousel";
  if (signal.funnelStage === "conversion") return "sales_asset";
  if (signal.funnelStage === "consideration") return "newsletter";
  return "youtube";
}

function ctaForStage(stage: Signal["funnelStage"]) {
  if (stage === "conversion") return "book_call";
  if (stage === "consideration") return "reply";
  if (stage === "loyalty") return "consume_more";
  return "lead_magnet";
}

function createCandidateFromSignal(data: AppData, signal: Signal): RecommendationCandidate {
  const activeOffer =
    data.offers.find((offer) => offer.id === data.activeOfferId) ??
    data.offers.find((offer) => offer.status === "active");
  const format = formatForPillar(signal);
  const brief = generateAssetBrief({
    signal,
    profile: data.profile,
    offer: activeOffer
  });

  const proofScore = signal.pillar === "proof" ? 70 : 45;
  const energyScore = data.energyLogs.at(-1)?.score ?? 5;
  const score = calculateLeverageScore({
    signal,
    pillar: signal.pillar,
    format,
    offer: activeOffer,
    proofScore,
    assets: data.assets,
    energyScore
  });

  return {
    title: brief.title,
    format,
    pillar: signal.pillar,
    funnelStage: signal.funnelStage,
    sourceSignalId: signal.id,
    offerId: activeOffer?.id,
    ctaType: ctaForStage(signal.funnelStage),
    whyNow: brief.whyNow,
    explanation: `Signal score ${calculateSignalScore(signal)} plus a ${signal.pillar} gap and ${getWorkMode(energyScore).toLowerCase()} fit make this the strongest current bet.`,
    score
  };
}

function createSupportRecommendations(data: AppData): Recommendation[] {
  const distribution = calculatePillarDistribution(data.assets);
  const activeOffers = data.offers.filter((offer) => offer.status === "active");
  const underHarvested = data.assets.filter((asset) => asset.harvestRate <= 30);
  const proofWeak = data.proofItems.filter((proof) => calculateProofStrength(proof) < 60);
  const lowEnergy = (data.energyLogs.at(-1)?.score ?? 5) <= 4;

  const recommendations: Recommendation[] = [];

  if (data.signals.filter((signal) => signal.status === "unprocessed").length < 3) {
    recommendations.push({
      id: createId("rec"),
      type: "signal_gap",
      priority: "high",
      title: "Capture more live-market signals",
      explanation: "The queue of unprocessed market language is too thin for strong recommendations.",
      actionLabel: "Add signal",
      targetScreen: "/market-intelligence",
      score: 82,
      dismissed: false,
      completed: false,
      createdAt: new Date().toISOString()
    });
  }

  if (distribution.proof < 25 || proofWeak.length > 0) {
    recommendations.push({
      id: createId("rec"),
      type: "proof_gap",
      priority: "high",
      title: "Create a proof-driven asset",
      explanation: "Proof content and proof strength are both under target.",
      actionLabel: "Open Proof Engine",
      targetScreen: "/proof-engine",
      score: 78,
      dismissed: false,
      completed: false,
      createdAt: new Date().toISOString()
    });
  }

  if (underHarvested.length > 0) {
    recommendations.push({
      id: createId("rec"),
      type: "harvest_gap",
      priority: "medium",
      title: "Repurpose an under-harvested parent asset",
      explanation: `${underHarvested.length} parent assets still have weak extraction rates.`,
      actionLabel: "Open Waterfall",
      targetScreen: "/production-waterfall",
      score: 70,
      dismissed: false,
      completed: false,
      createdAt: new Date().toISOString()
    });
  }

  if (!activeOffers.length) {
    recommendations.push({
      id: createId("rec"),
      type: "offer_gap",
      priority: "critical",
      title: "Activate an offer before producing more conversion content",
      explanation: "The engine can rank assets, but it cannot route demand cleanly without an active offer.",
      actionLabel: "Open Settings",
      targetScreen: "/settings",
      score: 90,
      dismissed: false,
      completed: false,
      createdAt: new Date().toISOString()
    });
  }

  if (lowEnergy) {
    recommendations.push({
      id: createId("rec"),
      type: "energy_warning",
      priority: "medium",
      title: "Use low-energy mode intentionally",
      explanation: "Current energy is better suited for proof cleanup, repurposing, and lighter output.",
      actionLabel: "Open Founder OS",
      targetScreen: "/founder-os",
      score: 68,
      dismissed: false,
      completed: false,
      createdAt: new Date().toISOString()
    });
  }

  return recommendations.slice(0, 3);
}

export function computeRecommendations(data: AppData) {
  const candidates = data.signals
    .filter((signal) => ["unprocessed", "idea_created"].includes(signal.status))
    .sort((a, b) => calculateSignalScore(b) - calculateSignalScore(a))
    .slice(0, 10)
    .map((signal) => createCandidateFromSignal(data, signal))
    .sort((a, b) => b.score - a.score);

  const nextBestAsset = candidates[0];

  return {
    nextBestAsset,
    assetDraft:
      nextBestAsset && nextBestAsset.sourceSignalId
        ? generateAssetBrief({
            signal: data.signals.find((signal) => signal.id === nextBestAsset.sourceSignalId)!,
            profile: data.profile,
            offer: data.offers.find((offer) => offer.id === nextBestAsset.offerId)
          })
        : null,
    scriptReadiness:
      nextBestAsset && nextBestAsset.sourceSignalId
        ? calculateScriptReadiness({
            id: "candidate",
            status: "brief",
            leverageScore: nextBestAsset.score,
            qualityScore: 0,
            harvestRate: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...(generateAssetBrief({
              signal: data.signals.find((signal) => signal.id === nextBestAsset.sourceSignalId)!,
              profile: data.profile,
              offer: data.offers.find((offer) => offer.id === nextBestAsset.offerId)
            }))
          })
        : null,
    recommendations: createSupportRecommendations(data)
  };
}
