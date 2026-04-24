import { calculateHarvestRate } from "@/lib/domain/harvest-rate";
import { calculateProofStrength } from "@/lib/domain/proof-strength";
import { AppData, Asset, Derivative, PermissionStatus, ProofItem } from "@/lib/domain/types";

const now = new Date();
const daysAgo = (days: number) =>
  new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();

const derivatives: Derivative[] = [
  { id: "der_1", parentAssetId: "asset_1", type: "Short Clip 1", title: "Bottleneck clip", status: "published", createdAt: daysAgo(10), updatedAt: daysAgo(8) },
  { id: "der_2", parentAssetId: "asset_1", type: "Newsletter", title: "Founder bottleneck newsletter", status: "drafted", createdAt: daysAgo(10), updatedAt: daysAgo(8) },
  { id: "der_3", parentAssetId: "asset_2", type: "Short Clip 2", title: "Offer drift clip", status: "published", createdAt: daysAgo(9), updatedAt: daysAgo(7) },
  { id: "der_4", parentAssetId: "asset_2", type: "LinkedIn Carousel", title: "Offer drift carousel", status: "published", createdAt: daysAgo(9), updatedAt: daysAgo(6) },
  { id: "der_5", parentAssetId: "asset_3", type: "Sales/Nurture Email", title: "Mechanism email", status: "edited", createdAt: daysAgo(7), updatedAt: daysAgo(5) },
  { id: "der_6", parentAssetId: "asset_4", type: "X/Threads Post", title: "Proof thread", status: "not_started", createdAt: daysAgo(5), updatedAt: daysAgo(5) },
  { id: "der_7", parentAssetId: "asset_5", type: "Sales Enablement Asset", title: "CTA sheet", status: "published", createdAt: daysAgo(12), updatedAt: daysAgo(10) },
  { id: "der_8", parentAssetId: "asset_6", type: "Short Clip 3", title: "Decision fatigue clip", status: "edited", createdAt: daysAgo(4), updatedAt: daysAgo(2) },
  { id: "der_9", parentAssetId: "asset_7", type: "Newsletter", title: "Proof block newsletter", status: "published", createdAt: daysAgo(3), updatedAt: daysAgo(1) },
  { id: "der_10", parentAssetId: "asset_8", type: "LinkedIn Carousel", title: "Content to revenue carousel", status: "not_started", createdAt: daysAgo(2), updatedAt: daysAgo(2) }
];

const proofItems: ProofItem[] = [
  {
    id: "proof_1",
    clientName: "A. Mason",
    beforeState: "Founder was rewriting the offer every week.",
    afterState: "Offer stabilized around one mechanism and sales narrative.",
    measurableResult: "$58k pipeline in 45 days",
    timeframe: "45 days",
    quote: "The first time our content sounded like the company we were trying to build.",
    mechanismUsed: "Next Best Asset Engine",
    objectionOvercome: "Thought the issue was distribution volume.",
    permissionStatus: "approved",
    strength: 0,
    linkedAssetIds: ["asset_4", "asset_7"],
    createdAt: daysAgo(16),
    updatedAt: daysAgo(16)
  },
  {
    id: "proof_2",
    clientName: "N. Patel",
    beforeState: "Calls were coming in, but prospects did not understand the mechanism.",
    afterState: "Sales calls started pre-sold and shorter.",
    measurableResult: "Close rate up from 18% to 33%",
    timeframe: "60 days",
    quote: "Now people repeat our own language back to us on the call.",
    mechanismUsed: "Mechanism-first asset strategy",
    objectionOvercome: "Assumed messaging was already clear.",
    permissionStatus: "approved",
    strength: 0,
    linkedAssetIds: ["asset_3"],
    createdAt: daysAgo(20),
    updatedAt: daysAgo(20)
  },
  {
    id: "proof_3",
    clientName: "E. Warren",
    beforeState: "Founder was posting daily with no commercial pattern.",
    afterState: "Content system tied assets to one active offer ladder.",
    measurableResult: "17 qualified replies from one parent asset",
    timeframe: "14 days",
    quote: "We finally knew what to make next and why.",
    mechanismUsed: "Content waterfall discipline",
    objectionOvercome: "Believed consistency alone would solve the problem.",
    permissionStatus: "requested",
    strength: 0,
    linkedAssetIds: ["asset_8"],
    createdAt: daysAgo(11),
    updatedAt: daysAgo(11)
  },
  {
    id: "proof_4",
    clientName: "K. Rivera",
    beforeState: "Founder was trapped in internal knowledge with no proof inventory.",
    afterState: "Team built reusable proof blocks for sales and media.",
    measurableResult: "6 new sales assets from 2 client stories",
    timeframe: "30 days",
    quote: "",
    mechanismUsed: "Proof engine",
    objectionOvercome: "Thought proof collection was admin work.",
    permissionStatus: "unknown",
    strength: 0,
    linkedAssetIds: ["asset_5"],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(7)
  }
].map((proof) => {
  const normalized = {
    ...proof,
    permissionStatus: proof.permissionStatus as PermissionStatus
  };

  return {
    ...normalized,
    strength: calculateProofStrength(normalized)
  };
});

const assetsBase: Asset[] = [
  {
    id: "asset_1",
    title: "The founder bottleneck that makes your media team slower every month",
    format: "youtube",
    pillar: "problem",
    funnelStage: "awareness",
    status: "published",
    offerId: "offer_2",
    ctaType: "lead_magnet",
    leverageScore: 82,
    qualityScore: 78,
    harvestRate: 0,
    audiencePain: "The team waits on the founder for every decision.",
    promise: "Replace reactive founder-led output with a strategic media operating loop.",
    enemy: "content chaos disguised as creative freedom",
    mechanism: "The decision compression system",
    proof: "Use call transcripts that show the same decision bottleneck pattern.",
    hook: "If every decision still runs through you, your content team is not the problem.",
    outline: ["Name the bottleneck", "Show cost", "Explain mechanism", "Show shift", "CTA"],
    cta: "Download the asset brief template.",
    successMetric: "Lead magnet opt-ins",
    whyNow: "Problem pillar remains under pressure and the language is recurring in calls.",
    sourceSignalIds: ["sig_2"],
    createdAt: daysAgo(12),
    updatedAt: daysAgo(8)
  },
  {
    id: "asset_2",
    title: "Why founders keep changing the offer every week",
    format: "carousel",
    pillar: "problem",
    funnelStage: "consideration",
    status: "published",
    offerId: "offer_2",
    ctaType: "reply",
    leverageScore: 79,
    qualityScore: 74,
    harvestRate: 0,
    audiencePain: "Offer drift driven by weak market interpretation.",
    promise: "Stabilize positioning using live signal data instead of mood swings.",
    enemy: "repositioning on instinct",
    mechanism: "Signal-to-asset prioritization",
    proof: "",
    hook: "Your offer is not unstable. Your operating loop is.",
    outline: ["Mirror pain", "Name root cause", "Show operating loop", "Invite reply"],
    cta: "Reply with your current offer and I will show the real bottleneck.",
    successMetric: "Qualified replies",
    whyNow: "Recurring objections and founder notes point to offer instability.",
    sourceSignalIds: ["sig_1", "sig_11"],
    createdAt: daysAgo(11),
    updatedAt: daysAgo(6)
  },
  {
    id: "asset_3",
    title: "The mechanism gap: why prospects still do not understand why you are different",
    format: "newsletter",
    pillar: "mechanism",
    funnelStage: "consideration",
    status: "edited",
    offerId: "offer_2",
    ctaType: "lead_magnet",
    leverageScore: 84,
    qualityScore: 81,
    harvestRate: 0,
    audiencePain: "People hear the offer but not the mechanism.",
    promise: "Make the underlying method legible enough to sell before the call.",
    enemy: "surface-level value propositions",
    mechanism: "Mechanism-first messaging",
    proof: "Use close-rate improvement proof from client work.",
    hook: "Your problem is not demand. It is mechanism invisibility.",
    outline: ["Problem", "Misread", "Mechanism", "Example", "CTA"],
    cta: "Get the mechanism memo.",
    successMetric: "Memo downloads",
    whyNow: "Mechanism pillar is near target but still under-supported for conversion.",
    sourceSignalIds: ["sig_4"],
    createdAt: daysAgo(9),
    updatedAt: daysAgo(5)
  },
  {
    id: "asset_4",
    title: "From offer drift to a $58k pipeline in 45 days",
    format: "carousel",
    pillar: "proof",
    funnelStage: "conversion",
    status: "brief",
    offerId: "offer_2",
    ctaType: "book_call",
    leverageScore: 88,
    qualityScore: 75,
    harvestRate: 0,
    audiencePain: "Founders do not trust strategic messaging until they see measurable proof.",
    promise: "Show what changes when the system is implemented correctly.",
    enemy: "philosophy without receipts",
    mechanism: "Next Best Asset Engine",
    proof: "$58k pipeline created from one clarified asset sequence.",
    hook: "Most founders do not need more content. They need proof that the right content changes revenue.",
    outline: ["Client context", "Before", "What changed", "Metric", "CTA"],
    cta: "Book a call to build your operating loop.",
    successMetric: "Calls booked",
    whyNow: "Proof pillar is still underweight and conversion assets need stronger evidence.",
    sourceSignalIds: ["sig_9"],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(4)
  },
  {
    id: "asset_5",
    title: "How to add CTAs without making your content feel cheap",
    format: "email",
    pillar: "offer",
    funnelStage: "conversion",
    status: "published",
    offerId: "offer_2",
    ctaType: "none",
    leverageScore: 71,
    qualityScore: 66,
    harvestRate: 0,
    audiencePain: "Founders avoid CTAs because they think trust and selling conflict.",
    promise: "Attach clean commercial next steps without killing authority.",
    enemy: "performative anti-selling posture",
    mechanism: "CTA alignment by funnel stage",
    proof: "",
    hook: "You do not have a trust problem. You have a missing next step.",
    outline: ["Problem", "Misbelief", "Framework", "Examples", "CTA"],
    cta: "",
    successMetric: "Applications",
    whyNow: "Offer support exists but some assets still miss CTA alignment.",
    sourceSignalIds: ["sig_12"],
    createdAt: daysAgo(13),
    updatedAt: daysAgo(10)
  },
  {
    id: "asset_6",
    title: "I do not need more productivity. I need fewer decisions.",
    format: "thread",
    pillar: "philosophy",
    funnelStage: "awareness",
    status: "published",
    offerId: undefined,
    ctaType: "consume_more",
    leverageScore: 64,
    qualityScore: 68,
    harvestRate: 0,
    audiencePain: "Founders confuse productivity tools with structural clarity.",
    promise: "Reframe the real problem around decision load.",
    enemy: "productivity theater",
    mechanism: "Decision compression",
    proof: "",
    hook: "I do not need more productivity. I need fewer decisions.",
    outline: ["Claim", "Why", "Contrast", "Implication", "CTA"],
    cta: "Read the full breakdown.",
    successMetric: "Thread engagement",
    whyNow: "Philosophy is useful but already close to overweight.",
    sourceSignalIds: ["sig_5"],
    createdAt: daysAgo(5),
    updatedAt: daysAgo(2)
  },
  {
    id: "asset_7",
    title: "The proof block every founder should bring into sales calls",
    format: "sales_asset",
    pillar: "proof",
    funnelStage: "conversion",
    status: "scripted",
    offerId: "offer_2",
    ctaType: "apply",
    leverageScore: 80,
    qualityScore: 72,
    harvestRate: 0,
    audiencePain: "Prospects stall because trust is generic instead of concrete.",
    promise: "Turn proof into a reusable objection-killing asset.",
    enemy: "vague client wins",
    mechanism: "Proof block library",
    proof: "Use before/after + quote + timeframe + mechanism.",
    hook: "If your proof cannot survive a skeptical buyer, it is not proof yet.",
    outline: ["Problem", "Proof block anatomy", "Example", "Usage", "CTA"],
    cta: "Apply for a strategy sprint.",
    successMetric: "Applications",
    whyNow: "Revenue pathways improve when proof is usable in selling, not just publishing.",
    sourceSignalIds: ["sig_10"],
    createdAt: daysAgo(6),
    updatedAt: daysAgo(3)
  },
  {
    id: "asset_8",
    title: "Why content ideas everywhere still produce no sales clarity",
    format: "youtube",
    pillar: "mechanism",
    funnelStage: "awareness",
    status: "recorded",
    offerId: "offer_1",
    ctaType: "lead_magnet",
    leverageScore: 77,
    qualityScore: 70,
    harvestRate: 0,
    audiencePain: "Ideas are abundant but disconnected from offers and proof.",
    promise: "Use one parent asset to connect trust creation to revenue.",
    enemy: "idea abundance with no system",
    mechanism: "Content waterfall",
    proof: "One asset can feed shorts, newsletter, sales email, and proof blocks.",
    hook: "Most content backlogs are not a creativity problem. They are a systems failure.",
    outline: ["Pain", "False diagnosis", "Waterfall", "Example", "CTA"],
    cta: "Get the waterfall map.",
    successMetric: "Lead magnet downloads",
    whyNow: "Market language keeps repeating the same disconnected-ideas pattern.",
    sourceSignalIds: ["sig_3"],
    createdAt: daysAgo(8),
    updatedAt: daysAgo(2)
  }
];

const assets = assetsBase.map((asset) => {
  const assetDerivatives = derivatives.filter((derivative) => derivative.parentAssetId === asset.id);
  return {
    ...asset,
    harvestRate: calculateHarvestRate(assetDerivatives)
  };
});

export const demoData: AppData = {
  profile: {
    id: "profile_1",
    founderName: "Mark Krizsan",
    companyName: "Corvuse",
    mechanismName: "Next Best Asset Engine",
    whoStatement: "We help founders turn market signals into strategic assets that compound trust and revenue.",
    primaryPlatform: "youtube",
    createdAt: daysAgo(30),
    updatedAt: daysAgo(1)
  },
  activeOfferId: "offer_2",
  signals: [
    { id: "sig_1", rawText: "I keep changing my offer every week because I cannot tell what actually matters.", source: "client_call", personType: "buyer", pillar: "problem", funnelStage: "consideration", painIntensity: 9, buyingIntent: 8, proofStrength: 5, offerRelevance: 9, status: "unprocessed", tags: ["offer", "clarity"], notes: "Classic founder drift.", createdAt: daysAgo(2), updatedAt: daysAgo(2) },
    { id: "sig_2", rawText: "My team waits on me for every decision, and I have become the bottleneck.", source: "client_call", personType: "founder", pillar: "problem", funnelStage: "awareness", painIntensity: 10, buyingIntent: 7, proofStrength: 4, offerRelevance: 8, status: "idea_created", tags: ["bottleneck"], notes: "", createdAt: daysAgo(3), updatedAt: daysAgo(3) },
    { id: "sig_3", rawText: "I have content ideas everywhere, but none of them connect to sales.", source: "dm", personType: "buyer", pillar: "mechanism", funnelStage: "awareness", painIntensity: 8, buyingIntent: 7, proofStrength: 4, offerRelevance: 9, status: "unprocessed", tags: ["content", "revenue"], notes: "", createdAt: daysAgo(4), updatedAt: daysAgo(4) },
    { id: "sig_4", rawText: "We are getting calls, but people still do not understand why our mechanism is different.", source: "email_reply", personType: "buyer", pillar: "mechanism", funnelStage: "consideration", painIntensity: 8, buyingIntent: 8, proofStrength: 5, offerRelevance: 10, status: "unprocessed", tags: ["mechanism"], notes: "", createdAt: daysAgo(1), updatedAt: daysAgo(1) },
    { id: "sig_5", rawText: "I do not need more productivity. I need fewer decisions.", source: "founder_insight", personType: "founder", pillar: "philosophy", funnelStage: "awareness", painIntensity: 7, buyingIntent: 5, proofStrength: 3, offerRelevance: 6, status: "used", tags: ["philosophy"], notes: "", createdAt: daysAgo(8), updatedAt: daysAgo(8) },
    { id: "sig_6", rawText: "I know my offer is valuable, but I cannot explain it simply.", source: "comment", personType: "audience", pillar: "offer", funnelStage: "consideration", painIntensity: 7, buyingIntent: 6, proofStrength: 4, offerRelevance: 8, status: "unprocessed", tags: ["offer", "messaging"], notes: "", createdAt: daysAgo(2), updatedAt: daysAgo(2) },
    { id: "sig_7", rawText: "What do you say when prospects want more proof before they book?", source: "question", personType: "audience", pillar: "proof", funnelStage: "conversion", painIntensity: 8, buyingIntent: 8, proofStrength: 8, offerRelevance: 9, status: "unprocessed", tags: ["proof", "sales"], notes: "", createdAt: daysAgo(1), updatedAt: daysAgo(1) },
    { id: "sig_8", rawText: "The market does not need more thought leadership. It needs stronger operating systems.", source: "competitor", personType: "unknown", pillar: "philosophy", funnelStage: "awareness", painIntensity: 5, buyingIntent: 4, proofStrength: 2, offerRelevance: 5, status: "archived", tags: ["positioning"], notes: "", createdAt: daysAgo(10), updatedAt: daysAgo(10) },
    { id: "sig_9", rawText: "Can you show a client example where content strategy actually changed pipeline?", source: "objection", personType: "buyer", pillar: "proof", funnelStage: "conversion", painIntensity: 9, buyingIntent: 9, proofStrength: 8, offerRelevance: 10, status: "unprocessed", tags: ["proof", "pipeline"], notes: "", createdAt: daysAgo(1), updatedAt: daysAgo(1) },
    { id: "sig_10", rawText: "I need sales proof blocks I can reuse on calls, not just testimonials in a folder.", source: "client_call", personType: "buyer", pillar: "proof", funnelStage: "conversion", painIntensity: 8, buyingIntent: 8, proofStrength: 9, offerRelevance: 10, status: "idea_created", tags: ["proof", "sales"], notes: "", createdAt: daysAgo(4), updatedAt: daysAgo(4) },
    { id: "sig_11", rawText: "My content sounds smart, but it does not move anyone toward the offer.", source: "testimonial", personType: "client", pillar: "offer", funnelStage: "consideration", painIntensity: 8, buyingIntent: 7, proofStrength: 7, offerRelevance: 9, status: "unprocessed", tags: ["cta", "offer"], notes: "", createdAt: daysAgo(3), updatedAt: daysAgo(3) },
    { id: "sig_12", rawText: "Every time I add a CTA, the post feels cheap.", source: "comment", personType: "audience", pillar: "offer", funnelStage: "conversion", painIntensity: 7, buyingIntent: 7, proofStrength: 3, offerRelevance: 8, status: "used", tags: ["cta"], notes: "", createdAt: daysAgo(12), updatedAt: daysAgo(12) }
  ],
  offers: [
    { id: "offer_1", name: "Asset Brief Template", rung: "free", price: 0, promise: "Clarify the next asset in one page.", mechanism: "Signal compression", cta: "Download the template.", status: "active", createdAt: daysAgo(20), updatedAt: daysAgo(2) },
    { id: "offer_2", name: "Media Operating Sprint", rung: "core", price: 5000, promise: "Build the founder-led media operating system around your next best asset.", mechanism: "Next Best Asset Engine", cta: "Book a strategy call.", status: "active", createdAt: daysAgo(18), updatedAt: daysAgo(1) },
    { id: "offer_3", name: "Founder Proximity Intensive", rung: "proximity", price: 12000, promise: "Direct strategic support for founder-led media and offer clarity.", mechanism: "Strategic decision compression", cta: "Apply for the intensive.", status: "draft", createdAt: daysAgo(6), updatedAt: daysAgo(6) }
  ],
  assets,
  assetSignals: assets.flatMap((asset) =>
    asset.sourceSignalIds.map((signalId) => ({
      id: `${asset.id}_${signalId}`,
      assetId: asset.id,
      signalId
    }))
  ),
  derivatives,
  proofItems,
  revenueEvents: [
    { id: "rev_1", assetId: "asset_1", offerId: "offer_1", leadSource: "YouTube", subscribers: 540, replies: 22, applications: 4, callsBooked: 2, callsWon: 1, revenue: 0, notes: "Strong opt-in asset.", createdAt: daysAgo(8) },
    { id: "rev_2", assetId: "asset_4", offerId: "offer_2", leadSource: "Carousel", subscribers: 190, replies: 14, applications: 6, callsBooked: 4, callsWon: 2, revenue: 10000, notes: "Proof asset converted well.", createdAt: daysAgo(4) },
    { id: "rev_3", assetId: "asset_7", offerId: "offer_2", leadSource: "Sales asset", subscribers: 80, replies: 7, applications: 5, callsBooked: 4, callsWon: 2, revenue: 10000, notes: "Used directly in calls.", createdAt: daysAgo(3) },
    { id: "rev_4", assetId: "asset_8", offerId: "offer_1", leadSource: "YouTube", subscribers: 420, replies: 18, applications: 3, callsBooked: 1, callsWon: 0, revenue: 0, notes: "Good awareness asset.", createdAt: daysAgo(2) }
  ],
  energyLogs: [
    { id: "eng_1", score: 8, note: "Recording day", createdAt: daysAgo(7) },
    { id: "eng_2", score: 7, note: "Good writing day", createdAt: daysAgo(6) },
    { id: "eng_3", score: 6, note: "Better for editing", createdAt: daysAgo(5) },
    { id: "eng_4", score: 5, note: "Administrative drag", createdAt: daysAgo(4) },
    { id: "eng_5", score: 7, note: "Recovered", createdAt: daysAgo(3) },
    { id: "eng_6", score: 6, note: "Good enough for newsletter work", createdAt: daysAgo(2) },
    { id: "eng_7", score: 8, note: "High leverage day", createdAt: daysAgo(1) }
  ],
  recommendations: [],
  decisionLogs: [
    { id: "dec_1", decision: "Anchor the system around one next-best-asset decision", domain: "product", reason: "Avoid generic calendar drift.", reviewDate: daysAgo(-14), status: "active", createdAt: daysAgo(15), updatedAt: daysAgo(15) },
    { id: "dec_2", decision: "Keep revenue attribution manual in v1", domain: "ops", reason: "Speed matters more than automation.", reviewDate: daysAgo(-21), status: "active", createdAt: daysAgo(10), updatedAt: daysAgo(10) },
    { id: "dec_3", decision: "Use proof as an engine input, not just an archive", domain: "strategy", reason: "Proof should shape recommendations and conversion.", reviewDate: daysAgo(-30), status: "reviewed", createdAt: daysAgo(9), updatedAt: daysAgo(9) }
  ]
};
