import { Asset } from "@/lib/domain/types";
import { ctaByStage } from "@/lib/domain/constants";
import { clamp } from "@/lib/utils/safe-math";

export function calculateScriptReadiness(asset: Asset) {
  const hookSpecificity = asset.hook.length > 40 ? 13 : asset.hook.length > 20 ? 10 : 5;
  const painClarity = asset.audiencePain.length > 50 ? 14 : asset.audiencePain.length > 20 ? 10 : 4;
  const mechanismClarity = asset.mechanism.length > 25 ? 14 : asset.mechanism.length > 8 ? 9 : 3;
  const proof = asset.proof.length > 25 ? 13 : asset.proof.length > 8 ? 8 : 2;
  const retentionStructure =
    asset.outline.length >= 5 && asset.outline.length <= 8 ? 10 : asset.outline.length >= 3 ? 6 : 2;
  const ctaAlignment = ctaByStage[asset.funnelStage]?.includes(asset.ctaType) ? 10 : asset.ctaType !== "none" ? 6 : 1;
  const founderVoice =
    asset.mechanism.toLowerCase().includes("system") ||
    asset.promise.toLowerCase().includes("founder") ||
    asset.enemy.length > 12
      ? 9
      : 5;
  const titleClarity =
    asset.title.length > 10 && asset.title.length <= 80 && /how|why|framework|system|proof|fix/i.test(asset.title)
      ? 9
      : 5;

  const score = clamp(
    hookSpecificity +
      painClarity +
      mechanismClarity +
      proof +
      retentionStructure +
      ctaAlignment +
      founderVoice +
      titleClarity
  );

  let label = "This is a thought, not an asset.";
  if (score >= 85) label = "Record now.";
  else if (score >= 70) label = "Good. Strengthen weak sections.";
  else if (score >= 50) label = "Do not record yet.";

  return {
    score,
    label,
    breakdown: {
      hookSpecificity,
      painClarity,
      mechanismClarity,
      proof,
      retentionStructure,
      ctaAlignment,
      founderVoice,
      titleClarity
    }
  };
}
