# ACCEPTANCE_CHECKLIST.md

# Corvuse Media OS — Acceptance Checklist

## Purpose

This checklist defines whether the MVP build of **Corvuse Media OS** is actually complete.

This is not a vibe check.

This is not “the UI looks cool.”

This is not “Codex said it finished,” which, historically, means about as much as a weather app promising emotional stability.

The build is accepted only if the app works as a founder-led media operating system that answers:

> What is the highest-leverage asset I should create next?

## Core Acceptance Standard

The app must support the full operating loop:

```text
Market Signal → Asset → Derivatives → CTA/Offer → Revenue → Proof → Better Recommendation
```

Every major screen must connect back to that loop.

If a feature does not support one of these loops, it is not required for v1:

1. Market signal → asset
2. Asset → waterfall derivatives
3. Asset → CTA/offer/revenue
4. Client result → proof asset
5. Energy → recommended work mode

## High-Level Build Acceptance

The MVP is acceptable when all of the following are true:

- The app runs locally without errors.
- The app loads useful demo data.
- The Command Center shows a Next Best Asset.
- A user can create a market signal.
- A user can create an asset from a signal.
- The app generates an asset brief.
- Hook Lab produces five hook formats.
- Script Readiness Score calculates.
- Derivatives can be created and tracked.
- Harvest Rate updates when derivative status changes.
- Proof items can be created.
- Proof Strength calculates.
- Revenue events can be logged manually.
- Revenue metrics calculate safely.
- Founder energy can be logged.
- Founder energy changes recommended work mode.
- The dashboard updates based on data.
- The app remains useful without Supabase configured.
- No core screen is empty or broken by default.
- The UI is readable and responsive.

## Local Run Checklist

### 1. Install Dependencies

Run:

```bash
npm install
```

Pass criteria:

- Dependencies install successfully.
- No fatal dependency errors.
- No missing package errors.

### 2. Start Development Server

Run:

```bash
npm run dev
```

Pass criteria:

- Dev server starts.
- App provides a local URL, usually `http://localhost:3000`.
- No server crash.
- No TypeScript compile failure.
- No Next.js runtime failure.

### 3. Open App

Open the local URL in a browser.

Pass criteria:

- App loads.
- No blank screen.
- No infinite loading state.
- No fatal console errors.
- Sidebar/navigation is visible.
- Command Center is visible by default.

## Environment Checklist

The app must work in two modes:

### Demo/Mock Mode

Pass criteria:

- App runs without Supabase environment variables.
- Demo data loads automatically or can be reset from Settings.
- All main screens show meaningful data.
- User can create/edit/delete data locally.

### Supabase-Ready Mode

Pass criteria:

- Supabase client file can exist without breaking local mode.
- Missing Supabase env vars do not crash the app.
- Data model is ready for future Supabase connection.
- Backend connection is not required for MVP functionality.

## Navigation Checklist

The app must include these screens in the main navigation:

- Command Center
- Market Intelligence
- Asset Lab
- Production Waterfall
- Proof Engine
- Revenue Engine
- Founder OS
- Settings

Pass criteria:

- Each nav item opens the correct screen.
- Active navigation state is clear.
- No nav item leads to a broken page.
- Layout remains usable on desktop.
- Layout remains usable at mobile width.
- User can return to Command Center easily.

## Screen 1: Command Center

The Command Center is the primary screen.

It must answer:

```text
What is the highest-leverage asset I should create next?
```

### Required Panels

The Command Center must show:

- Next Best Asset
- Current Bottleneck
- Content Portfolio Health
- Production Harvest Rate
- Revenue Snapshot
- Founder Energy
- Top 3 Recommendations

### Next Best Asset Card

Pass criteria:

- Card is visually dominant.
- Shows asset title.
- Shows asset format.
- Shows pillar.
- Shows funnel stage.
- Shows leverage score.
- Shows why this asset matters now.
- Shows source signal or reason.
- Shows CTA type.
- Shows supported offer if available.
- Has useful action buttons.

Required buttons:

- Create Asset Brief
- Open in Asset Lab
- Create Derivatives
- Mark as In Progress or equivalent
- Mark as Complete or equivalent

### Next Best Asset Behavior

Pass criteria:

- Recommendation is generated from existing data.
- If signals change, recommendation can change.
- If pillar imbalance changes, recommendation can change.
- If founder energy changes, recommendation can change.
- Recommendation is not hardcoded only.
- Empty state gives the user a clear next action.

### Current Bottleneck

Pass criteria:

- Shows one primary bottleneck.
- Explains why it matters.
- Gives recommended fix.
- Links to the relevant screen.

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

### Content Portfolio Health

Pass criteria:

- Shows distribution across pillars:
  - Problem
  - Mechanism
  - Proof
  - Philosophy
  - Offer
- Shows target ratios:
  - Problem: 25%
  - Mechanism: 25%
  - Proof: 25%
  - Philosophy: 15%
  - Offer: 10%
- Indicates underweight, healthy, or overweight status.
- Updates when assets are added or edited.

### Production Harvest Rate

Pass criteria:

- Shows total parent assets.
- Shows total derivatives.
- Shows average Harvest Rate.
- Identifies under-harvested assets.
- Updates when derivative statuses change.

### Revenue Snapshot

Pass criteria:

- Shows total attributed revenue.
- Shows replies.
- Shows applications.
- Shows calls booked.
- Shows calls won.
- Shows revenue per engaged lead.
- Shows top revenue asset if available.
- Does not show NaN, Infinity, or broken values.

### Founder Energy

Pass criteria:

- Shows latest energy score.
- Shows average energy.
- Shows recommended work mode.
- Updates after logging new energy.

### Top 3 Recommendations

Pass criteria:

- Shows three recommendations when enough data exists.
- Recommendations are relevant to app state.
- Recommendations include action labels.
- Recommendations link to useful screens.
- Completed or dismissed recommendations do not dominate.

## Screen 2: Market Intelligence

Market Intelligence is the input layer.

### Signal Creation

Pass criteria:

User can create a signal with:

- Raw text
- Source
- Person type
- Pillar
- Funnel stage
- Pain intensity
- Buying intent
- Proof strength
- Offer relevance
- Tags
- Notes

### Signal Fields

Required field options:

Source options:

- client_call
- comment
- dm
- email_reply
- founder_insight
- competitor
- testimonial
- objection
- question

Person type options:

- founder
- buyer
- audience
- client
- unknown

Pillar options:

- problem
- mechanism
- proof
- philosophy
- offer

Funnel stage options:

- awareness
- consideration
- conversion
- loyalty

Status options:

- unprocessed
- idea_created
- asset_created
- used
- archived

### Signal List

Pass criteria:

- Signals display in a list/table/card layout.
- Each signal shows raw text preview.
- Each signal shows source.
- Each signal shows pillar.
- Each signal shows score.
- Each signal shows status.
- User can edit a signal.
- User can delete a signal.
- User can convert signal to asset.

### Signal Filtering

Pass criteria:

User can filter or search by:

- Source
- Pillar
- Status
- Text search

### Signal Score

Pass criteria:

- Score calculates using:
  - painIntensity
  - buyingIntent
  - offerRelevance
  - source boost
- Score is capped at 100.
- Signal score updates when fields change.

Required formula:

```ts
signalScore = average(painIntensity, buyingIntent, offerRelevance) * 10
```

Source boosts:

- client_call: +15
- objection: +20
- email_reply: +12
- comment: +8
- founder_insight: +5
- testimonial: +18
- dm: +10
- question: +8
- competitor: +5

## Screen 3: Asset Lab

Asset Lab converts signals into strategic assets.

### Asset Creation

Pass criteria:

User can create an asset manually or from a signal.

Asset includes:

- Title
- Format
- Pillar
- Funnel stage
- Status
- Offer
- CTA type
- Audience pain
- Promise
- Enemy or misconception
- Mechanism
- Proof
- Hook
- Outline
- CTA
- Success metric
- Why now

### Asset Format Options

Required options:

- youtube
- short
- email
- carousel
- thread
- newsletter
- sales_asset
- landing_section

### Asset Status Options

Required options:

- idea
- brief
- scripted
- recorded
- edited
- published
- measured
- archived

### CTA Type Options

Required options:

- lead_magnet
- reply
- book_call
- apply
- buy_entry
- consume_more
- none

### Asset List

Pass criteria:

- Assets display clearly.
- Each asset shows title.
- Each asset shows format.
- Each asset shows pillar.
- Each asset shows funnel stage.
- Each asset shows status.
- Each asset shows leverage score if available.
- Each asset shows quality score if available.
- Each asset shows harvest rate if available.
- User can open/edit an asset.

### Create Asset From Signal

Pass criteria:

- User can convert a signal into an asset.
- Asset inherits useful fields from signal:
  - pillar
  - funnel stage
  - pain
  - source signal link
- Signal status updates to `asset_created` or equivalent.
- Asset contains a link/reference to the original signal.

### Asset Brief Generator

Pass criteria:

Generated brief includes:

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

Brief should use deterministic templates if no AI is connected.

The brief must not be empty generic filler. “Make content about business” is not a brief. That is a cry for help.

### Hook Lab

Pass criteria:

Hook Lab generates five hook types:

1. Specific Result
2. Contrarian Statement
3. Painful Mirror
4. Stakes Frame
5. Named System

Each hook should be populated from the asset or signal.

Required examples:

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

### Script Readiness Score

Pass criteria:

- Score calculates out of 100.
- Category breakdown is visible.
- Weak categories are identified.
- Status label appears.
- Score updates when asset fields change.

Categories:

- Hook specificity: 15
- Pain clarity: 15
- Mechanism clarity: 15
- Proof: 15
- Retention structure: 10
- CTA alignment: 10
- Founder voice: 10
- Title clarity: 10

Status labels:

- 85+: Record now.
- 70–84: Good. Strengthen weak sections.
- 50–69: Do not record yet.
- Below 50: This is a thought, not an asset.

## Next Best Asset Engine

This is the core feature.

### Candidate Generation

Pass criteria:

The system can generate recommendations from:

- Unprocessed signals
- High-scoring signals
- Underweight pillars
- Existing proof items
- Assets missing derivatives
- Offers with no supporting assets
- Revenue gaps
- Founder energy state

### Leverage Score

Pass criteria:

The system calculates leverage score using:

```ts
leverageScore =
  signalScore * 0.25 +
  pillarGapScore * 0.20 +
  offerRelevanceScore * 0.20 +
  proofScore * 0.15 +
  harvestPotentialScore * 0.10 +
  energyFitScore * 0.10
```

### Pillar Gap Score

Pass criteria:

- Uses target ratios:
  - Problem: 25
  - Mechanism: 25
  - Proof: 25
  - Philosophy: 15
  - Offer: 10
- Calculates current distribution.
- Boosts underweight pillars.

### Harvest Potential Score

Pass criteria:

Uses format scores:

- youtube: 90
- sales_asset: 75
- landing_section: 70
- newsletter: 65
- email: 60
- carousel: 55
- thread: 50
- short: 40

### Energy Fit Score

Pass criteria:

- Uses latest or average founder energy.
- High energy favors recording/writing/strategy assets.
- Medium energy favors editing/repurposing/email.
- Low energy favors proof organization/vault cleanup/light work.

### Recommendation Output

Each recommendation should include:

- Title
- Explanation
- Priority
- Score
- Target screen
- Suggested asset format
- Pillar
- Funnel stage
- Source signal if available
- Suggested CTA
- Why now

## Screen 4: Production Waterfall

Production Waterfall tracks derivative assets.

### Derivative Creation

Pass criteria:

User can generate default derivatives for a parent asset:

- Short Clip 1
- Short Clip 2
- Short Clip 3
- Newsletter
- Sales/Nurture Email
- X/Threads Post
- LinkedIn Carousel
- Sales Enablement Asset

### Derivative Fields

Each derivative includes:

- Parent asset
- Type
- Title
- Status
- Published URL
- Notes

### Derivative Status Options

Required options:

- not_started
- drafted
- edited
- published

### Harvest Rate

Pass criteria:

- Harvest Rate calculates correctly.
- Harvest Rate updates when derivative status changes.
- Parent asset shows Harvest Rate.
- Command Center production panel updates.

Required formula:

```ts
harvestRate = completedDerivatives / totalDerivatives * 100
```

Completed derivative means status is `published`.

### Harvest Labels

Pass criteria:

Labels apply correctly:

- 0–30: Under-harvested
- 31–60: Partially harvested
- 61–85: Strong extraction
- 86–100: Fully harvested

### Production Filters

Pass criteria:

User can identify:

- Under-harvested assets
- Assets with no derivatives
- Derivatives in draft
- Published derivatives

## Screen 5: Proof Engine

Proof Engine stores and repurposes client wins.

### Proof Creation

Pass criteria:

User can create proof item with:

- Client name
- Before state
- After state
- Measurable result
- Timeframe
- Quote
- Mechanism used
- Objection overcome
- Permission status

### Permission Status Options

Required options:

- unknown
- requested
- approved
- denied

### Proof Strength

Pass criteria:

- Proof Strength calculates.
- Proof Strength updates when fields change.
- Score is visible.
- Weak proof items can be identified.

Formula:

```ts
proofStrength =
  hasBeforeAfter * 20 +
  hasMetric * 25 +
  hasQuote * 20 +
  hasTimeframe * 15 +
  hasMechanism * 10 +
  permissionApproved * 10
```

### Proof Asset Ideas

Pass criteria:

From each proof item, system generates proof asset ideas:

- YouTube proof segment
- Short clip
- Email
- Carousel
- Thread
- Sales call story
- Landing page proof block
- Objection response

### Proof Linking

Pass criteria:

- Proof can be linked to assets or referenced inside an asset.
- Assets with proof score higher than assets without proof, all else equal.
- Proof items can be edited or deleted.

## Screen 6: Revenue Engine

Revenue Engine handles manual attribution.

### Revenue Event Creation

Pass criteria:

User can create revenue event with:

- Asset
- Offer
- Lead source
- Subscribers
- Replies
- Applications
- Calls booked
- Calls won
- Revenue
- Notes

### Revenue Metrics

Pass criteria:

Metrics calculate safely:

```ts
replyRate = replies / subscribers
applicationRate = applications / subscribers
bookingRate = callsBooked / applications
closeRate = callsWon / callsBooked
revenuePerEngagedLead = revenue / max(1, replies + applications + callsBooked)
```

Safe division required:

- No NaN
- No Infinity
- No undefined
- Use 0 if denominator is 0

### Revenue Dashboard

Pass criteria:

Revenue Engine shows:

- Total revenue
- Total subscribers
- Total replies
- Total applications
- Total calls booked
- Total calls won
- Reply rate
- Application rate
- Booking rate
- Close rate
- Revenue per engaged lead
- Top revenue assets
- Assets with no CTA
- Offers with no supporting assets

### Asset Revenue Connection

Pass criteria:

- Revenue events can link to assets.
- Revenue events can link to offers.
- Asset-level revenue can be viewed or inferred.
- Command Center Revenue Snapshot updates from revenue events.

## Screen 7: Founder OS

Founder OS protects the operator.

### Energy Logging

Pass criteria:

User can log:

- Energy score from 1–10
- Optional note

### Energy Display

Pass criteria:

- Latest score displays.
- Average score displays.
- Work mode recommendation displays.
- Command Center updates after new log.

### Work Mode Logic

Pass criteria:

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

### Decision Log

Pass criteria:

User can create decision log with:

- Decision
- Domain
- Reason
- Review date
- Status

Status options:

- active
- reviewed
- reversed
- archived

User can:

- Edit decision log
- Delete decision log
- View decision logs

## Screen 8: Settings

Settings should be simple.

### Required Fields

User can edit:

- Founder name
- Company name
- Mechanism name
- WHO statement
- Primary platform
- Active offer

### Demo Data

Pass criteria:

- User can reset demo data.
- Reset does not crash app.
- Demo data repopulates screens.
- Demo data is realistic for founder clarity consulting.

### Local Data

If localStorage is implemented:

Pass criteria:

- User can export app data.
- User can import app data.
- Refresh does not destroy app state unless intentionally reset.
- Invalid import does not crash app.

## Offers

Offers are required because assets need CTAs and revenue pathways.

### Offer Creation

Pass criteria:

User can create or edit offers with:

- Name
- Rung
- Price
- Promise
- Mechanism
- CTA
- Status

### Offer Rung Options

Required options:

- free
- entry
- core
- acceleration
- proximity

### Offer Status Options

Required options:

- draft
- active
- paused
- archived

### Offer Coverage

Pass criteria:

- Assets can link to offers.
- Revenue events can link to offers.
- Revenue Engine can show offers with no supporting content.
- Command Center can detect no active offer as a bottleneck.

## Demo Data Checklist

The app must include demo data.

Minimum required demo data:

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

### Demo Data Quality

Pass criteria:

- Demo data reflects founder clarity consulting.
- Demo data uses realistic market language.
- Demo data makes every screen feel alive.
- Demo data demonstrates the full loop.
- Demo data includes at least one under-harvested asset.
- Demo data includes at least one asset with no CTA.
- Demo data includes at least one proof item.
- Demo data includes revenue attribution.
- Demo data includes mixed energy levels.

## Responsiveness Checklist

Test at:

- Desktop width
- Tablet width
- Mobile width

Pass criteria:

- Sidebar or navigation remains usable.
- Cards stack properly.
- Forms are usable.
- Tables/cards do not overflow badly.
- Buttons remain tappable.
- Text remains readable.
- Next Best Asset remains visible and understandable.

## UI Quality Checklist

Pass criteria:

- Dark theme is consistent.
- Accent color is used intentionally.
- Layout has clear hierarchy.
- Cards have meaningful headings.
- Empty states are useful.
- Scores are readable.
- Badges are understandable.
- No random placeholder text remains.
- No lorem ipsum remains.
- No broken icons.
- No useless decorative widgets.
- Main action is always clear.

## Calculation Checklist

Manually verify these calculations:

### Signal Score

Create a signal with:

- painIntensity: 10
- buyingIntent: 10
- offerRelevance: 10
- source: objection

Expected:

- Base score: 100
- Boost: +20
- Final score capped at 100

Pass if final score is 100.

### Harvest Rate

Create 8 derivatives.

Set 4 to published.

Expected:

```text
4 / 8 * 100 = 50%
```

Pass if Harvest Rate is 50%.

### Proof Strength

Create proof item with:

- Before state: yes
- After state: yes
- Metric: yes
- Quote: yes
- Timeframe: yes
- Mechanism: yes
- Permission approved: yes

Expected:

```text
20 + 25 + 20 + 15 + 10 + 10 = 100
```

Pass if Proof Strength is 100.

### Revenue Per Engaged Lead

Create revenue event:

- Replies: 2
- Applications: 3
- Calls booked: 1
- Revenue: 6000

Expected:

```text
6000 / (2 + 3 + 1) = 1000
```

Pass if Revenue Per Engaged Lead is 1000.

### Safe Division

Create revenue event with all denominators as 0.

Pass criteria:

- No NaN
- No Infinity
- No crash
- Rates display as 0 or empty safe value

## Error Handling Checklist

Pass criteria:

- Empty forms do not crash app.
- Invalid numbers do not crash app.
- Deleting items does not leave broken references.
- Missing Supabase env vars do not crash app.
- Refresh does not break app.
- Reset demo data does not break app.
- App handles empty arrays gracefully.
- App handles missing optional fields gracefully.

## Code Quality Checklist

Pass criteria:

- TypeScript types exist.
- No major `any` abuse where clear types should exist.
- Scoring logic is separated from UI components.
- Demo data is separated from UI components.
- Storage/data access is separated from UI components.
- Components are reasonably organized.
- No unnecessary external libraries.
- No backend dependency required for local MVP.
- No API keys hardcoded.
- No secrets committed.
- No console spam.
- No unused major files.

Recommended structure:

```text
/app
/components
/lib
  types.ts
  demoData.ts
  scoring.ts
  storage.ts
  recommendations.ts
  supabase.ts
```

## Non-Goals Enforcement

Fail the build if Codex spends primary effort on:

- YouTube API
- ConvertKit API
- Stripe API
- Social publishing
- Team permissions
- Client portal
- Advanced CRM
- Native mobile app
- Calendar integration
- Complex automation builder
- Generic project management
- Generic notes
- Full rich text editor
- Overbuilt chart system

Those are not v1.

If they appear as stubs, fine.

If they dominate the build, the machine has wandered into the weeds wearing a productivity costume.

## Final User Journey Test

The build passes only if this journey works:

1. User opens app.
2. Command Center shows Next Best Asset.
3. User creates a new market signal.
4. User converts that signal into an asset.
5. Asset brief is generated.
6. User views five hook options.
7. User checks Script Readiness Score.
8. User creates derivatives from the asset.
9. User marks some derivatives as published.
10. Harvest Rate updates.
11. User creates a proof item.
12. Proof Strength calculates.
13. User logs revenue tied to an asset.
14. Revenue metrics update.
15. User logs founder energy.
16. Recommended work mode updates.
17. Command Center reflects new state.

If this journey fails, the MVP is not done.

## Final Definition of Done

The MVP is done when the app can truthfully say:

```text
Based on your market signals, proof, offers, content mix, production status, revenue data, and energy, this is the highest-leverage asset to create next.
```

That is the product.

Everything else is decoration.
