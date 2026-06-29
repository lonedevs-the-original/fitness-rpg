# Ascension Status

A personal fitness progression tracker implementing the full Ascension framework:
Physical Tier, Evolution Tier, Missions/EXP, Achievements, Traits, and Injury Status.

## Setup

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com), create a new project, and grab:
- Project URL (Settings -> API -> Project URL)
- Anon/public key (Settings -> API -> Project API keys -> `anon` `public`)

### 2. Run the database setup
In the Supabase dashboard, go to **SQL Editor -> New Query**, then run, in order:
1. `supabase/schema.sql` - creates all tables
2. `supabase/seed.sql` - populates your actual locked character data from our framework session

### 3. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your Supabase URL and anon key:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Install and run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### 5. Deploy to Vercel

```bash
npx vercel
```

Or connect the repo via the Vercel dashboard. Add the two environment variables
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in
**Project Settings -> Environment Variables** before deploying.

## What's implemented

- **Physical Tier engine** (`src/lib/framework.ts`) - weighted average across all 7
  pillars (STR/SPD/END/ATH/DUR/REC/MEN) with the lag-penalty rule: if your weakest
  primary pillar (STR/SPD/END/ATH) falls too far below your average, your tier is
  penalized or hard-capped. This matches every formula derived and validated
  against your real data in conversation.
- **Evolution Tier + EXP curve** - smooth exponential curve across 11 tiers, tuned so
  consistent daily effort (~15 EXP/day) reaches Tier 2 in about a week.
- **Mission system** - add Main Tasks, Side Quests, Weekly/Monthly missions; complete
  them to log EXP, skip Main Tasks to apply the -50%-of-value penalty.
- **Achievements** - full catalogue from the original framework doc, with your actual
  unlocked achievements pre-seeded (based on your real training history).
- **Traits** - the traits identified during data review (Impact Sensitivity,
  Pull-Dominant Upper Body, Anaerobic Spike Intolerance, Mountain-Hardened Grinder,
  Flexible Frame, Inconsistent Training Rhythm), each tagged with its evidence source
  and whether it's revisable.
- **Injury Status** - fatigue state, recovery status, and risk areas.

## What's NOT yet implemented (next steps)

- **Floating Quest Scaling** - quests don't yet auto-scale to your current tier/fatigue;
  you currently pick difficulty manually when adding a mission.
- **Auth** - this is currently single-profile (one hardcoded `profile_id`). If you want
  multi-device sync with login, add Supabase Auth and scope tables by `auth.uid()`.
- **COROS API integration** - pillar scores are manually set in `seed.sql` right now.
  Pulling live run/HRV/training-load data from COROS would automate pillar updates.
- **Pillar editing UI** - to update STR/SPD/END/etc. as your real performance changes,
  edit the `pillars` table directly in Supabase for now (Table Editor -> pillars).
- **Class/Title auto-recalculation** - currently static in `profiles`, not yet
  recomputed automatically from pillar composition.

## Project structure

```
src/
  lib/
    framework.ts       - all core formulas (tier calc, EXP curve, mission EXP tables)
    types.ts            - shared TypeScript types
    supabase/            - Supabase client setup (browser + server)
  components/            - UI components (TierGauge, PillarBars, MissionList, etc.)
  app/
    page.tsx            - main dashboard
    api/missions/       - mission create/complete/skip endpoints
supabase/
  schema.sql            - table definitions
  seed.sql              - your real locked character data
```
