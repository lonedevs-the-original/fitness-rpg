-- ═══════════════════════════════════════════════════════════
-- ASCENSION STATUS — Seed Data
-- Run AFTER schema.sql. Populates your actual character data.
-- ═══════════════════════════════════════════════════════════

-- Your profile
insert into profiles (id, name, bodyweight_kg, height_cm, class, subclass, active_title)
values ('00000000-0000-0000-0000-000000000001', 'Unnamed', 95, 178, 'Ranger', 'Iron Ranger', 'Self-Forged Ranger');

-- Your locked pillar scores
insert into pillars (profile_id, str, spd, end_, ath, dur, rec, men)
values ('00000000-0000-0000-0000-000000000001', 2.65, 3.3, 3.48, 3.5, 3.3, 3.3, 4.0);

-- Your starting Evolution Tier (backfilled from achievement history)
insert into evolution (profile_id, total_exp, current_tier)
values ('00000000-0000-0000-0000-000000000001', 455, 3);

-- Backfill EXP log entries (so the history view isn't empty)
insert into exp_log (profile_id, amount, source_type, source_label) values
('00000000-0000-0000-0000-000000000001', 20, 'achievement', 'First Blood'),
('00000000-0000-0000-0000-000000000001', 30, 'achievement', 'Iron Lungs (first unbroken 5k)'),
('00000000-0000-0000-0000-000000000001', 40, 'achievement', 'The Long Road (first 10k)'),
('00000000-0000-0000-0000-000000000001', 60, 'achievement', 'Ascension Trial (first HM)'),
('00000000-0000-0000-0000-000000000001', 40, 'achievement', 'Weight of Resolve (5kg+ loss)'),
('00000000-0000-0000-0000-000000000001', 70, 'achievement', 'Iron Will (finished under severe discomfort)'),
('00000000-0000-0000-0000-000000000001', 25, 'achievement', 'Reforged (return after 30+ day gap)'),
('00000000-0000-0000-0000-000000000001', 15, 'achievement', 'Pathwalker Tier I (100km)'),
('00000000-0000-0000-0000-000000000001', 40, 'achievement', 'Pathwalker Tier II (500km)'),
('00000000-0000-0000-0000-000000000001', 25, 'achievement', 'Iron Body Tier I (3-5 pullups)'),
('00000000-0000-0000-0000-000000000001', 20, 'achievement', 'Stormheart Tier I (10k)'),
('00000000-0000-0000-0000-000000000001', 50, 'achievement', 'Stormheart Tier II (Half Marathon)'),
('00000000-0000-0000-0000-000000000001', 20, 'achievement', 'Velocity Ascension Tier I (sub-30 5k)');

-- Achievement catalogue (the full reference list from the framework)
insert into achievement_catalogue (id, name, description, category, tier_level, exp_value) values
('first_blood', 'First Blood', 'Complete first intentional training session', 'one_time', 1, 20),
('beginning_hurts', 'The Beginning Hurts', 'Finish a workout despite wanting to quit', 'one_time', 1, 20),
('iron_lungs', 'Iron Lungs', 'Complete first 5k without stopping', 'one_time', 1, 30),
('weight_of_resolve', 'Weight of Resolve', 'Lose first 5kg intentionally', 'one_time', 1, 40),
('long_road', 'The Long Road', 'Complete first 10k', 'one_time', 1, 40),
('no_zero_days', 'No Zero Days', '14 consecutive days with at least one task', 'one_time', 1, 35),
('through_the_wall', 'Through the Wall', 'Return after motivation crash', 'one_time', 1, 25),
('broken_limits', 'Broken Limits', 'Achieve something once believed impossible', 'one_time', 1, 50),
('iron_will', 'Iron Will', 'Finish an event under severe discomfort', 'one_time', 1, 70),
('reforged', 'Reforged', 'Return to training after 30+ days inactivity', 'one_time', 1, 25),
('discipline_over_mood', 'Discipline Over Mood', 'Complete all main quests for 30 days', 'one_time', 1, 60),
('ascension_trial', 'Ascension Trial', 'Complete first half marathon or equivalent', 'one_time', 1, 60),
('mirror_changes', 'The Mirror Changes', 'Reach visible physique transformation', 'one_time', 1, 40),
('beyond_excuses', 'Beyond Excuses', 'Train during difficult weather/life period', 'one_time', 1, 30),
('new_self', 'The New Self', 'Sustain training consistency for 1 full year', 'one_time', 1, 150),
('pathwalker_1', 'Pathwalker I', '100 km total distance run', 'tiered', 1, 15),
('pathwalker_2', 'Pathwalker II', '500 km total distance run', 'tiered', 2, 40),
('pathwalker_3', 'Pathwalker III', '2,000 km total distance run', 'tiered', 3, 100),
('pathwalker_4', 'Pathwalker IV', '10,000 km total distance run', 'tiered', 4, 300),
('ironbody_1', 'Iron Body I', '3-5 strict pullups', 'tiered', 1, 25),
('ironbody_2', 'Iron Body II', '10 pullups', 'tiered', 2, 60),
('ironbody_3', 'Iron Body III', '20 pullups', 'tiered', 3, 150),
('ironbody_4', 'Iron Body IV', '35 pullups', 'tiered', 4, 350),
('evoengine_1', 'Evolution Engine I', '4 consecutive training weeks', 'tiered', 1, 20),
('evoengine_2', 'Evolution Engine II', '12 consecutive training weeks', 'tiered', 2, 60),
('evoengine_3', 'Evolution Engine III', '24 consecutive training weeks', 'tiered', 3, 150),
('evoengine_4', 'Evolution Engine IV', '52 consecutive training weeks', 'tiered', 4, 350),
('weightbreaker_1', 'Weightbreaker I', '5kg lost', 'tiered', 1, 25),
('weightbreaker_2', 'Weightbreaker II', '10kg lost', 'tiered', 2, 60),
('weightbreaker_3', 'Weightbreaker III', '20kg lost', 'tiered', 3, 150),
('weightbreaker_4', 'Weightbreaker IV', '30kg lost', 'tiered', 4, 300),
('stormheart_1', 'Stormheart I', '10k', 'tiered', 1, 20),
('stormheart_2', 'Stormheart II', 'Half marathon', 'tiered', 2, 50),
('stormheart_3', 'Stormheart III', 'Marathon', 'tiered', 3, 150),
('stormheart_4', 'Stormheart IV', 'Ultra / Ironman equivalent', 'tiered', 4, 400),
('velocity_1', 'Velocity Ascension I', '5k sub-30', 'tiered', 1, 20),
('velocity_2', 'Velocity Ascension II', '5k sub-25', 'tiered', 2, 60),
('velocity_3', 'Velocity Ascension III', '5k sub-20', 'tiered', 3, 180),
('velocity_4', 'Velocity Ascension IV', '5k sub-17', 'tiered', 4, 450),
('unbroken_1', 'The Unbroken Path I', 'Evolution Tier 3', 'tiered', 1, 30),
('unbroken_2', 'The Unbroken Path II', 'Evolution Tier 5', 'tiered', 2, 80),
('unbroken_3', 'The Unbroken Path III', 'Evolution Tier 7', 'tiered', 3, 200),
('unbroken_4', 'The Unbroken Path IV', 'Evolution Tier 9', 'tiered', 4, 500)
on conflict (id) do nothing;

-- Mark your actually-unlocked achievements
insert into achievements_unlocked (profile_id, achievement_id) values
('00000000-0000-0000-0000-000000000001', 'first_blood'),
('00000000-0000-0000-0000-000000000001', 'iron_lungs'),
('00000000-0000-0000-0000-000000000001', 'long_road'),
('00000000-0000-0000-0000-000000000001', 'ascension_trial'),
('00000000-0000-0000-0000-000000000001', 'weight_of_resolve'),
('00000000-0000-0000-0000-000000000001', 'iron_will'),
('00000000-0000-0000-0000-000000000001', 'reforged'),
('00000000-0000-0000-0000-000000000001', 'pathwalker_1'),
('00000000-0000-0000-0000-000000000001', 'pathwalker_2'),
('00000000-0000-0000-0000-000000000001', 'ironbody_1'),
('00000000-0000-0000-0000-000000000001', 'stormheart_1'),
('00000000-0000-0000-0000-000000000001', 'stormheart_2'),
('00000000-0000-0000-0000-000000000001', 'velocity_1');

-- Traits identified during our conversation
insert into traits (profile_id, name, trait_type, rarity, polarity, description, revisable, evidence_note) values
('00000000-0000-0000-0000-000000000001', 'Impact Sensitivity', 'Physical', 'Common', 'negative',
  'Shins and calves are vulnerable under impact and elevation load.', true,
  'Reported shin/calf flare-up risk; surfaced during END pillar analysis.'),
('00000000-0000-0000-0000-000000000001', 'Pull-Dominant Upper Body', 'Physical', 'Common', 'mixed',
  'Pulling strength (lat pulldown, rows) is noticeably ahead of pressing strength, especially shoulders.', true,
  'Gym session: lat pulldown 45kg and seated row 40kg comfortable; dumbbell shoulder press 10kg/hand was hardest exercise with minimal next-day soreness in front delts/chest.'),
('00000000-0000-0000-0000-000000000001', 'Anaerobic Spike Intolerance', 'Physical', 'Rare', 'negative',
  'Short, severe, load-bearing anaerobic efforts (heavy carries uphill, CrossFit-style WODs) provoke disproportionate distress (nausea, dizziness, long recovery) compared to steady aerobic effort.', true,
  'OCR event: 25kg sandbag carry up steep grade caused vomiting sensation, exploding HR, 5-8 min recovery sit. Self-reported weakness at CrossFit-style training historically.'),
('00000000-0000-0000-0000-000000000001', 'Mountain-Hardened Grinder', 'Mental', 'Rare', 'positive',
  'Capable of continuing through repeated severe physical breakdown (muscle lockup, cramping) via walking/pacing adjustments rather than quitting.', true,
  'Trail ultra: finished 21k technical mountain route despite repeated quad lockups requiring full stops; walked out the back half over several hours.'),
('00000000-0000-0000-0000-000000000001', 'Flexible Frame', 'Physical', 'Rare', 'positive',
  'Strong baseline flexibility and joint mobility (straight-leg floor touch, pistol squat capability, full shoulder mobility) despite no formal mobility training background.', true,
  'Self-reported: fingers to floor without knee bend, pistol squats achievable, hands clasp behind back from both directions.'),
('00000000-0000-0000-0000-000000000001', 'Inconsistent Training Rhythm', 'Behavioral', 'Common', 'mixed',
  'Training load comes in sharp spikes (big efforts, races) followed by drops, rather than steady distributed volume.', true,
  'COROS Load Impact / Intensity Trend charts show synchronized spike-crash pattern over 3 months, not steady progressive load.');

-- Injury status snapshot
insert into injury_status (profile_id, fatigue_state, recovery_status, active_injuries, risk_areas)
values (
  '00000000-0000-0000-0000-000000000001',
  'Stable',
  'Functional',
  '[]'::jsonb,
  '["Shins (impact sensitivity)", "Calves (impact sensitivity)", "Quads (eccentric/downhill load under extreme conditions)"]'::jsonb
);
