"use client";

import { TierResult } from "@/lib/framework";

export function TierGauge({ result }: { result: TierResult }) {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  // Position within current tier band (0-1) for the arc fill
  const tierFloor = result.tier;
  const tierProgress = result.finalScore - tierFloor; // 0 to ~0.5+
  const fillFraction = Math.min(1, tierProgress / 0.5);
  const dashOffset = circumference * (1 - fillFraction);

  const penaltyColor =
    result.penaltyApplied === "none"
      ? "var(--positive)"
      : result.penaltyApplied === "hard_cap"
      ? "var(--danger)"
      : "var(--ember)";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-56 h-56">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="10"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="var(--ember)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs tracking-[0.2em] text-[var(--text-dim)] uppercase font-mono-stat">
            Physical Tier
          </span>
          <span className="font-display text-6xl font-semibold leading-none mt-1">
            {result.tier}
          </span>
          <span className="text-sm text-[var(--text-dim)] font-mono-stat mt-1">
            Level {result.level} &middot; {result.finalScore.toFixed(2)}
          </span>
        </div>
      </div>

      {result.penaltyApplied !== "none" && (
        <div
          className="text-xs px-3 py-1.5 rounded-sm border font-mono-stat"
          style={{
            borderColor: penaltyColor,
            color: penaltyColor,
            background: "rgba(201, 98, 46, 0.08)",
          }}
        >
          {result.penaltyApplied === "hard_cap" ? "HARD CAPPED" : `${result.penaltyApplied} LAG PENALTY`}
          {" — "}
          {result.weakestPillar.replace("_", "").toUpperCase()} trailing by {result.gap.toFixed(2)}
        </div>
      )}
    </div>
  );
}
