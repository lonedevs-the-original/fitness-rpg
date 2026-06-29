import { Trait } from "@/lib/types";

const RARITY_COLOR: Record<string, string> = {
  Common: "var(--text-dim)",
  Rare: "var(--slate)",
  Elite: "var(--ember)",
  Legendary: "#d4af37",
  Negative: "var(--danger)",
};

export function TraitList({ traits }: { traits: Trait[] }) {
  if (traits.length === 0) {
    return <p className="text-sm text-[var(--text-dim)]">No traits logged yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {traits.map((t) => (
        <div key={t.id} className="border border-[var(--border)] rounded-sm p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display font-semibold text-sm">{t.name}</span>
            <span
              className="text-[10px] uppercase tracking-wider font-mono-stat px-1.5 py-0.5 rounded-sm border"
              style={{ color: RARITY_COLOR[t.rarity], borderColor: RARITY_COLOR[t.rarity] }}
            >
              {t.rarity}
            </span>
          </div>
          <p className="text-xs text-[var(--text-dim)] mt-1">{t.description}</p>
          <div className="flex items-center gap-2 mt-2 text-[10px] font-mono-stat text-[var(--text-dim)]">
            <span>{t.trait_type}</span>
            <span>&middot;</span>
            <span>{t.revisable ? "revisable" : "fixed"}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
