# CODEX_HANDOFF.md

## Mission

Build Corvuse Media OS from scratch.

This is a founder-led media operating system that turns market signals into high-quality assets, distributes them through a content waterfall, and connects trust creation to revenue.

The app must answer this question on the Command Center:

> What is the highest-leverage asset I should create next?

## Source Documents

Read these files before doing anything:

1. README.md
2. BUILD_SPEC.md
3. DATA_MODEL.md
4. ACCEPTANCE_CHECKLIST.md

## Required Workflow

Do not write code immediately.

First, create an implementation plan.

Return:

1. Proposed stack
2. Folder/file structure
3. Component map
4. Data model interpretation
5. Build sequence
6. Risks and simplifications
7. What you will not build in v1

After the plan is approved, implement the MVP.

## Non-Negotiables

Use:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Mock/demo data fallback
- Supabase-ready architecture

Do not require Supabase for v1.

Do not build external integrations in v1.

Do not build:

- YouTube API
- ConvertKit API
- Stripe API
- Social publishing
- Team permissions
- Client portal
- Advanced CRM
- Native mobile app
- Generic task manager
- Generic notes app
- Generic content calendar

## Feature Priority

Build in this order:

1. Command Center
2. Next Best Asset Engine
3. Market Intelligence / Signal Inbox
4. Asset Lab
5. Script Readiness Score
6. Production Waterfall / Harvest Rate
7. Proof Engine
8. Revenue Engine
9. Founder OS
10. Settings and demo data

## Definition of Done

The MVP is done when the app can truthfully say:

> Based on your market signals, proof, offers, content mix, production status, revenue data, and energy, this is the highest-leverage asset to create next.

Use ACCEPTANCE_CHECKLIST.md as the source of truth.