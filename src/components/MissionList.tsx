"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mission } from "@/lib/types";
import { mainTaskSkipPenalty } from "@/lib/framework";

const TYPE_LABEL: Record<string, string> = {
  main_task: "Main Task",
  side_quest: "Side Quest",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export function MissionList({ missions }: { missions: Mission[] }) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);

  async function act(mission: Mission, action: "complete" | "skip") {
    setPending(mission.id);
    try {
      await fetch(`/api/missions/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: mission.id }),
      });
      router.refresh();
    } finally {
      setPending(null);
    }
  }

  const pendingMissions = missions.filter((m) => m.status === "pending");

  if (pendingMissions.length === 0) {
    return (
      <p className="text-sm text-[var(--text-dim)]">
        No active missions. Add one below to start logging EXP.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {pendingMissions.map((m) => {
        const isMain = m.mission_type === "main_task";
        const skipPenalty = isMain && m.difficulty ? mainTaskSkipPenalty(m.difficulty) : 0;
        return (
          <div
            key={m.id}
            className="flex items-center justify-between gap-3 border border-[var(--border)] rounded-sm px-4 py-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-medium">{m.title}</span>
                <span className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] border border-[var(--border)] px-1.5 rounded-sm">
                  {TYPE_LABEL[m.mission_type] ?? m.mission_type}
                </span>
              </div>
              <span className="text-xs text-[var(--text-dim)] font-mono-stat">
                +{m.exp_value} EXP{isMain ? ` if completed / ${skipPenalty} if skipped` : ""}
              </span>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                disabled={pending === m.id}
                onClick={() => act(m, "complete")}
                className="text-xs font-mono-stat px-3 py-1.5 rounded-sm border border-[var(--positive)] text-[var(--positive)] hover:bg-[rgba(74,122,92,0.1)] disabled:opacity-40 transition-colors"
              >
                Complete
              </button>
              {isMain && (
                <button
                  disabled={pending === m.id}
                  onClick={() => act(m, "skip")}
                  className="text-xs font-mono-stat px-3 py-1.5 rounded-sm border border-[var(--danger)] text-[var(--danger)] hover:bg-[rgba(168,50,50,0.1)] disabled:opacity-40 transition-colors"
                >
                  Skip
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
