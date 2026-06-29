import { Pillars } from "@/lib/framework";

const PILLAR_LABELS: { key: keyof Pillars; label: string; primary: boolean }[] = [
  { key: "str", label: "STR", primary: true },
  { key: "spd", label: "SPD", primary: true },
  { key: "end_", label: "END", primary: true },
  { key: "ath", label: "ATH", primary: true },
  { key: "dur", label: "DUR", primary: false },
  { key: "rec", label: "REC", primary: false },
  { key: "men", label: "MEN", primary: false },
];

const MAX_SCALE = 10.5; // tier 1-9 realistic range; bar scales against this for visual context

export function PillarBars({ pillars, weakest }: { pillars: Pillars; weakest?: string }) {
  return (
    <div className="space-y-3">
      {PILLAR_LABELS.map(({ key, label, primary }) => {
        const value = pillars[key];
        const pct = Math.min(100, (value / MAX_SCALE) * 100);
        const isWeakest = key === weakest;
        return (
          <div key={key} className="flex items-center gap-3">
            <span
              className={`font-mono-stat text-xs w-10 ${
                primary ? "text-[var(--text)]" : "text-[var(--text-dim)]"
              }`}
            >
              {label}
            </span>
            <div className="flex-1 h-2 bg-[var(--border)] rounded-sm overflow-hidden">
              <div
                className="h-full rounded-sm"
                style={{
                  width: `${pct}%`,
                  background: isWeakest
                    ? "var(--danger)"
                    : primary
                    ? "var(--ember)"
                    : "var(--slate)",
                }}
              />
            </div>
            <span className="font-mono-stat text-sm w-12 text-right">{value.toFixed(2)}</span>
          </div>
        );
      })}
    </div>
  );
}
