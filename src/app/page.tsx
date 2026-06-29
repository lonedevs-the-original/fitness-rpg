import { createClient } from "@/lib/supabase/server";
import { calculatePhysicalTier, calculateEvolutionStatus, Pillars } from "@/lib/framework";
import { TierGauge } from "@/components/TierGauge";
import { PillarBars } from "@/components/PillarBars";
import { EvolutionBar } from "@/components/EvolutionBar";
import { SectionPanel } from "@/components/SectionPanel";
import { TraitList } from "@/components/TraitList";
import { AchievementGrid } from "@/components/AchievementGrid";
import { MissionList } from "@/components/MissionList";
import { AddMissionForm } from "@/components/AddMissionForm";
import { Profile, Trait, AchievementUnlocked, Mission, InjuryStatus } from "@/lib/types";

const PROFILE_ID = "00000000-0000-0000-0000-000000000001";

export default async function Home() {
  const supabase = await createClient();

  const [
    { data: profile },
    { data: pillarRow },
    { data: evoRow },
    { data: traits },
    { data: achievements },
    { data: missions },
    { data: injury },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", PROFILE_ID).single(),
    supabase.from("pillars").select("*").eq("profile_id", PROFILE_ID).single(),
    supabase.from("evolution").select("*").eq("profile_id", PROFILE_ID).single(),
    supabase.from("traits").select("*").eq("profile_id", PROFILE_ID),
    supabase
      .from("achievements_unlocked")
      .select("*, achievement_catalogue(name, description, category, exp_value)")
      .eq("profile_id", PROFILE_ID),
    supabase.from("missions").select("*").eq("profile_id", PROFILE_ID).order("created_at", { ascending: false }),
    supabase.from("injury_status").select("*").eq("profile_id", PROFILE_ID).single(),
  ]);

  if (!profile || !pillarRow || !evoRow) {
    return (
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="panel rounded-sm p-8 max-w-md text-center">
          <h1 className="font-display text-xl mb-2">No data found</h1>
          <p className="text-sm text-[var(--text-dim)]">
            Run <code className="font-mono-stat">supabase/schema.sql</code> then{" "}
            <code className="font-mono-stat">supabase/seed.sql</code> in your Supabase SQL editor,
            then refresh.
          </p>
        </div>
      </main>
    );
  }

  const pillars: Pillars = {
    str: pillarRow.str,
    spd: pillarRow.spd,
    end_: pillarRow.end_,
    ath: pillarRow.ath,
    dur: pillarRow.dur,
    rec: pillarRow.rec,
    men: pillarRow.men,
  };

  const tierResult = calculatePhysicalTier(pillars);
  const evoStatus = calculateEvolutionStatus(evoRow.total_exp);

  const p = profile as Profile;
  const injuryData = injury as InjuryStatus | null;

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <header className="flex flex-wrap items-baseline justify-between gap-2 pb-4 hairline-divider">
        <div>
          <h1 className="font-display text-2xl font-semibold">{p.name}</h1>
          <p className="text-sm text-[var(--text-dim)] font-mono-stat">
            {p.class}
            {p.subclass ? ` · ${p.subclass}` : ""}
            {p.active_title ? ` · "${p.active_title}"` : ""}
          </p>
        </div>
      </header>

      {/* Tier + Evolution row */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-start">
        <SectionPanel title="Ascension Status">
          <TierGauge result={tierResult} />
        </SectionPanel>

        <div className="space-y-4">
          <EvolutionBar status={evoStatus} />
          <SectionPanel title="Primary & Secondary Stats">
            <PillarBars pillars={pillars} weakest={tierResult.weakestPillar} />
          </SectionPanel>
        </div>
      </div>

      {/* Injury Status */}
      {injuryData && (
        <SectionPanel title="Injury Status">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block">
                Fatigue State
              </span>
              <span className="font-display">{injuryData.fatigue_state}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block">
                Recovery Status
              </span>
              <span className="font-display">{injuryData.recovery_status}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block">
                Risk Areas
              </span>
              <span className="text-sm">{injuryData.risk_areas.join(", ") || "None"}</span>
            </div>
          </div>
        </SectionPanel>
      )}

      {/* Missions */}
      <SectionPanel title="Active Missions">
        <div className="space-y-4">
          <AddMissionForm />
          <MissionList missions={(missions as Mission[]) ?? []} />
        </div>
      </SectionPanel>

      {/* Traits */}
      <SectionPanel title="Traits">
        <TraitList traits={(traits as Trait[]) ?? []} />
      </SectionPanel>

      {/* Achievements */}
      <SectionPanel title="Achievements">
        <AchievementGrid achievements={(achievements as unknown as AchievementUnlocked[]) ?? []} />
      </SectionPanel>

      <footer className="text-center text-xs text-[var(--text-dim)] font-mono-stat py-4">
        Ascension Status &middot; build your own path
      </footer>
    </main>
  );
}
