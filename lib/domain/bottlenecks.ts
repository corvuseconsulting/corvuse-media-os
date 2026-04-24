import { AppData } from "@/lib/domain/types";
import { calculatePillarDistribution } from "@/lib/domain/scoring";

export function detectBottleneck(data: AppData) {
  const assetsWithoutCta = data.assets.filter((asset) => asset.ctaType === "none");
  const activeOffers = data.offers.filter((offer) => offer.status === "active");
  const underHarvested = data.assets.filter((asset) => asset.harvestRate <= 30);
  const latestEnergy = data.energyLogs.at(-1)?.score ?? 5;
  const distribution = calculatePillarDistribution(data.assets);

  if (data.signals.length < 8) {
    return {
      label: "Not enough market signals",
      why: "Weak input quality leads to weak asset recommendations.",
      fix: "Capture more calls, objections, comments, and replies.",
      screen: "/market-intelligence"
    };
  }

  if (distribution.philosophy > 20) {
    return {
      label: "Too much philosophy content",
      why: "Philosophy without proof or offer support creates admiration, not movement.",
      fix: "Shift the next asset toward proof or mechanism.",
      screen: "/asset-lab"
    };
  }

  if (distribution.proof < 18 || data.proofItems.length < 3) {
    return {
      label: "Proof library too thin",
      why: "Without proof, strong ideas collapse at the conversion edge.",
      fix: "Log proof and convert it into proof-driven assets.",
      screen: "/proof-engine"
    };
  }

  if (underHarvested.length > 2) {
    return {
      label: "Low harvest rate",
      why: "You are producing parent assets without extracting enough downstream value.",
      fix: "Repurpose under-harvested assets into derivatives.",
      screen: "/production-waterfall"
    };
  }

  if (!activeOffers.length) {
    return {
      label: "No active offer",
      why: "Content cannot guide revenue if no offer is live.",
      fix: "Activate or create a core commercial path.",
      screen: "/settings"
    };
  }

  if (assetsWithoutCta.length > 1) {
    return {
      label: "Assets missing CTA",
      why: "High-quality assets without an action path waste demand.",
      fix: "Add CTA alignment to strategic assets.",
      screen: "/asset-lab"
    };
  }

  if (latestEnergy <= 4) {
    return {
      label: "Low founder energy",
      why: "Current work mode should protect output quality and decision capacity.",
      fix: "Shift into proof organization, repurposing, or light admin.",
      screen: "/founder-os"
    };
  }

  if (!data.revenueEvents.some((event) => event.assetId)) {
    return {
      label: "Revenue not attributed",
      why: "Without attribution, the engine cannot distinguish content that performs commercially.",
      fix: "Log revenue events against assets and offers.",
      screen: "/revenue-engine"
    };
  }

  return {
    label: "Weak script readiness",
    why: "The next constraint is improving asset readiness before production.",
    fix: "Strengthen weak sections inside the Asset Lab.",
    screen: "/asset-lab"
  };
}
