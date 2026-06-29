import { AchievementUnlocked } from "@/lib/types";

export function AchievementGrid({ achievements }: { achievements: AchievementUnlocked[] }) {
  if (achievements.length === 0) {
    return <p className="text-sm text-[var(--text-dim)]">No achievements unlocked yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
      {achievements.map((a) => (
        <div
          key={a.id}
          className="border border-[var(--ember-dim)] bg-[rgba(201,98,46,0.06)] rounded-sm px-3 py-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold">{a.achievement_catalogue.name}</span>
            <span className="font-mono-stat text-xs text-[var(--ember)]">
              +{a.achievement_catalogue.exp_value}
            </span>
          </div>
          {a.achievement_catalogue.description && (
            <p className="text-xs text-[var(--text-dim)] mt-0.5">
              {a.achievement_catalogue.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
