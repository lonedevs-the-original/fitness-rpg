-- ═══════════════════════════════════════════════════════════
-- ASCENSION STATUS — Database Schema
-- Run this in the Supabase SQL Editor (Project > SQL Editor > New Query)
-- ═══════════════════════════════════════════════════════════

-- Single-profile table (one row per user; extend with auth.uid() later if multi-user)
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Unnamed',
  bodyweight_kg numeric,
  height_cm numeric,
  class text default 'Lamb',
  subclass text,
  active_title text,
  created_at timestamptz default now()
);

-- Pillar scores (current snapshot; history kept in pillar_history)
create table if not exists pillars (
  profile_id uuid primary key references profiles(id) on delete cascade,
  str numeric not null default 1.1,
  spd numeric not null default 1.1,
  end_ numeric not null default 1.1,  -- "end" is a reserved-ish word in some contexts, using end_
  ath numeric not null default 1.1,
  dur numeric not null default 1.1,
  rec numeric not null default 1.1,
  men numeric not null default 1.1,
  updated_at timestamptz default now()
);

-- Historical pillar snapshots, for tracking change over time
create table if not exists pillar_history (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  str numeric, spd numeric, end_ numeric, ath numeric, dur numeric, rec numeric, men numeric,
  physical_tier numeric,
  note text,
  recorded_at timestamptz default now()
);

-- Evolution / EXP tracking
create table if not exists evolution (
  profile_id uuid primary key references profiles(id) on delete cascade,
  total_exp numeric not null default 0,
  current_tier int not null default 1,
  updated_at timestamptz default now()
);

-- EXP transaction log — every grant/penalty, used to compute total_exp and show history
create table if not exists exp_log (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  amount numeric not null,
  source_type text not null, -- 'main_task' | 'side_quest' | 'weekly_mission' | 'monthly_mission' | 'achievement' | 'manual'
  source_label text,
  occurred_at timestamptz default now()
);

-- Missions: definitions of recurring/instance tasks
create table if not exists missions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text not null,
  mission_type text not null, -- 'main_task' | 'side_quest' | 'daily' | 'weekly' | 'monthly'
  difficulty text, -- 'easy' | 'standard' | 'hard' | 'very_hard' | 'exceptional' (main tasks)
  exp_value numeric not null,
  status text not null default 'pending', -- 'pending' | 'completed' | 'skipped'
  due_date date,
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- Achievements catalogue (static reference data — seeded once)
create table if not exists achievement_catalogue (
  id text primary key, -- slug, e.g. 'first_blood'
  name text not null,
  description text,
  category text not null, -- 'one_time' | 'tiered'
  tier_level int default 1, -- for tiered achievements, which tier this row represents (1-4)
  exp_value numeric not null,
  reward_note text
);

-- Achievements actually unlocked by this profile
create table if not exists achievements_unlocked (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  achievement_id text references achievement_catalogue(id),
  unlocked_at timestamptz default now()
);

-- Traits
create table if not exists traits (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  name text not null,
  trait_type text not null, -- 'Physical' | 'Mental' | 'Adaptive' | 'Behavioral' | 'Structural'
  rarity text not null default 'Common', -- 'Common' | 'Rare' | 'Elite' | 'Legendary' | 'Negative'
  polarity text not null default 'positive', -- 'positive' | 'negative' | 'mixed'
  description text,
  revisable boolean not null default true, -- Structural=false, others=true per our rule
  evidence_note text, -- where this trait came from
  created_at timestamptz default now()
);

-- Injury / fatigue status (single current snapshot)
create table if not exists injury_status (
  profile_id uuid primary key references profiles(id) on delete cascade,
  fatigue_state text not null default 'Fresh', -- Fresh|Stable|Loaded|Strained|Critical
  recovery_status text not null default 'Functional', -- Functional|Compromised|Depleted|Overreached
  active_injuries jsonb default '[]'::jsonb, -- [{name, severity, notes}]
  risk_areas jsonb default '[]'::jsonb, -- ["shins", "calves", ...]
  updated_at timestamptz default now()
);

-- Row Level Security: disabled for now (single-user local app).
-- If this becomes multi-user, enable RLS and scope every table by auth.uid().
