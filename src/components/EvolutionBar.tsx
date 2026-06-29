import { EvolutionStatus } from "@/lib/framework";

export function EvolutionBar({ status }: { status: EvolutionStatus }) {
  return (
    <div className="panel p-5 rounded-sm">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <span className="text-xs tracking-[0.2em] text-[var(--text-dim)] uppercase font-mono-stat">
            Evolution Tier
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-display text-3xl font-semibold">{status.tier}</span>
            <span className="font-display text-xl text-[var(--slate)]">{status.title}</span>
          </div>
        </div>
        <span className="font-mono-stat text-sm text-[var(--text-dim)]">
          {status.totalExp.toLocaleString()} EXP total
        </span>
      </div>

      <div className="h-2.5 bg-[var(--border)] rounded-sm overflow-hidden">
        <div
          className="h-full rounded-sm"
          style={{ width: `${status.progressPercent}%`, background: "var(--slate)" }}
        />
      </div>
      <div className="flex justify-between mt-1.5 font-mono-stat text-xs text-[var(--text-dim)]">
        <span>{status.expIntoTier} EXP into tier</span>
        {status.expForNextTier !== null ? (
          <span>{status.expForNextTier - status.expIntoTier} EXP to next tier</span>
        ) : (
          <span>Max tier reached</span>
        )}
      </div>
    </div>
  );
}
