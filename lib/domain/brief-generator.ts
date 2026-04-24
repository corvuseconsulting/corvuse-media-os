import { ctaByStage } from "@/lib/domain/constants";
import { generateHooks } from "@/lib/domain/hooks";
import { Asset, Offer, Profile, Signal } from "@/lib/domain/types";

export function generateAssetBrief(params: {
  signal: Signal;
  profile: Profile;
  offer?: Offer;
}): Omit<Asset, "id" | "createdAt" | "updatedAt" | "status" | "leverageScore" | "qualityScore" | "harvestRate"> {
  const { signal, profile, offer } = params;
  const stageCta = ctaByStage[signal.funnelStage]?.[0] ?? "reply";
  const hooks = generateHooks(signal, profile.mechanismName);

  const titleByPillar = {
    problem: `Why ${signal.rawText.split(" ").slice(0, 8).join(" ")} is costing founders revenue`,
    mechanism: `The ${profile.mechanismName} play for fixing ${signal.rawText.split(" ").slice(0, 6).join(" ")}`,
    proof: `How one client turned ${signal.rawText.split(" ").slice(0, 6).join(" ")} into measurable momentum`,
    philosophy: `The belief that makes ${profile.companyName} content actually convert`,
    offer: `${offer?.name ?? "The core offer"} for founders stuck in ${signal.rawText.split(" ").slice(0, 6).join(" ")}`
  };

  return {
    title: titleByPillar[signal.pillar],
    format: signal.pillar === "proof" ? "carousel" : signal.funnelStage === "conversion" ? "sales_asset" : "youtube",
    pillar: signal.pillar,
    funnelStage: signal.funnelStage,
    offerId: offer?.id,
    ctaType: stageCta,
    audiencePain: signal.rawText,
    promise: offer?.promise ?? "Turn scattered demand signals into one high-leverage strategic asset",
    enemy: "generic content planning and founder-led improvisation",
    mechanism: offer?.mechanism ?? profile.mechanismName,
    proof:
      signal.pillar === "proof"
        ? "Use a before/after transformation with measurable movement."
        : "Reference client language, objections, or proof items tied to the same pain.",
    hook: hooks.specificResult,
    outline: [
      "State the painful current pattern",
      "Name the hidden mechanism failure",
      "Show the cost of leaving it unresolved",
      "Break down the operating method",
      "Add proof or example",
      "Close with next action"
    ],
    cta: offer?.cta ?? "Reply with your bottleneck and I will show you the next asset to build.",
    successMetric: "Qualified replies or calls booked",
    whyNow:
      "This signal has live market tension, ties to offer relevance, and can improve the current content portfolio mix.",
    sourceSignalIds: [signal.id]
  };
}
