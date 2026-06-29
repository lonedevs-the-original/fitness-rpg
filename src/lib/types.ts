export type Profile = {
  id: string;
  name: string;
  bodyweight_kg: number | null;
  height_cm: number | null;
  class: string;
  subclass: string | null;
  active_title: string | null;
};

export type PillarRow = {
  profile_id: string;
  str: number;
  spd: number;
  end_: number;
  ath: number;
  dur: number;
  rec: number;
  men: number;
};

export type EvolutionRow = {
  profile_id: string;
  total_exp: number;
  current_tier: number;
};

export type Mission = {
  id: string;
  profile_id: string;
  title: string;
  mission_type: "main_task" | "side_quest" | "daily" | "weekly" | "monthly";
  difficulty: string | null;
  exp_value: number;
  status: "pending" | "completed" | "skipped";
  due_date: string | null;
  completed_at: string | null;
  created_at: string;
};

export type Trait = {
  id: string;
  name: string;
  trait_type: "Physical" | "Mental" | "Adaptive" | "Behavioral" | "Structural";
  rarity: "Common" | "Rare" | "Elite" | "Legendary" | "Negative";
  polarity: "positive" | "negative" | "mixed";
  description: string | null;
  revisable: boolean;
  evidence_note: string | null;
};

export type AchievementUnlocked = {
  id: string;
  achievement_id: string;
  unlocked_at: string;
  achievement_catalogue: {
    name: string;
    description: string | null;
    category: string;
    exp_value: number;
  };
};

export type InjuryStatus = {
  fatigue_state: string;
  recovery_status: string;
  active_injuries: { name: string; severity: string; notes?: string }[];
  risk_areas: string[];
};

export type ExpLogEntry = {
  id: string;
  amount: number;
  source_type: string;
  source_label: string | null;
  occurred_at: string;
};
