import { AssetFormat, CTAType, Pillar } from "@/lib/domain/types";

export const pillarOrder: Pillar[] = [
  "problem",
  "mechanism",
  "proof",
  "philosophy",
  "offer"
];

export const targetPillarRatios: Record<Pillar, number> = {
  problem: 25,
  mechanism: 25,
  proof: 25,
  philosophy: 15,
  offer: 10
};

export const sourceBoosts = {
  client_call: 15,
  objection: 20,
  email_reply: 12,
  comment: 8,
  founder_insight: 5,
  testimonial: 18,
  dm: 10,
  question: 8,
  competitor: 5
} as const;

export const harvestPotentialScores: Record<AssetFormat, number> = {
  youtube: 90,
  sales_asset: 75,
  landing_section: 70,
  newsletter: 65,
  email: 60,
  carousel: 55,
  thread: 50,
  short: 40
};

export const ctaByStage: Record<string, CTAType[]> = {
  awareness: ["consume_more", "lead_magnet"],
  consideration: ["lead_magnet", "reply"],
  conversion: ["book_call", "apply", "buy_entry"],
  loyalty: ["reply", "consume_more"]
};

export const defaultDerivatives = [
  "Short Clip 1",
  "Short Clip 2",
  "Short Clip 3",
  "Newsletter",
  "Sales/Nurture Email",
  "X/Threads Post",
  "LinkedIn Carousel",
  "Sales Enablement Asset"
];
