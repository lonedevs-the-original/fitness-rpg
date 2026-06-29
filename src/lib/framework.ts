// ═══════════════════════════════════════════════════════════
// Core calculation engine for the Ascension framework.
// Every formula here was derived and validated in conversation —
// see /docs/framework-reference.md for the full derivation.
// ═══════════════════════════════════════════════════════════

export type Pillars = {
  str: number;
  spd: number;
  end_: number;
  ath: number;
  dur: number;
  rec: number;
  men: number;
};

const WEIGHTS = {
  str: 0.207,
  spd: 0.169,
  end_: 0.207,
  ath: 0.169,
  dur: 0.113,
  men: 0.075,
  rec: 0.06,
};

const PRIMARY_PILLARS = ["str", "spd", "end_", "ath"] as const;

export type TierResult = {
  weightedAverage: number;
  weakestPillar: string;
  weakestValue: number;
  gap: number;
  penaltyApplied: "none" | "-5%" | "-15%" | "hard_cap";
  finalScore: number;
  tier: number;
  level: number; // 1, 2, or 3 within the tier (maps to .1/.3/.5)
};

/**
 * Computes overall Physical Tier from the 7 pillar scores.
 * Rule: weighted average across all 7 pillars, then a lag-penalty
 * if the weakest of the 4 PRIMARY pillars (STR/SPD/END/ATH) falls
 * too far below the average. DUR/MEN/REC are excluded from the
 * "weakest pillar" check — they're support stats, not primary athletic pillars.
 */
export function calculatePhysicalTier(p: Pillars): TierResult {
  const weightedAverage =
    p.str * WEIGHTS.str +
    p.spd * WEIGHTS.spd +
    p.end_ * WEIGHTS.end_ +
    p.ath * WEIGHTS.ath +
    p.dur * WEIGHTS.dur +
    p.men * WEIGHTS.men +
    p.rec * WEIGHTS.rec;

  let weakestPillar: string = PRIMARY_PILLARS[0];
  let weakestValue = p[PRIMARY_PILLARS[0]];
  for (const key of PRIMARY_PILLARS) {
    if (p[key] < weakestValue) {
      weakestValue = p[key];
      weakestPillar = key;
    }
  }

  const gap = weightedAverage - weakestValue;

  let penaltyApplied: TierResult["penaltyApplied"] = "none";
  let finalScore = weightedAverage;

  if (gap <= 0.5) {
    penaltyApplied = "none";
    finalScore = weightedAverage;
  } else if (gap <= 1.0) {
    penaltyApplied = "-5%";
    finalScore = weightedAverage * 0.95;
  } else if (gap <= 2.0) {
    penaltyApplied = "-15%";
    finalScore = weightedAverage * 0.85;
  } else {
    penaltyApplied = "hard_cap";
    finalScore = Math.min(weightedAverage, weakestValue + 1.5);
  }

  const { tier, level } = scoreToTierLevel(finalScore);

  return { weightedAverage, weakestPillar, weakestValue, gap, penaltyApplied, finalScore, tier, level };
}

/**
 * Converts a raw score (e.g. 3.145) into Tier/Level notation.
 * Tier N spans [N.1, N.5]; levels are 1 (.1-.2), 2 (.3-.4), 3 (.5+) within that span.
 */
export function scoreToTierLevel(score: number): { tier: number; level: number } {
  if (score < 1.1) return { tier: 1, level: 1 };
  const tier = Math.floor(score);
  const frac = score - tier;
  let level: number;
  if (frac < 0.3) level = 1;
  else if (frac < 0.5) level = 2;
  else level = 3;
  return { tier: Math.max(1, tier), level };
}

export function tierLevelToDecimal(tier: number, level: number): number {
  const fracMap: Record<number, number> = { 1: 0.1, 2: 0.3, 3: 0.5 };
  return tier + fracMap[level];
}

// ═══════════════════════════════════════════════════════════
// Evolution Tier / EXP curve
// ═══════════════════════════════════════════════════════════

export const EVOLUTION_TITLES = [
  "", // index 0 unused
  "Awakening",
  "Initiate",
  "Disciple",
  "Forged",
  "Vanguard",
  "Ascender",
  "Master",
  "Paragon",
  "Legend",
  "Transcendent",
  "Undying Path",
];

/** Cumulative EXP required to REACH each tier (index = tier number). */
export const EVOLUTION_CUMULATIVE_EXP = [
  0, // tier 0 unused
  0, // tier 1
  100,
  393,
  942,
  1799,
  3011,
  5230,
  9343,
  17060,
  31720,
  59904,
];

export type EvolutionStatus = {
  tier: number;
  title: string;
  totalExp: number;
  expIntoTier: number;
  expForNextTier: number | null; // null at max tier
  progressPercent: number;
};

export function calculateEvolutionStatus(totalExp: number): EvolutionStatus {
  let tier = 1;
  for (let t = 1; t <= 11; t++) {
    if (totalExp >= EVOLUTION_CUMULATIVE_EXP[t]) {
      tier = t;
    } else {
      break;
    }
  }

  const currentThreshold = EVOLUTION_CUMULATIVE_EXP[tier];
  const nextThreshold = tier < 11 ? EVOLUTION_CUMULATIVE_EXP[tier + 1] : null;

  const expIntoTier = totalExp - currentThreshold;
  const expForNextTier = nextThreshold !== null ? nextThreshold - currentThreshold : null;
  const progressPercent = expForNextTier ? Math.min(100, (expIntoTier / expForNextTier) * 100) : 100;

  return {
    tier,
    title: EVOLUTION_TITLES[tier],
    totalExp,
    expIntoTier,
    expForNextTier,
    progressPercent,
  };
}

/**
 * Evolution backfill cap: max Evolution Tier achievable purely from
 * achievement-EXP backfill, gated by current Physical Tier.
 * Mirrors the example ratios from the original framework doc.
 */
export function evolutionBackfillCap(physicalTier: number): number {
  if (physicalTier < 2) return 2;
  if (physicalTier < 3) return 4; // Tier 2 person -> max Evo 3-4
  if (physicalTier < 4) return 4; // Tier 3 person -> max Evo 4-5 (using conservative 4)
  if (physicalTier < 5) return 6; // Tier 4 person -> barely Evo 6 L1
  return 7; // Tier 5+ — diminishing returns kick in per design philosophy
}

// ═══════════════════════════════════════════════════════════
// Mission EXP table
// ═══════════════════════════════════════════════════════════

export const MAIN_TASK_EXP: Record<string, number> = {
  easy: 8,
  standard: 15,
  hard: 22,
  very_hard: 30,
  exceptional: 50,
};

export function mainTaskSkipPenalty(difficulty: string): number {
  const grant = MAIN_TASK_EXP[difficulty] ?? 15;
  return -Math.round(grant * 0.5);
}

export const SIDE_QUEST_EXP: Record<string, number> = {
  universal_light: 3,
  universal_involved: 5,
  capability_easy: 5,
  capability_matched: 8,
  capability_challenging: 12,
};

export const WEEKLY_MONTHLY_EXP: Record<string, number> = {
  weekly_volume_target: 25,
  weekly_no_skips: 35,
  monthly_consistency: 100,
  monthly_big_goal: 150,
};

// ═══════════════════════════════════════════════════════════
// Pillar -> real-world benchmark tables (abbreviated; for display/reference)
// ═══════════════════════════════════════════════════════════

export const STR_PULLUP_TABLE: { score: number; pullups: string; pushups: string }[] = [
  { score: 1.1, pullups: "0", pushups: "0-5" },
  { score: 1.5, pullups: "1", pushups: "13-20" },
  { score: 2.1, pullups: "2", pushups: "21-28" },
  { score: 2.5, pullups: "4", pushups: "36-42" },
  { score: 3.1, pullups: "5", pushups: "43-48" },
  { score: 3.3, pullups: "6-7", pushups: "49-54" },
  { score: 3.5, pullups: "8", pushups: "55-60" },
  { score: 4.1, pullups: "9-10", pushups: "61-65" },
  { score: 4.5, pullups: "13-14", pushups: "71-75" },
  { score: 5.5, pullups: "19-20", pushups: "86-90" },
];

export const END_TABLE: { score: number; longRun: string; fiveK: string; tenK: string }[] = [
  { score: 1.5, longRun: "3-4 km", fiveK: "35 min", tenK: "1:15+" },
  { score: 2.5, longRun: "9-10 km", fiveK: "28:30", tenK: "1:00" },
  { score: 3.1, longRun: "11-12 km", fiveK: "27 min", tenK: "57" },
  { score: 3.5, longRun: "16-18 km", fiveK: "24 min", tenK: "51:30" },
  { score: 4.5, longRun: "23-25 km", fiveK: "21 min", tenK: "45" },
  { score: 5.5, longRun: "32-33 km", fiveK: "18:15", tenK: "39:30" },
  { score: 7.1, longRun: "marathon (42k)", fiveK: "15:45", tenK: "34" },
];
