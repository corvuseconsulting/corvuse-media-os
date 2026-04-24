# BUILD_SPEC.md

# Corvuse Media OS — Build Specification

## Build Target

Build a new app from scratch called **Corvuse Media OS**.

This is a founder-led media operating system that turns market signals into high-quality assets, distributes them through a content waterfall, and connects trust creation to revenue.

This is not a generic content calendar.

This is not a generic task manager.

This is not a notes app with nicer furniture.

The entire app exists to answer one question:

> What is the highest-leverage asset I should create next?

## Core Product Thesis

Founder-led media output improves when the system reduces the distance between:

**Market signal → Strategic asset → Published content → CTA → Revenue → Proof**

Most founders create from vibes, scattered notes, random inspiration, or platform pressure.

Corvuse Media OS should force a better operating loop:

1. Capture what the market is already saying.
2. Convert those signals into strategic assets.
3. Score the quality of the asset before production.
4. Turn one asset into many derivative assets.
5. Connect each asset to a CTA and offer.
6. Track which assets create replies, calls, and revenue.
7. Feed proof back into the next asset.

The system should increase:

- Output quality
- Output speed
- Asset reuse
- Proof creation
- Revenue clarity
- Founder decision clarity

The system should decrease:

- Decision fatigue
- Generic content
- Underused ideas
- Vanity analytics
- Founder bottleneck drag
- Content disconnected from offers

## Tech Stack

Use:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Supabase-ready architecture
- Mock/demo data fallback if Supabase environment variables are missing

Do not require Supabase for the first working local version.

The app must run locally with demo data even if there is no backend configured.

Use clean TypeScript types and local mock data first.

Prepare the architecture so Supabase can be connected later.

## Required Screens

Build these primary screens:

1. Command Center
2. Market Intelligence
3. Asset Lab
4. Production Waterfall
5. Proof Engine
6. Revenue Engine
7. Founder OS
8. Settings

## Navigation

Use a simple sidebar layout.

Primary nav items:

- Command Center
- Market Intelligence
- Asset Lab
- Production Waterfall
- Proof Engine
- Revenue Engine
- Founder OS
- Settings

The app should feel like a dense founder cockpit, not a bloated SaaS dashboard from a company that discovered gradients and lost its soul.

## Design System

Use a premium dark UI.

Suggested values:

```css
--bg: #080b0f;
--sidebar-bg: #0a0e13;
--card-bg: #11161d;
--surface: #161c24;
--border: #1c2129;
--border-light: #252b33;
--text: #e6edf3;
--text-secondary: #8b949e;
--text-muted: #555d66;
--accent: #4ec9b0;
--accent-glow: rgba(78, 201, 176, 0.10);
--warning: #d4a574;
--danger: #e0556a;
--radius: 12px;
```

Design principles:

- Dark
- Premium
- Dense but readable
- Card-based
- Clear hierarchy
- Minimal decoration
- Useful empty states
- Scores and badges where useful
- Avoid unnecessary charts
- Do not bury the core action

The Next Best Asset must be the visual priority of the Command Center.

## Core Data Objects

The app should be built around these objects:

1. Signal
2. Asset
3. Derivative
4. Offer
5. ProofItem
6. RevenueEvent
7. EnergyLog
8. Recommendation
9. DecisionLog

Use TypeScript interfaces for all of these.

## Screen 1: Command Center

The Command Center is the home screen.

It must answer:

> What is the highest-leverage asset I should create next?

### Required Panels

The Command Center must show:

1. Next Best Asset
2. Current Bottleneck
3. Content Portfolio Health
4. Production Harvest Rate
5. Revenue Snapshot
6. Founder Energy
7. Top 3 Recommendations

### Next Best Asset Card

This should be the largest and most important card.

Show:

- Asset title
- Format
- Pillar
- Funnel stage
- Leverage score
- Why this asset now
- Source signal
- Offer supported
- CTA type
- Recommended next action

Buttons:

- Create Asset Brief
- Open in Asset Lab
- Create Derivatives
- Mark as In Progress
- Mark as Complete

### Current Bottleneck

Detect and display the biggest operational bottleneck.

Possible bottlenecks:

- Not enough market signals
- Too much philosophy content
- Not enough proof content
- Low harvest rate
- No active offer
- Assets missing CTA
- Low founder energy
- Weak script readiness
- Revenue not attributed
- Proof library too thin

The bottleneck should include:

- Bottleneck label
- Why it matters
- Recommended fix
- Button to go to the relevant screen

### Content Portfolio Health

Show distribution across content pillars:

- Problem
- Mechanism
- Proof
- Philosophy
- Offer

Target ratios:

- Problem: 25%
- Mechanism: 25%
- Proof: 25%
- Philosophy: 15%
- Offer: 10%

Show whether each pillar is:

- Underweight
- Healthy
- Overweight

### Production Harvest Rate

Show:

- Total parent assets
- Total derivative assets
- Average Harvest Rate
- Under-harvested assets
- Assets ready for repurposing

### Revenue Snapshot

Show:

- Total manual revenue attributed
- Replies
- Applications
- Calls booked
- Calls won
- Revenue per engaged lead
- Top revenue asset

### Founder Energy

Show:

- Latest energy score
- Seven-log average
- Recommended work mode

Work mode logic:

- Energy 7 or higher: Record, write, strategize
- Energy 5–6: Edit, repurpose, write email
- Energy 4 or lower: Organize proof, clean vault, light admin

### Top 3 Recommendations

Recommendations should be calculated from app data.

Examples:

- Capture more market signals
- Create a proof asset
- Add CTA to assets missing CTA
- Repurpose under-harvested assets
- Add proof to weak assets
- Log revenue attribution
- Create an active offer
- Record while energy is high

## Screen 2: Market Intelligence

Market Intelligence is the input layer.

It stores raw market signals.

### Signal Fields

Each signal must include:

- id
- rawText
- source
- personType
- pillar
- funnelStage
- painIntensity
- buyingIntent
- proofStrength
- offerRelevance
- status
- tags
- notes
- createdAt
- updatedAt

### Source Options

- client_call
- comment
- dm
- email_reply
- founder_insight
- competitor
- testimonial
- objection
- question

### Person Type Options

- founder
- buyer
- audience
- client
- unknown

### Pillar Options

- problem
- mechanism
- proof
- philosophy
- offer

### Funnel Stage Options

- awareness
- consideration
- conversion
- loyalty

### Status Options

- unprocessed
- idea_created
- asset_created
- used
- archived

### Required Features

Market Intelligence must allow the user to:

- Create a signal
- Edit a signal
- Delete a signal
- Filter signals by source
- Filter signals by pillar
- Filter signals by status
- Search signal text
- Convert signal into asset
- See signal score

### Signal Score

Calculate signal score:

```ts
signalScore = average(painIntensity, buyingIntent, offerRelevance) * 10
```

Then add source boost:

- client_call: +15
- objection: +20
- email_reply: +12
- comment: +8
- founder_insight: +5
- testimonial: +18
- dm: +10
- question: +8
- competitor: +5

Cap final score at 100.

## Screen 3: Asset Lab

Asset Lab turns signals into strategic media assets.

### Asset Fields

Each asset must include:

- id
- title
- format
- pillar
- funnelStage
- status
- offerId
- ctaType
- leverageScore
- qualityScore
- harvestRate
- audiencePain
- promise
- enemy
- mechanism
- proof
- hook
- outline
- cta
- successMetric
- whyNow
- sourceSignalIds
- createdAt
- updatedAt

### Asset Format Options

- youtube
- short
- email
- carousel
- thread
- newsletter
- sales_asset
- landing_section

### Asset Status Options

- idea
- brief
- scripted
- recorded
- edited
- published
- measured
- archived

### CTA Type Options

- lead_magnet
- reply
- book_call
- apply
- buy_entry
- consume_more
- none

### Required Features

Asset Lab must allow the user to:

- View all assets
- Create an asset manually
- Create an asset from a signal
- Edit asset fields
- Generate an asset brief
- Generate hooks
- Score script readiness
- Create derivatives
- Link asset to offer
- Set CTA type
- Update asset status

## Next Best Asset Engine

The Next Best Asset Engine is the core product feature.

It should recommend the highest-leverage asset based on:

- Market signal strength
- Pillar gap
- Offer relevance
- Proof availability
- Harvest potential
- Founder energy fit

### Leverage Score Formula

```ts
leverageScore =
  signalScore * 0.25 +
  pillarGapScore * 0.20 +
  offerRelevanceScore * 0.20 +
  proofScore * 0.15 +
  harvestPotentialScore * 0.10 +
  energyFitScore * 0.10
```

### signalScore

Use the Signal Score formula from Market Intelligence.

### pillarGapScore

Use target ratios:

- Problem: 25
- Mechanism: 25
- Proof: 25
- Philosophy: 15
- Offer: 10

Calculate current asset distribution by pillar.

```ts
pillarGapScore = Math.max(0, targetRatio[pillar] - actualRatio[pillar]) * 4
```

Cap at 100.

### offerRelevanceScore

```ts
offerRelevanceScore = offerRelevance * 10
```

If the asset supports an active core or acceleration offer, add +10.

Cap at 100.

### proofScore

Rules:

- If asset pillar is proof: +20
- If a related proof item exists: +20
- If proof text is present on asset: +15
- If asset requires proof but has none: -10

Normalize/cap between 0 and 100.

### harvestPotentialScore

Use format score:

- youtube: 90
- sales_asset: 75
- newsletter: 65
- email: 60
- carousel: 55
- thread: 50
- short: 40
- landing_section: 70

### energyFitScore

Use latest or average energy.

If energy is 7 or higher:

- youtube: 90
- sales_asset: 80
- newsletter: 75
- email: 70
- carousel: 65
- thread: 65
- short: 60
- landing_section: 70

If energy is 5–6:

- email: 85
- carousel: 80
- thread: 80
- newsletter: 75
- short: 70
- sales_asset: 65
- landing_section: 65
- youtube: 55

If energy is 4 or lower:

- proof organization: 90
- sales_asset: 65
- carousel: 60
- thread: 60
- email: 55
- newsletter: 50
- short: 45
- youtube: 30
- landing_section: 50

If work type does not exactly match, choose the closest asset format.

### Candidate Generation

Generate asset candidates from:

- Unprocessed signals
- High-scoring signals
- Underweight pillars
- Existing proof items
- Assets missing derivatives
- Offers with no supporting assets
- Revenue gaps
- Founder energy state

### Recommendation Output

Each recommendation must include:

- title
- explanation
- priority
- score
- target screen
- suggested asset format
- pillar
- funnel stage
- source signal
- suggested CTA
- why now

## Asset Brief Generator

From a signal, generate an asset brief.

The brief should include:

- Title
- Format
- Pillar
- Funnel stage
- Audience pain
- Core promise
- Enemy or misconception
- Mechanism
- Proof
- Hook
- Outline
- CTA
- Success metric
- Why now

### Brief Template Logic

Use deterministic templates first.

Do not require AI for v1.

Example logic:

If signal pillar is problem:

- Title should expose the cost of the problem.
- Hook should mirror the painful phrase.
- CTA should usually be lead_magnet, reply, or book_call.

If signal pillar is mechanism:

- Title should explain a named method.
- Hook should contrast mechanism with common mistake.
- CTA should usually be consume_more, lead_magnet, or book_call.

If signal pillar is proof:

- Title should emphasize before/after transformation.
- Hook should start with result or surprising turnaround.
- CTA should usually be apply, book_call, or reply.

If signal pillar is philosophy:

- Title should state a strong belief.
- Hook should be contrarian or identity-based.
- CTA should usually be consume_more or reply.

If signal pillar is offer:

- Title should clarify who the offer is for and what problem it solves.
- Hook should call out readiness or urgency without fake scarcity.
- CTA should usually be apply, book_call, or buy_entry.

## Hook Lab

Generate hooks using five formats:

1. Specific Result
2. Contrarian Statement
3. Painful Mirror
4. Stakes Frame
5. Named System

### Hook Examples

Specific Result:

```text
How to fix [pain] without adding more meetings, tools, or founder chaos.
```

Contrarian Statement:

```text
Your problem is not [surface problem]. It is [deeper mechanism problem].
```

Painful Mirror:

```text
If every decision still runs through you, you do not have a business. You have a bottleneck with branding.
```

Stakes Frame:

```text
The longer you delay [decision/problem], the more expensive the company becomes to run.
```

Named System:

```text
The [Mechanism Name] Method: how founders turn [pain] into [desired result].
```

## Script Readiness Score

Score every asset out of 100.

### Categories

- Hook specificity: 15
- Pain clarity: 15
- Mechanism clarity: 15
- Proof: 15
- Retention structure: 10
- CTA alignment: 10
- Founder voice: 10
- Title clarity: 10

### Status Labels

If total score is 85 or higher:

```text
Record now.
```

If total score is 70–84:

```text
Good. Strengthen weak sections.
```

If total score is 50–69:

```text
Do not record yet.
```

If total score is below 50:

```text
This is a thought, not an asset.
```

### Heuristics

Hook specificity:

- Higher score if hook contains a specific pain, result, number, audience, timeframe, or named mechanism.

Pain clarity:

- Higher score if audience pain is concrete and founder-specific.

Mechanism clarity:

- Higher score if the asset references a clear mechanism, method, system, or named framework.

Proof:

- Higher score if proof includes before/after, quote, metric, client story, or example.

Retention structure:

- Higher score if outline contains 5–8 clear beats.

CTA alignment:

- Higher score if CTA matches funnel stage.

Suggested CTA alignment:

- Awareness: consume_more, lead_magnet
- Consideration: lead_magnet, reply
- Conversion: book_call, apply, buy_entry
- Loyalty: reply, consume_more

Founder voice:

- Higher score if the asset includes mechanism language, founder thesis, or stored company language.

Title clarity:

- Higher score if title is specific, under 80 characters, and contains a clear promise or pain.

## Screen 4: Production Waterfall

Production Waterfall tracks derivative assets.

### Derivative Fields

Each derivative must include:

- id
- parentAssetId
- type
- title
- status
- publishedUrl
- notes
- createdAt
- updatedAt

### Default Derivatives

Every major parent asset can generate:

- Short Clip 1
- Short Clip 2
- Short Clip 3
- Newsletter
- Sales/Nurture Email
- X/Threads Post
- LinkedIn Carousel
- Sales Enablement Asset

### Derivative Status Options

- not_started
- drafted
- edited
- published

### Required Features

Production Waterfall must allow the user to:

- View parent assets
- Generate derivatives from a parent asset
- Update derivative status
- Add/edit derivative title
- Add published URL
- Calculate Harvest Rate
- Filter under-harvested assets

### Harvest Rate Formula

```ts
harvestRate = completedDerivatives / totalDerivatives * 100
```

Where completed derivative means status is `published`.

### Harvest Labels

- 0–30: Under-harvested
- 31–60: Partially harvested
- 61–85: Strong extraction
- 86–100: Fully harvested

## Screen 5: Proof Engine

Proof Engine stores client wins and turns them into proof assets.

### Proof Fields

Each proof item must include:

- id
- clientName
- beforeState
- afterState
- measurableResult
- timeframe
- quote
- mechanismUsed
- objectionOvercome
- permissionStatus
- strength
- createdAt
- updatedAt

### Permission Status Options

- unknown
- requested
- approved
- denied

### Proof Strength Formula

```ts
proofStrength =
  hasBeforeAfter * 20 +
  hasMetric * 25 +
  hasQuote * 20 +
  hasTimeframe * 15 +
  hasMechanism * 10 +
  permissionApproved * 10
```

Where each condition is either 1 or 0.

### Required Features

Proof Engine must allow the user to:

- Create proof item
- Edit proof item
- Delete proof item
- Calculate proof strength
- Generate proof asset ideas
- Link proof to assets

### Proof Asset Ideas

Generate these from each proof item:

- YouTube proof segment
- Short clip
- Email
- Carousel
- Thread
- Sales call story
- Landing page proof block
- Objection response

## Screen 6: Revenue Engine

Revenue Engine tracks manual attribution.

### Revenue Event Fields

Each revenue event must include:

- id
- assetId
- offerId
- leadSource
- subscribers
- replies
- applications
- callsBooked
- callsWon
- revenue
- notes
- createdAt

### Required Features

Revenue Engine must allow the user to:

- Create revenue event
- Edit revenue event
- Delete revenue event
- Link revenue event to asset
- Link revenue event to offer
- Calculate revenue metrics
- Show top revenue assets
- Show assets with no CTA
- Show offers with no supporting assets

### Revenue Metrics

```ts
replyRate = replies / subscribers
applicationRate = applications / subscribers
bookingRate = callsBooked / applications
closeRate = callsWon / callsBooked
revenuePerEngagedLead = revenue / max(1, replies + applications + callsBooked)
```

Use safe division. Do not return NaN or Infinity.

## Screen 7: Founder OS

Founder OS protects the operator.

### Energy Log Fields

Each energy log must include:

- id
- score
- note
- createdAt

### Decision Log Fields

Each decision log must include:

- id
- decision
- domain
- reason
- reviewDate
- status
- createdAt
- updatedAt

### Required Features

Founder OS must allow the user to:

- Log energy
- View latest energy
- View average energy
- Get work mode recommendation
- Create decision log
- Edit decision log
- Delete decision log
- View bottleneck history if available

### Work Mode Logic

Energy 7 or higher:

```text
Record, write, strategize.
```

Energy 5–6:

```text
Edit, repurpose, write email.
```

Energy 4 or lower:

```text
Organize proof, clean vault, light admin.
```

## Screen 8: Settings

Settings should include:

- Founder name
- Company name
- Mechanism name
- WHO statement
- Primary platform
- Active offer
- Demo data reset
- Export data if local/mock storage is implemented
- Import data if local/mock storage is implemented

Settings should be simple.

Do not overbuild.

## Offers

Offers are required because assets need CTAs and revenue pathways.

### Offer Fields

Each offer must include:

- id
- name
- rung
- price
- promise
- mechanism
- cta
- status
- createdAt
- updatedAt

### Offer Rung Options

- free
- entry
- core
- acceleration
- proximity

### Offer Status Options

- draft
- active
- paused
- archived

## Recommendations

Recommendations should be generated from data.

### Recommendation Types

- next_best_asset
- proof_gap
- pillar_imbalance
- revenue_gap
- energy_warning
- harvest_gap
- offer_gap
- cta_gap
- signal_gap

### Recommendation Fields

Each recommendation must include:

- id
- type
- priority
- title
- explanation
- actionLabel
- targetScreen
- targetId
- score
- dismissed
- completed
- createdAt

### Priority Options

- critical
- high
- medium
- low

## Demo Data

The app must include realistic demo data so the screens feel alive immediately.

Seed:

- 12 signals
- 8 assets
- 8–16 derivatives
- 3 offers
- 4 proof items
- 4 revenue events
- 7 energy logs
- 3 recommendations

Demo data should be relevant to a founder clarity consulting business.

Example market signals:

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

Example offers:

- Founder Clarity Diagnostic
- Decision Architecture Sprint
- Corvuse Advisory

## Data Persistence

For v1, acceptable persistence options:

1. In-memory state plus demo data
2. LocalStorage persistence
3. Supabase if configured

Preferred:

- Use localStorage or a simple client-side store for immediate usability.
- Keep Supabase-ready types and schema for later.

The app must remain useful without Supabase environment variables.

## Supabase Readiness

Even if Supabase is not active, the code should be organized so Supabase can be added cleanly.

Include:

- TypeScript types
- Optional Supabase client file
- Schema documented separately in DATA_MODEL.md
- Clear boundary between data access and UI components

Do not block the MVP on Supabase.

## AI Readiness

Do not require live AI for v1.

However, structure the system so AI can later generate:

- Asset briefs
- Hooks
- Titles
- Script outlines
- Derivative drafts
- Proof assets
- Email drafts
- Objection responses

For v1, deterministic templates are enough.

The app should feel smart before it becomes AI-native.

## Suggested File Structure

```text
/app
  /page.tsx
  /layout.tsx
  /globals.css

/components
  Sidebar.tsx
  CommandCenter.tsx
  NextBestAssetCard.tsx
  BottleneckPanel.tsx
  ContentPortfolioHealth.tsx
  ProductionHealth.tsx
  RevenueSnapshot.tsx
  FounderEnergyPanel.tsx
  MarketIntelligence.tsx
  SignalForm.tsx
  SignalList.tsx
  AssetLab.tsx
  AssetBriefEditor.tsx
  HookLab.tsx
  ScriptReadinessScore.tsx
  ProductionWaterfall.tsx
  DerivativeChecklist.tsx
  ProofEngine.tsx
  ProofForm.tsx
  RevenueEngine.tsx
  FounderOS.tsx
  SettingsPanel.tsx

/lib
  types.ts
  demoData.ts
  scoring.ts
  storage.ts
  recommendations.ts
  supabase.ts

/docs
  DATA_MODEL.md
  ACCEPTANCE_CHECKLIST.md
```

This structure can be adjusted if needed, but keep the separation clear:

- UI components
- Types
- Scoring logic
- Demo data
- Storage/data access
- Recommendation logic

## State Management

Use simple React state for v1.

If needed, use context or a lightweight store.

Avoid unnecessary libraries.

The app does not need Redux. Humanity has suffered enough.

## Acceptance Criteria

The build is accepted when:

1. App runs locally without errors.
2. Command Center displays a Next Best Asset.
3. User can create a signal.
4. User can generate or create an asset from a signal.
5. Asset brief is generated.
6. Hook Lab produces five hook types.
7. Script Readiness Score calculates.
8. Derivatives can be created and updated.
9. Harvest Rate updates.
10. Proof item can be created.
11. Proof Strength calculates.
12. Revenue event can be created.
13. Revenue metrics calculate safely.
14. Founder energy can be logged.
15. Work mode recommendation changes based on energy.
16. Demo data loads.
17. App remains useful without Supabase.
18. UI is readable and responsive.
19. No core screen is empty by default.
20. Every screen connects to the core loop.

## Hard Non-Goals for v1

Do not build:

- YouTube API
- ConvertKit API
- Stripe API
- Social publishing
- Multi-user permissions
- Client portal
- Advanced CRM
- Native mobile app
- Complex automation builder
- Calendar integration
- Full rich text editor
- Overly complex charts
- Generic project management

Build the operating cockpit first.

Integrations come after the loop works.

## Development Instructions for Codex

When implementing:

1. First create the app shell and layout.
2. Then add types and demo data.
3. Then build scoring logic.
4. Then build Command Center.
5. Then build Market Intelligence.
6. Then build Asset Lab.
7. Then build Production Waterfall.
8. Then build Proof Engine.
9. Then build Revenue Engine.
10. Then build Founder OS.
11. Then polish UI and empty states.
12. Then run QA against ACCEPTANCE_CHECKLIST.md.

Do not start with integrations.

Do not start with authentication.

Do not build features not listed here.

## Final Product Standard

When the founder opens the app, it should immediately tell him:

- What to create next
- Why that asset matters
- What signal triggered it
- What offer it supports
- What CTA to use
- How to structure it
- How to repurpose it
- How to track whether it worked

That is the product.

Everything else is subordinate.
