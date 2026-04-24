export type SignalSource =
  | "client_call"
  | "comment"
  | "dm"
  | "email_reply"
  | "founder_insight"
  | "competitor"
  | "testimonial"
  | "objection"
  | "question";

export type PersonType =
  | "founder"
  | "buyer"
  | "audience"
  | "client"
  | "unknown";

export type Pillar =
  | "problem"
  | "mechanism"
  | "proof"
  | "philosophy"
  | "offer";

export type FunnelStage =
  | "awareness"
  | "consideration"
  | "conversion"
  | "loyalty";

export type SignalStatus =
  | "unprocessed"
  | "idea_created"
  | "asset_created"
  | "used"
  | "archived";

export type AssetFormat =
  | "youtube"
  | "short"
  | "email"
  | "carousel"
  | "thread"
  | "newsletter"
  | "sales_asset"
  | "landing_section";

export type AssetStatus =
  | "idea"
  | "brief"
  | "scripted"
  | "recorded"
  | "edited"
  | "published"
  | "measured"
  | "archived";

export type CTAType =
  | "lead_magnet"
  | "reply"
  | "book_call"
  | "apply"
  | "buy_entry"
  | "consume_more"
  | "none";

export type OfferRung =
  | "free"
  | "entry"
  | "core"
  | "acceleration"
  | "proximity";

export type OfferStatus =
  | "draft"
  | "active"
  | "paused"
  | "archived";

export type DerivativeStatus =
  | "not_started"
  | "drafted"
  | "edited"
  | "published";

export type PermissionStatus =
  | "unknown"
  | "requested"
  | "approved"
  | "denied";

export type RecommendationType =
  | "next_best_asset"
  | "proof_gap"
  | "pillar_imbalance"
  | "revenue_gap"
  | "energy_warning"
  | "harvest_gap"
  | "offer_gap"
  | "cta_gap"
  | "signal_gap";

export type RecommendationPriority =
  | "critical"
  | "high"
  | "medium"
  | "low";

export type DecisionStatus =
  | "active"
  | "reviewed"
  | "reversed"
  | "archived";

export interface Profile {
  id: string;
  userId?: string;
  founderName: string;
  companyName: string;
  mechanismName: string;
  whoStatement: string;
  primaryPlatform: "youtube" | "linkedin" | "x" | "newsletter" | "other";
  createdAt: string;
  updatedAt: string;
}

export interface Signal {
  id: string;
  userId?: string;
  rawText: string;
  source: SignalSource;
  personType: PersonType;
  pillar: Pillar;
  funnelStage: FunnelStage;
  painIntensity: number;
  buyingIntent: number;
  proofStrength: number;
  offerRelevance: number;
  status: SignalStatus;
  tags: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Offer {
  id: string;
  userId?: string;
  name: string;
  rung: OfferRung;
  price: number;
  promise: string;
  mechanism: string;
  cta: string;
  status: OfferStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  userId?: string;
  title: string;
  format: AssetFormat;
  pillar: Pillar;
  funnelStage: FunnelStage;
  status: AssetStatus;
  offerId?: string;
  ctaType: CTAType;
  leverageScore: number;
  qualityScore: number;
  harvestRate: number;
  audiencePain: string;
  promise: string;
  enemy: string;
  mechanism: string;
  proof: string;
  hook: string;
  outline: string[];
  cta: string;
  successMetric: string;
  whyNow: string;
  sourceSignalIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AssetSignal {
  id: string;
  assetId: string;
  signalId: string;
}

export interface Derivative {
  id: string;
  userId?: string;
  parentAssetId: string;
  type: string;
  title: string;
  status: DerivativeStatus;
  publishedUrl?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProofItem {
  id: string;
  userId?: string;
  clientName: string;
  beforeState: string;
  afterState: string;
  measurableResult: string;
  timeframe: string;
  quote: string;
  mechanismUsed: string;
  objectionOvercome: string;
  permissionStatus: PermissionStatus;
  strength: number;
  linkedAssetIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RevenueEvent {
  id: string;
  userId?: string;
  assetId?: string;
  offerId?: string;
  leadSource: string;
  subscribers: number;
  replies: number;
  applications: number;
  callsBooked: number;
  callsWon: number;
  revenue: number;
  notes?: string;
  createdAt: string;
}

export interface EnergyLog {
  id: string;
  userId?: string;
  score: number;
  note?: string;
  createdAt: string;
}

export interface Recommendation {
  id: string;
  userId?: string;
  type: RecommendationType;
  priority: RecommendationPriority;
  title: string;
  explanation: string;
  actionLabel: string;
  targetScreen: string;
  targetId?: string;
  score: number;
  dismissed: boolean;
  completed: boolean;
  createdAt: string;
}

export interface DecisionLog {
  id: string;
  userId?: string;
  decision: string;
  domain: string;
  reason: string;
  reviewDate?: string;
  status: DecisionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AppData {
  profile: Profile;
  activeOfferId?: string;
  signals: Signal[];
  offers: Offer[];
  assets: Asset[];
  assetSignals: AssetSignal[];
  derivatives: Derivative[];
  proofItems: ProofItem[];
  revenueEvents: RevenueEvent[];
  energyLogs: EnergyLog[];
  recommendations: Recommendation[];
  decisionLogs: DecisionLog[];
}

export interface RecommendationCandidate {
  title: string;
  format: AssetFormat;
  pillar: Pillar;
  funnelStage: FunnelStage;
  sourceSignalId?: string;
  offerId?: string;
  ctaType: CTAType;
  whyNow: string;
  explanation: string;
  score: number;
}
