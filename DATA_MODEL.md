# DATA_MODEL.md

# Corvuse Media OS — Data Model

## Purpose

This document defines the core data model for Corvuse Media OS.

The app is built around one operating loop:

**Signal → Insight → Asset → Distribution → Engagement → Conversion → Proof → Better Signal**

The data model should support that loop before anything else.

This is not a generic content calendar, task manager, CRM, or notes app. Those categories are where good intentions go to become beige software.

The model exists to help the founder:

1. Capture market signals
2. Turn signals into strategic assets
3. Produce derivative assets
4. Connect assets to offers and CTAs
5. Attribute engagement and revenue
6. Reuse proof
7. Protect founder energy and decision capacity

## Core Entities

The MVP should include these entities:

1. Profile
2. Signal
3. Offer
4. Asset
5. AssetSignal
6. Derivative
7. ProofItem
8. RevenueEvent
9. EnergyLog
10. Recommendation
11. DecisionLog

## Entity Relationship Overview

```text
Profile
  ├── Signals
  ├── Offers
  ├── Assets
  │     ├── AssetSignals
  │     ├── Derivatives
  │     └── RevenueEvents
  ├── ProofItems
  ├── EnergyLogs
  ├── Recommendations
  └── DecisionLogs
```

Primary loop:

```text
Signal → Asset → Derivative → RevenueEvent → ProofItem → Recommendation
```

## TypeScript Types

Use these TypeScript interfaces as the source of truth for the frontend.

```ts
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
```

## Supabase SQL Schema

Use this schema when connecting Supabase.

For MVP, the app may use mock data or localStorage. Supabase should be prepared, but not required for the first working version.

```sql
create table profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  founder_name text not null default '',
  company_name text not null default '',
  mechanism_name text not null default '',
  who_statement text not null default '',
  primary_platform text default 'youtube',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table signals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  raw_text text not null,
  source text check (
    source in (
      'client_call',
      'comment',
      'dm',
      'email_reply',
      'founder_insight',
      'competitor',
      'testimonial',
      'objection',
      'question'
    )
  ) default 'founder_insight',
  person_type text check (
    person_type in (
      'founder',
      'buyer',
      'audience',
      'client',
      'unknown'
    )
  ) default 'unknown',
  pillar text check (
    pillar in (
      'problem',
      'mechanism',
      'proof',
      'philosophy',
      'offer'
    )
  ) default 'problem',
  funnel_stage text check (
    funnel_stage in (
      'awareness',
      'consideration',
      'conversion',
      'loyalty'
    )
  ) default 'awareness',
  pain_intensity int default 5,
  buying_intent int default 5,
  proof_strength int default 1,
  offer_relevance int default 5,
  status text check (
    status in (
      'unprocessed',
      'idea_created',
      'asset_created',
      'used',
      'archived'
    )
  ) default 'unprocessed',
  tags text[] default '{}',
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table offers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  rung text check (
    rung in (
      'free',
      'entry',
      'core',
      'acceleration',
      'proximity'
    )
  ) default 'core',
  price numeric default 0,
  promise text,
  mechanism text,
  cta text,
  status text check (
    status in (
      'draft',
      'active',
      'paused',
      'archived'
    )
  ) default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  title text not null,
  format text check (
    format in (
      'youtube',
      'short',
      'email',
      'carousel',
      'thread',
      'newsletter',
      'sales_asset',
      'landing_section'
    )
  ) default 'youtube',
  pillar text check (
    pillar in (
      'problem',
      'mechanism',
      'proof',
      'philosophy',
      'offer'
    )
  ) default 'problem',
  funnel_stage text check (
    funnel_stage in (
      'awareness',
      'consideration',
      'conversion',
      'loyalty'
    )
  ) default 'awareness',
  status text check (
    status in (
      'idea',
      'brief',
      'scripted',
      'recorded',
      'edited',
      'published',
      'measured',
      'archived'
    )
  ) default 'idea',
  offer_id uuid references offers(id),
  cta_type text check (
    cta_type in (
      'lead_magnet',
      'reply',
      'book_call',
      'apply',
      'buy_entry',
      'consume_more',
      'none'
    )
  ) default 'none',
  leverage_score numeric default 0,
  quality_score numeric default 0,
  harvest_rate numeric default 0,
  audience_pain text,
  promise text,
  enemy text,
  mechanism text,
  proof text,
  hook text,
  outline jsonb default '[]',
  cta text,
  success_metric text,
  why_now text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table asset_signals (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete cascade,
  signal_id uuid references signals(id) on delete cascade
);

create table derivatives (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  parent_asset_id uuid references assets(id) on delete cascade,
  type text not null,
  title text not null default '',
  status text check (
    status in (
      'not_started',
      'drafted',
      'edited',
      'published'
    )
  ) default 'not_started',
  published_url text,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table proof_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  client_name text default '',
  before_state text default '',
  after_state text default '',
  measurable_result text default '',
  timeframe text default '',
  quote text default '',
  mechanism_used text default '',
  objection_overcome text default '',
  permission_status text check (
    permission_status in (
      'unknown',
      'requested',
      'approved',
      'denied'
    )
  ) default 'unknown',
  strength numeric default 0,
  linked_asset_ids text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table revenue_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  asset_id uuid references assets(id),
  offer_id uuid references offers(id),
  lead_source text default '',
  subscribers int default 0,
  replies int default 0,
  applications int default 0,
  calls_booked int default 0,
  calls_won int default 0,
  revenue numeric default 0,
  notes text,
  created_at timestamptz default now()
);

create table energy_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  score int not null check (score >= 1 and score <= 10),
  note text,
  created_at timestamptz default now()
);

create table recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  type text check (
    type in (
      'next_best_asset',
      'proof_gap',
      'pillar_imbalance',
      'revenue_gap',
      'energy_warning',
      'harvest_gap',
      'offer_gap',
      'cta_gap',
      'signal_gap'
    )
  ),
  priority text check (
    priority in (
      'critical',
      'high',
      'medium',
      'low'
    )
  ) default 'medium',
  title text not null,
  explanation text default '',
  action_label text default '',
  target_screen text default '',
  target_id uuid,
  score numeric default 0,
  dismissed boolean default false,
  completed boolean default false,
  created_at timestamptz default now()
);

create table decision_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  decision text not null,
  domain text default '',
  reason text default '',
  review_date date,
  status text check (
    status in (
      'active',
      'reviewed',
      'reversed',
      'archived'
    )
  ) default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

## Suggested Indexes

Add these later if the app uses Supabase at meaningful volume.

```sql
create index idx_signals_user_id on signals(user_id);
create index idx_signals_pillar on signals(pillar);
create index idx_signals_status on signals(status);
create index idx_signals_source on signals(source);
create index idx_assets_user_id on assets(user_id);
create index idx_assets_pillar on assets(pillar);
create index idx_assets_status on assets(status);
create index idx_assets_offer_id on assets(offer_id);
create index idx_derivatives_parent_asset_id on derivatives(parent_asset_id);
create index idx_revenue_events_asset_id on revenue_events(asset_id);
create index idx_revenue_events_offer_id on revenue_events(offer_id);
create index idx_energy_logs_user_id on energy_logs(user_id);
create index idx_recommendations_user_id on recommendations(user_id);
```

## MVP Data Persistence Recommendation

For the first working build:

1. Use demo data.
2. Store app state in React state.
3. Optionally persist to localStorage.
4. Keep Supabase schema ready.
5. Do not block core functionality on Supabase auth or environment variables.

The app should be useful immediately after install.

Supabase is for later hardening.

## Scoring Models

## Signal Score

Signal score measures how valuable a raw market input is.

```ts
signalScore = average(painIntensity, buyingIntent, offerRelevance) * 10
```

Then add source boost:

```ts
const sourceBoost = {
  client_call: 15,
  objection: 20,
  email_reply: 12,
  comment: 8,
  founder_insight: 5,
  testimonial: 18,
  dm: 10,
  question: 8,
  competitor: 5
};
```

Final value:

```ts
finalSignalScore = Math.min(100, signalScore + sourceBoost[source]);
```

## Content Pillar Targets

Target ratios:

```ts
const targetPillarRatios = {
  problem: 25,
  mechanism: 25,
  proof: 25,
  philosophy: 15,
  offer: 10
};
```

Use current asset distribution to calculate whether a pillar is underweight, healthy, or overweight.

```ts
pillarGapScore = Math.max(0, targetRatio[pillar] - actualRatio[pillar]) * 4;
```

Cap at 100.

## Next Best Asset Score

The Next Best Asset Engine should use this formula:

```ts
leverageScore =
  signalScore * 0.25 +
  pillarGapScore * 0.20 +
  offerRelevanceScore * 0.20 +
  proofScore * 0.15 +
  harvestPotentialScore * 0.10 +
  energyFitScore * 0.10;
```

## Offer Relevance Score

```ts
offerRelevanceScore = offerRelevance * 10;
```

If the asset supports an active core or acceleration offer, add 10.

Cap at 100.

## Proof Score

Rules:

- If asset pillar is proof: +20
- If a related proof item exists: +20
- If proof text exists on asset: +15
- If asset needs proof but has none: -10

Normalize to 0–100.

## Harvest Potential Score

```ts
const harvestPotentialScore = {
  youtube: 90,
  sales_asset: 75,
  landing_section: 70,
  newsletter: 65,
  email: 60,
  carousel: 55,
  thread: 50,
  short: 40
};
```

## Energy Fit Score

If energy is 7 or higher:

```ts
const highEnergyFit = {
  youtube: 90,
  sales_asset: 80,
  newsletter: 75,
  email: 70,
  landing_section: 70,
  carousel: 65,
  thread: 65,
  short: 60
};
```

If energy is 5–6:

```ts
const mediumEnergyFit = {
  email: 85,
  carousel: 80,
  thread: 80,
  newsletter: 75,
  short: 70,
  sales_asset: 65,
  landing_section: 65,
  youtube: 55
};
```

If energy is 4 or lower:

```ts
const lowEnergyFit = {
  sales_asset: 65,
  carousel: 60,
  thread: 60,
  email: 55,
  newsletter: 50,
  landing_section: 50,
  short: 45,
  youtube: 30
};
```

## Script Readiness Score

Score out of 100:

```ts
const scriptReadinessWeights = {
  hookSpecificity: 15,
  painClarity: 15,
  mechanismClarity: 15,
  proof: 15,
  retentionStructure: 10,
  ctaAlignment: 10,
  founderVoice: 10,
  titleClarity: 10
};
```

Status labels:

```ts
if (score >= 85) return "Record now.";
if (score >= 70) return "Good. Strengthen weak sections.";
if (score >= 50) return "Do not record yet.";
return "This is a thought, not an asset.";
```

## Harvest Rate

```ts
harvestRate = completedDerivatives / totalDerivatives * 100;
```

Completed derivative means status is `published`.

Labels:

```ts
if (harvestRate <= 30) return "Under-harvested";
if (harvestRate <= 60) return "Partially harvested";
if (harvestRate <= 85) return "Strong extraction";
return "Fully harvested";
```

## Proof Strength

```ts
proofStrength =
  hasBeforeAfter * 20 +
  hasMetric * 25 +
  hasQuote * 20 +
  hasTimeframe * 15 +
  hasMechanism * 10 +
  permissionApproved * 10;
```

Each condition is either 1 or 0.

## Revenue Metrics

Use safe division.

```ts
replyRate = replies / subscribers;
applicationRate = applications / subscribers;
bookingRate = callsBooked / applications;
closeRate = callsWon / callsBooked;
revenuePerEngagedLead = revenue / Math.max(1, replies + applications + callsBooked);
```

Never return `NaN`, `Infinity`, or `undefined`.

Use 0 when denominator is 0.

## Default Derivatives

Every major parent asset can generate these derivatives:

```ts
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
```

## Demo Data Requirements

The app should ship with realistic demo data.

Minimum demo dataset:

- 1 profile
- 12 signals
- 3 offers
- 8 assets
- 8–16 derivatives
- 4 proof items
- 4 revenue events
- 7 energy logs
- 3 recommendations
- 3 decision logs

## Example Demo Signals

```text
I keep changing my offer every week because I cannot tell what actually matters.
```

```text
My team waits on me for every decision, and I have become the bottleneck.
```

```text
I have content ideas everywhere, but none of them connect to sales.
```

```text
We are getting calls, but people still do not understand why our mechanism is different.
```

```text
I do not need more productivity. I need fewer decisions.
```

```text
I know my offer is valuable, but I cannot explain it simply.
```

```text
I keep posting, but I do not know which content actually creates buyers.
```

```text
Every time we grow, the business gets more complex instead of more clear.
```

```text
I feel like I am the system holding the company together.
```

```text
People like my content, but they are not booking calls.
```

```text
I need a better way to turn client wins into content.
```

```text
The real issue is not effort. It is decision architecture.
```

## Example Demo Offers

```text
Founder Clarity Diagnostic
```

```text
Decision Architecture Sprint
```

```text
Corvuse Advisory
```

## Example Demo Proof Items

```text
Founder reduced offer confusion and clarified one core offer in 7 days.
```

```text
Client stopped rebuilding their funnel weekly and committed to one diagnostic path.
```

```text
Founder replaced scattered content ideas with one asset ladder tied to sales calls.
```

```text
Team reduced decision bottlenecks by installing a decision filter and weekly review rhythm.
```

## Data Access Layer

Create a clean data boundary.

Suggested files:

```text
/lib/types.ts
/lib/demoData.ts
/lib/storage.ts
/lib/scoring.ts
/lib/recommendations.ts
/lib/supabase.ts
```

### `/lib/types.ts`

Contains all TypeScript interfaces and enums.

### `/lib/demoData.ts`

Contains seeded demo objects.

### `/lib/storage.ts`

Handles localStorage or mock persistence.

Suggested methods:

```ts
getAppState()
saveAppState(state)
resetDemoData()
createSignal(signal)
updateSignal(id, updates)
deleteSignal(id)
createAsset(asset)
updateAsset(id, updates)
deleteAsset(id)
createDerivative(derivative)
updateDerivative(id, updates)
createProofItem(proof)
updateProofItem(id, updates)
createRevenueEvent(event)
updateRevenueEvent(id, updates)
createEnergyLog(log)
createDecisionLog(log)
```

### `/lib/scoring.ts`

Contains pure scoring functions.

Suggested functions:

```ts
calculateSignalScore(signal)
calculatePillarDistribution(assets)
calculatePillarGapScore(pillar, assets)
calculateOfferRelevanceScore(signal, offer)
calculateProofScore(asset, proofItems)
calculateHarvestPotentialScore(format)
calculateEnergyFitScore(format, energyAverage)
calculateLeverageScore(candidate)
calculateScriptReadiness(asset)
calculateHarvestRate(derivatives)
calculateProofStrength(proof)
calculateRevenueMetrics(revenueEvents)
```

### `/lib/recommendations.ts`

Contains recommendation logic.

Suggested functions:

```ts
generateNextBestAssetRecommendation(state)
generateBottleneckRecommendation(state)
generateTopRecommendations(state)
detectContentImbalance(state)
detectProofGap(state)
detectRevenueGap(state)
detectHarvestGap(state)
detectEnergyWarning(state)
```

### `/lib/supabase.ts`

Optional client setup.

The app should not crash if Supabase env vars are missing.

## Recommended App State Shape

For local/mock mode:

```ts
export interface AppState {
  profile: Profile;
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
```

## Validation Rules

Use lightweight validation.

Required fields:

### Signal

- rawText
- source
- pillar
- funnelStage

### Asset

- title
- format
- pillar
- funnelStage

### Offer

- name
- rung
- status

### ProofItem

At least one of:

- beforeState
- afterState
- measurableResult
- quote

### RevenueEvent

At least one of:

- replies
- applications
- callsBooked
- callsWon
- revenue

### EnergyLog

- score between 1 and 10

## Empty State Requirements

Every screen must work with zero data.

Empty states should guide action.

Examples:

### No signals

```text
No market signals yet. Capture the exact words your audience, prospects, or clients are using.
```

### No assets

```text
No assets yet. Create one from a high-intent signal.
```

### No proof

```text
No proof items yet. Capture a client before/after, quote, or measurable result.
```

### No revenue events

```text
No revenue attribution yet. Log which assets created replies, calls, or revenue.
```

### No energy logs

```text
No energy logs yet. Log today’s founder energy to calibrate your work mode.
```

## Core Rule

If a new field or entity does not help the system move from:

```text
Market signal → asset → revenue/proof
```

do not add it in v1.
